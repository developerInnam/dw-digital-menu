"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var dotenv_1 = require("dotenv");
var cors_1 = require("cors");
var routes_js_1 = require("../routes.js");
var db_js_1 = require("../db.js");
dotenv_1.default.config();
dotenv_1.default.config({ path: '.env.local' });
var app = (0, express_1.default)();
// Middleware for parsing JSON and urlencoded data
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// CORS configuration
var allowedOrigins = __spreadArray([
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://localhost:3000'
], (process.env.CLIENT_URL || '')
    .split(',')
    .map(function (o) { return o.trim(); })
    .filter(Boolean), true).filter(Boolean);
app.use((0, cors_1.default)({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin)
            return callback(null, true);
        // Allow Vercel preview/production deployments of the frontend
        if (allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
            callback(null, true);
        }
        else {
            console.warn("CORS blocked origin: ".concat(origin));
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
// Initialize database connection asynchronously without blocking server readiness
(0, db_js_1.initDatabase)().catch(function (err) {
    console.warn('Database initialization warning:', err);
});
// Mount API routes
app.use('/api', routes_js_1.default);
// Health check endpoint
app.get('/health', function (req, res) {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});
// Catch-all for undefined routes - return JSON error
app.use(function (req, res) {
    res.status(404).json({ error: 'Route not found', path: req.path });
});
// Error handler - ensure JSON responses
app.use(function (err, req, res, next) {
    console.error('Server error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message || 'An unexpected error occurred'
    });
});
// Vercel serverless function handler
exports.default = app;
