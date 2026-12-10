import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import cors from 'cors';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import apiRoutes from './routes.js';
import { initDatabase } from './db.js';
import { registerClient } from './broadcast.js';

// Resolve .env relative to this file so MONGODB_URI is found regardless of cwd
dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config({ path: path.join(__dirname, '.env.local') });

const app = express();
const server = createServer(app);

// Middleware for parsing JSON and urlencoded data
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS configuration
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:3000',
  ...(process.env.CLIENT_URL || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean)
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    // Allow Vercel preview/production deployments of the frontend
    if (allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      console.warn(`CORS blocked origin: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Initialize database connection asynchronously without blocking server readiness
initDatabase().catch(err => {
  console.warn('Database initialization warning:', err);
});

// Mount API routes
app.use('/api', apiRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Catch-all for undefined routes - return JSON error
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found', path: req.path });
});

// Error handler - ensure JSON responses
app.use((err: any, req: any, res: any, next: any) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error', 
    message: err.message || 'An unexpected error occurred' 
  });
});

// WebSocket Server for real-time order updates
const wss = new WebSocketServer({ server, path: '/ws' });

const unregisterFns = new Map<WebSocket, () => void>();

wss.on('connection', (ws: WebSocket) => {
  console.log('🔌 [WebSocket] New client connected');
  
  ws.on('message', (message: string) => {
    try {
      const data = JSON.parse(message.toString());
      if (data.type === 'subscribe' && data.vendorId) {
        unregisterFns.get(ws)?.();
        unregisterFns.set(ws, registerClient({
          vendorId: data.vendorId,
          send: (payload) => ws.send(payload),
          isOpen: () => ws.readyState === WebSocket.OPEN,
        }));
        console.log(`📡 [WebSocket] Client subscribed to vendor: ${data.vendorId}`);
      }
    } catch (err) {
      console.error('WebSocket message error:', err);
    }
  });

  ws.on('close', () => {
    unregisterFns.get(ws)?.();
    unregisterFns.delete(ws);
    console.log('🔌 [WebSocket] Client disconnected');
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

// For local development - only start server if not in Vercel production
if (process.env.NODE_ENV !== 'production') {
  const PORT = Number(process.env.PORT) || 5000;
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 [Server] Node.js Express server running on http://0.0.0.0:${PORT}`);
    console.log(`🍃 [Database] MongoDB & REST API endpoints ready at http://0.0.0.0:${PORT}/api`);
    console.log(`🔌 [WebSocket] WebSocket server ready at ws://0.0.0.0:${PORT}/ws`);
  });
}
