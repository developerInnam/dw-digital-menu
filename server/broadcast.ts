// Shared real-time broadcast registry.
// server.ts registers WebSocket clients here; routes.ts broadcasts through it.
// In serverless (Vercel) no clients are ever registered, so broadcasts are no-ops.

type Client = { vendorId: string; send: (data: string) => void; isOpen: () => boolean };

const clients = new Set<Client>();

export function registerClient(client: Client): () => void {
  clients.add(client);
  return () => clients.delete(client);
}

export function broadcastToVendor(vendorId: string, data: any) {
  const message = JSON.stringify(data);
  clients.forEach((client) => {
    if (client.vendorId === vendorId && client.isOpen()) {
      client.send(message);
    }
  });
}
