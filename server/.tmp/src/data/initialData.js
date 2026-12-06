"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.demoVendor = exports.adminUser = exports.initialTables = exports.initialCustomers = exports.initialCoupons = exports.initialOrders = exports.initialCombos = exports.initialProducts = exports.initialCategories = exports.initialVendors = void 0;
// Static data removed - application now uses dynamic data from backend API
// These empty arrays are kept for type compatibility with backend seeding logic
exports.initialVendors = [];
exports.initialCategories = [];
exports.initialProducts = [];
exports.initialCombos = [];
exports.initialOrders = [];
exports.initialCoupons = [];
exports.initialCustomers = [];
exports.initialTables = [];
// Admin user for full system control
exports.adminUser = {
    id: 'admin-super',
    slug: 'admin',
    name: 'Super Admin',
    tagline: 'Platform Administrator',
    ownerName: 'System Admin',
    email: 'admin@dinesmart.com',
    password: 'admin123',
    phone: '+91 99999 99999',
    logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=240&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
    description: 'Platform administrator with full access to all vendor data and settings.',
    address: 'Digital Menu HQ',
    googleMapUrl: 'https://maps.google.com',
    openingTime: '00:00 AM',
    closingTime: '11:59 PM',
    currency: '₹',
    gstNumber: '',
    whatsapp: '+919999999999',
    instagram: '@dinesmart',
    facebook: 'fb.com/dinesmart',
    deliveryAvailable: false,
    pickupAvailable: false,
    tableServiceAvailable: false,
    happyHourEnabled: false,
    happyHourDiscount: 0,
    happyHourStart: '00:00',
    happyHourEnd: '00:00',
    rating: 5.0,
    totalReviews: 0,
    tablesCount: 0,
    subscriptionPlan: 'enterprise',
    role: 'admin',
    permissions: ['admin:manage_vendors', 'admin:view_all_data', 'admin:delete_data'],
    isActive: true,
    createdAt: new Date().toISOString()
};
// Demo vendor for testing purposes (used when database is empty)
exports.demoVendor = {
    id: 'vendor-demo',
    slug: 'demo-restaurant',
    name: 'Demo Restaurant',
    tagline: 'Sample Restaurant for Testing',
    ownerName: 'Demo Owner',
    email: 'demo@restaurant.com',
    password: 'demo123',
    phone: '+91 98765 43210',
    logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=240&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
    description: 'This is a demo restaurant for testing the application.',
    address: 'Demo Address, City',
    googleMapUrl: 'https://maps.google.com',
    openingTime: '10:00 AM',
    closingTime: '10:00 PM',
    currency: '₹',
    gstNumber: '',
    whatsapp: '+919876543210',
    instagram: '@demo',
    facebook: 'fb.com/demo',
    deliveryAvailable: true,
    pickupAvailable: true,
    tableServiceAvailable: true,
    happyHourEnabled: false,
    happyHourDiscount: 0,
    happyHourStart: '00:00',
    happyHourEnd: '00:00',
    rating: 4.5,
    totalReviews: 0,
    tablesCount: 5,
    subscriptionPlan: 'pro',
    role: 'vendor',
    permissions: ['vendor:manage_menu', 'vendor:manage_orders', 'vendor:manage_categories', 'vendor:manage_tables', 'vendor:manage_coupons', 'vendor:view_analytics', 'vendor:edit_restaurant', 'vendor:manage_kds'],
    isActive: true,
    createdAt: new Date().toISOString()
};
