"use strict";
// Shared real-time broadcast registry.
// server.ts registers WebSocket clients here; routes.ts broadcasts through it.
// In serverless (Vercel) no clients are ever registered, so broadcasts are no-ops.
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerClient = registerClient;
exports.broadcastToVendor = broadcastToVendor;
var clients = new Set();
function registerClient(client) {
    clients.add(client);
    return function () { return clients.delete(client); };
}
function broadcastToVendor(vendorId, data) {
    var message = JSON.stringify(data);
    clients.forEach(function (client) {
        if (client.vendorId === vendorId && client.isOpen()) {
            client.send(message);
        }
    });
}
