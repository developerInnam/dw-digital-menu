"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionPlanModel = exports.CustomerModel = exports.CouponModel = exports.TableModel = exports.OrderModel = exports.ProductModel = exports.CategoryModel = exports.VendorModel = exports.SubscriptionPlanSchema = exports.CustomerSchema = exports.CouponSchema = exports.TableSchema = exports.OrderSchema = exports.ProductSchema = exports.CategorySchema = exports.VendorSchema = void 0;
var mongoose_1 = require("mongoose");
// Vendor Schema
exports.VendorSchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    tagline: { type: String, default: '' },
    ownerName: { type: String, default: '' },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    phone: { type: String, default: '' },
    logo: { type: String, default: '' },
    banner: { type: String, default: '' },
    description: { type: String, default: '' },
    address: { type: String, default: '' },
    googleMapUrl: { type: String, default: '' },
    openingTime: { type: String, default: '10:00 AM' },
    closingTime: { type: String, default: '11:00 PM' },
    currency: { type: String, default: '₹' },
    gstNumber: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    instagram: { type: String, default: '' },
    facebook: { type: String, default: '' },
    deliveryAvailable: { type: Boolean, default: true },
    pickupAvailable: { type: Boolean, default: true },
    tableServiceAvailable: { type: Boolean, default: true },
    happyHourEnabled: { type: Boolean, default: false },
    happyHourDiscount: { type: Number, default: 15 },
    happyHourStart: { type: String, default: '16:00' },
    happyHourEnd: { type: String, default: '18:00' },
    rating: { type: Number, default: 4.8 },
    totalReviews: { type: Number, default: 100 },
    taxPercent: { type: Number, default: 5 },
    tablesCount: { type: Number, default: 12 },
    subscriptionPlan: { type: String, default: 'pro' },
    role: { type: String, enum: ['admin', 'vendor'], default: 'vendor' },
    permissions: [{ type: String }],
    isActive: { type: Boolean, default: true },
    createdAt: { type: String, default: function () { return new Date().toISOString(); } }
}, { timestamps: true, strict: false });
// Category Schema
exports.CategorySchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    vendorId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    iconName: { type: String, default: 'Utensils' },
    displayOrder: { type: Number, default: 1 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true, strict: false });
// Product Schema
exports.ProductSchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    vendorId: { type: String, required: true, index: true },
    categoryId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    imageUrl: { type: String, default: '' },
    vegType: { type: String, enum: ['veg', 'non-veg', 'egg'], default: 'veg' },
    spicyLevel: { type: Number, default: 0 },
    prepTimeMinutes: { type: Number, default: 15 },
    isAvailable: { type: Boolean, default: true },
    stockStatus: { type: String, enum: ['in_stock', 'low_stock', 'out_of_stock'], default: 'in_stock' },
    stockCount: { type: Number, default: 50 },
    isPopular: { type: Boolean, default: false },
    isRecommended: { type: Boolean, default: false },
    discountPercent: { type: Number, default: 0 },
    calories: { type: Number, default: 400 },
    ingredients: [{ type: String }],
    variants: [{ type: Object }],
    addons: [{ type: Object }]
}, { timestamps: true, strict: false });
// Order Schema
exports.OrderSchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    vendorId: { type: String, required: true, index: true },
    orderNumber: { type: String, required: true, index: true },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true, index: true },
    diningType: { type: String, required: true },
    tableNumber: { type: String, default: '' },
    deliveryAddress: { type: String, default: '' },
    notes: { type: String, default: '' },
    items: [{ type: Object }],
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    gst: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    total: { type: Number, required: true },
    paymentMethod: { type: String, default: 'upi' },
    paymentStatus: { type: String, default: 'pending' },
    orderStatus: { type: String, default: 'received', index: true },
    createdAt: { type: String, default: function () { return new Date().toISOString(); } },
    estimatedTimeMinutes: { type: Number, default: 20 },
    appliedCouponCode: { type: String },
    review: {
        rating: { type: Number },
        comment: { type: String },
        createdAt: { type: String }
    }
}, { timestamps: true, strict: false });
// Table Schema
exports.TableSchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    vendorId: { type: String, required: true, index: true },
    tableNumber: { type: String, required: true },
    capacity: { type: Number, default: 4 },
    status: { type: String, default: 'available' },
    currentOrderId: { type: String }
}, { timestamps: true, strict: false });
// Coupon Schema
exports.CouponSchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    vendorId: { type: String, required: true, index: true },
    code: { type: String, required: true, index: true },
    discountType: { type: String, default: 'percentage' },
    value: { type: Number, required: true },
    minPurchase: { type: Number, default: 0 },
    maxDiscount: { type: Number },
    validTill: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    usageCount: { type: Number, default: 0 }
}, { timestamps: true, strict: false });
// Customer Schema
exports.CustomerSchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    vendorId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    phone: { type: String, required: true, index: true },
    email: { type: String, default: '' },
    ordersCount: { type: Number, default: 1 },
    totalOrders: { type: Number, default: 1 },
    totalSpent: { type: Number, default: 0 },
    loyaltyPoints: { type: Number, default: 0 },
    lastVisit: { type: String, default: function () { return new Date().toISOString().split('T')[0]; } },
    lastVisited: { type: String, default: function () { return new Date().toISOString().split('T')[0]; } },
    favoriteDishes: [{ type: String }]
}, { timestamps: true, strict: false });
// Subscription Plan Schema
exports.SubscriptionPlanSchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    price: { type: String, required: true },
    priceNumeric: { type: Number, required: true },
    desc: { type: String, required: true },
    features: [{ type: String }],
    tablesLimit: { type: Number, required: true },
    isActive: { type: Boolean, default: true }
}, { timestamps: true, strict: false });
// Explicit Model<any> typing avoids TypeScript Query signature clashes
exports.VendorModel = (mongoose_1.default.models && mongoose_1.default.models.Vendor) ? mongoose_1.default.models.Vendor : mongoose_1.default.model('Vendor', exports.VendorSchema);
exports.CategoryModel = (mongoose_1.default.models && mongoose_1.default.models.Category) ? mongoose_1.default.models.Category : mongoose_1.default.model('Category', exports.CategorySchema);
exports.ProductModel = (mongoose_1.default.models && mongoose_1.default.models.Product) ? mongoose_1.default.models.Product : mongoose_1.default.model('Product', exports.ProductSchema);
exports.OrderModel = (mongoose_1.default.models && mongoose_1.default.models.Order) ? mongoose_1.default.models.Order : mongoose_1.default.model('Order', exports.OrderSchema);
exports.TableModel = (mongoose_1.default.models && mongoose_1.default.models.Table) ? mongoose_1.default.models.Table : mongoose_1.default.model('Table', exports.TableSchema);
exports.CouponModel = (mongoose_1.default.models && mongoose_1.default.models.Coupon) ? mongoose_1.default.models.Coupon : mongoose_1.default.model('Coupon', exports.CouponSchema);
exports.CustomerModel = (mongoose_1.default.models && mongoose_1.default.models.Customer) ? mongoose_1.default.models.Customer : mongoose_1.default.model('Customer', exports.CustomerSchema);
exports.SubscriptionPlanModel = (mongoose_1.default.models && mongoose_1.default.models.SubscriptionPlan) ? mongoose_1.default.models.SubscriptionPlan : mongoose_1.default.model('SubscriptionPlan', exports.SubscriptionPlanSchema);
