"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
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
exports.dbService = void 0;
exports.initDatabase = initDatabase;
exports.seedDatabaseIfEmpty = seedDatabaseIfEmpty;
exports.getDbStatus = getDbStatus;
var mongoose_1 = require("mongoose");
var schemas_js_1 = require("./models/schemas.js");
var auth_js_1 = require("./utils/auth.js");
var initialData_js_1 = require("./src/data/initialData.js");
// In-memory persistent cache for fallback or instant offline preview
// Initialize with hashed passwords for admin and demo users
var initializeMemoryDb = function () { return __awaiter(void 0, void 0, void 0, function () {
    var vendorsWithHashedPasswords;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, Promise.all([initialData_js_1.adminUser, initialData_js_1.demoVendor].map(function (vendor) { return __awaiter(void 0, void 0, void 0, function () {
                    var _a;
                    var _b;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                if (!vendor.password) return [3 /*break*/, 2];
                                _a = [__assign({}, vendor)];
                                _b = {};
                                return [4 /*yield*/, (0, auth_js_1.hashPassword)(vendor.password)];
                            case 1: return [2 /*return*/, __assign.apply(void 0, _a.concat([(_b.password = _c.sent(), _b)]))];
                            case 2: return [2 /*return*/, vendor];
                        }
                    });
                }); }))];
            case 1:
                vendorsWithHashedPasswords = _a.sent();
                return [2 /*return*/, {
                        vendors: vendorsWithHashedPasswords,
                        categories: __spreadArray([], initialData_js_1.initialCategories, true),
                        products: __spreadArray([], initialData_js_1.initialProducts, true),
                        orders: __spreadArray([], initialData_js_1.initialOrders, true),
                        tables: __spreadArray([], initialData_js_1.initialTables, true),
                        coupons: __spreadArray([], initialData_js_1.initialCoupons, true),
                        customers: __spreadArray([], initialData_js_1.initialCustomers, true),
                        subscriptionPlans: []
                    }];
        }
    });
}); };
var memoryDb = {
    vendors: [],
    categories: [],
    products: [],
    orders: [],
    tables: [],
    coupons: [],
    customers: [],
    subscriptionPlans: []
};
var isMongoConnected = false;
var connectionAttemptFinished = false;
var connectionErrorMessage = '';
var isSeeded = false;
function initDatabase() {
    return __awaiter(this, void 0, void 0, function () {
        var uri, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    uri = process.env.MONGODB_URI || process.env.MONGO_URI || process.env.MONGODB_URL;
                    if (!uri || uri.trim() === '') {
                        connectionAttemptFinished = true;
                        console.log('ℹ️ [Database] No MONGODB_URI provided in environment variables.');
                        console.log('⚡ [Database] Initializing dynamic in-memory store with Mongoose schema structures.');
                        return [2 /*return*/];
                    }
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    console.log("\u23F3 [MongoDB] Connecting to MongoDB instance...");
                    mongoose_1.default.set('strictQuery', false);
                    return [4 /*yield*/, mongoose_1.default.connect(uri, {
                            serverSelectionTimeoutMS: 3000,
                            connectTimeoutMS: 3000,
                        })];
                case 2:
                    _a.sent();
                    isMongoConnected = true;
                    connectionAttemptFinished = true;
                    console.log('✅ [MongoDB] Successfully connected to MongoDB database!');
                    // Seed database if empty
                    return [4 /*yield*/, seedDatabaseIfEmpty()];
                case 3:
                    // Seed database if empty
                    _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    err_1 = _a.sent();
                    isMongoConnected = false;
                    connectionAttemptFinished = true;
                    connectionErrorMessage = err_1.message || 'Connection timed out';
                    console.warn("\u26A0\uFE0F [MongoDB] Could not connect to remote MongoDB: ".concat(connectionErrorMessage));
                    console.log('⚡ [Database] Fallback in-memory MongoDB store is active and serving dynamic requests seamlessly.');
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    });
}
// Helper function to ensure database is seeded before data access (for serverless environments)
function ensureSeeded() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!(!isMongoConnected && !isSeeded && memoryDb.vendors.length === 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, seedDatabaseIfEmpty()];
                case 1:
                    _a.sent();
                    isSeeded = true;
                    _a.label = 2;
                case 2: return [2 /*return*/];
            }
        });
    });
}
function seedDatabaseIfEmpty() {
    return __awaiter(this, arguments, void 0, function (force) {
        var vendorCount, vendorsToSeed, vendorsWithHashedPasswords, planCount, defaultPlans, err_2, vendorsToSeed, vendorsWithHashedPasswords;
        var _this = this;
        if (force === void 0) { force = false; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!isMongoConnected) return [3 /*break*/, 19];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 17, , 18]);
                    return [4 /*yield*/, schemas_js_1.VendorModel.countDocuments()];
                case 2:
                    vendorCount = _a.sent();
                    if (!(vendorCount === 0 || force)) return [3 /*break*/, 16];
                    if (!force) return [3 /*break*/, 4];
                    return [4 /*yield*/, Promise.all([
                            schemas_js_1.VendorModel.deleteMany({}),
                            schemas_js_1.CategoryModel.deleteMany({}),
                            schemas_js_1.ProductModel.deleteMany({}),
                            schemas_js_1.OrderModel.deleteMany({}),
                            schemas_js_1.TableModel.deleteMany({}),
                            schemas_js_1.CouponModel.deleteMany({}),
                            schemas_js_1.CustomerModel.deleteMany({}),
                            schemas_js_1.SubscriptionPlanModel.deleteMany({})
                        ])];
                case 3:
                    _a.sent();
                    _a.label = 4;
                case 4:
                    vendorsToSeed = vendorCount === 0 ? [initialData_js_1.adminUser, initialData_js_1.demoVendor] : initialData_js_1.initialVendors;
                    return [4 /*yield*/, Promise.all(vendorsToSeed.map(function (vendor) { return __awaiter(_this, void 0, void 0, function () {
                            var _a;
                            var _b;
                            return __generator(this, function (_c) {
                                switch (_c.label) {
                                    case 0:
                                        if (!vendor.password) return [3 /*break*/, 2];
                                        _a = [__assign({}, vendor)];
                                        _b = {};
                                        return [4 /*yield*/, (0, auth_js_1.hashPassword)(vendor.password)];
                                    case 1: return [2 /*return*/, __assign.apply(void 0, _a.concat([(_b.password = _c.sent(), _b)]))];
                                    case 2: return [2 /*return*/, vendor];
                                }
                            });
                        }); }))];
                case 5:
                    vendorsWithHashedPasswords = _a.sent();
                    return [4 /*yield*/, schemas_js_1.VendorModel.insertMany(vendorsWithHashedPasswords)];
                case 6:
                    _a.sent();
                    return [4 /*yield*/, schemas_js_1.CategoryModel.insertMany(initialData_js_1.initialCategories)];
                case 7:
                    _a.sent();
                    return [4 /*yield*/, schemas_js_1.ProductModel.insertMany(initialData_js_1.initialProducts)];
                case 8:
                    _a.sent();
                    return [4 /*yield*/, schemas_js_1.OrderModel.insertMany(initialData_js_1.initialOrders)];
                case 9:
                    _a.sent();
                    return [4 /*yield*/, schemas_js_1.TableModel.insertMany(initialData_js_1.initialTables)];
                case 10:
                    _a.sent();
                    return [4 /*yield*/, schemas_js_1.CouponModel.insertMany(initialData_js_1.initialCoupons)];
                case 11:
                    _a.sent();
                    return [4 /*yield*/, schemas_js_1.CustomerModel.insertMany(initialData_js_1.initialCustomers)];
                case 12:
                    _a.sent();
                    return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.countDocuments()];
                case 13:
                    planCount = _a.sent();
                    if (!(planCount === 0)) return [3 /*break*/, 15];
                    defaultPlans = [
                        {
                            id: 'starter',
                            name: 'Starter',
                            price: '₹1,499/mo',
                            priceNumeric: 1499,
                            desc: 'Up to 10 tables, QR ordering, KDS, & basic analytics',
                            features: ['QR Ordering', 'Kitchen Display System', 'Basic Analytics', 'Up to 10 tables'],
                            tablesLimit: 10,
                            isActive: true
                        },
                        {
                            id: 'pro',
                            name: 'Pro (Most Popular)',
                            price: '₹2,999/mo',
                            priceNumeric: 2999,
                            desc: 'Unlimited tables, sound alerts, coupons & customer loyalty',
                            features: ['Unlimited Tables', 'Sound Alerts', 'Coupons', 'Customer Loyalty', 'Advanced Analytics'],
                            tablesLimit: -1,
                            isActive: true
                        },
                        {
                            id: 'enterprise',
                            name: 'Enterprise',
                            price: '₹5,999/mo',
                            priceNumeric: 5999,
                            desc: 'Multi-outlet chain management, custom domain & SLA',
                            features: ['Multi-outlet Management', 'Custom Domain', 'SLA Support', 'Priority Support', 'API Access'],
                            tablesLimit: -1,
                            isActive: true
                        }
                    ];
                    return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.insertMany(defaultPlans)];
                case 14:
                    _a.sent();
                    _a.label = 15;
                case 15:
                    console.log('🌱 [MongoDB] Seeded initial restaurant data into MongoDB collections.');
                    isSeeded = true;
                    return [2 /*return*/, { seeded: true, message: 'Seeded initial restaurant data into MongoDB.' }];
                case 16: return [2 /*return*/, { seeded: false, message: 'Database already populated.' }];
                case 17:
                    err_2 = _a.sent();
                    console.error('❌ [MongoDB] Error seeding data:', err_2);
                    return [2 /*return*/, { seeded: false, message: err_2.message }];
                case 18: return [3 /*break*/, 22];
                case 19:
                    if (!(force || memoryDb.vendors.length === 0)) return [3 /*break*/, 21];
                    vendorsToSeed = memoryDb.vendors.length === 0 ? [initialData_js_1.adminUser, initialData_js_1.demoVendor] : initialData_js_1.initialVendors;
                    return [4 /*yield*/, Promise.all(vendorsToSeed.map(function (vendor) { return __awaiter(_this, void 0, void 0, function () {
                            var _a;
                            var _b;
                            return __generator(this, function (_c) {
                                switch (_c.label) {
                                    case 0:
                                        if (!vendor.password) return [3 /*break*/, 2];
                                        _a = [__assign({}, vendor)];
                                        _b = {};
                                        return [4 /*yield*/, (0, auth_js_1.hashPassword)(vendor.password)];
                                    case 1: return [2 /*return*/, __assign.apply(void 0, _a.concat([(_b.password = _c.sent(), _b)]))];
                                    case 2: return [2 /*return*/, vendor];
                                }
                            });
                        }); }))];
                case 20:
                    vendorsWithHashedPasswords = _a.sent();
                    memoryDb.vendors = vendorsWithHashedPasswords;
                    memoryDb.categories = __spreadArray([], initialData_js_1.initialCategories, true);
                    memoryDb.products = __spreadArray([], initialData_js_1.initialProducts, true);
                    memoryDb.orders = __spreadArray([], initialData_js_1.initialOrders, true);
                    memoryDb.tables = __spreadArray([], initialData_js_1.initialTables, true);
                    memoryDb.coupons = __spreadArray([], initialData_js_1.initialCoupons, true);
                    memoryDb.customers = __spreadArray([], initialData_js_1.initialCustomers, true);
                    console.log("\uD83C\uDF31 [In-Memory] Seeded ".concat(vendorsWithHashedPasswords.length, " vendors to in-memory store."));
                    isSeeded = true;
                    return [2 /*return*/, { seeded: true, message: 'Reset and seeded in-memory store.' }];
                case 21: return [2 /*return*/, { seeded: false, message: 'In-memory store already populated.' }];
                case 22: return [2 /*return*/];
            }
        });
    });
}
function getDbStatus() {
    return __awaiter(this, void 0, void 0, function () {
        var uri, uriPreview, counts, _a, vendors, categories, products, orders, tables, coupons, customers, subscriptionPlans, _b;
        var _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    uri = process.env.MONGODB_URI || process.env.MONGO_URI || process.env.MONGODB_URL || '';
                    uriPreview = uri
                        ? uri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@')
                        : 'Not configured (using in-memory fallback)';
                    counts = {
                        vendors: memoryDb.vendors.length,
                        categories: memoryDb.categories.length,
                        products: memoryDb.products.length,
                        orders: memoryDb.orders.length,
                        tables: memoryDb.tables.length,
                        coupons: memoryDb.coupons.length,
                        customers: memoryDb.customers.length,
                        subscriptionPlans: memoryDb.subscriptionPlans.length
                    };
                    if (!isMongoConnected) return [3 /*break*/, 4];
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, Promise.all([
                            schemas_js_1.VendorModel.countDocuments(),
                            schemas_js_1.CategoryModel.countDocuments(),
                            schemas_js_1.ProductModel.countDocuments(),
                            schemas_js_1.OrderModel.countDocuments(),
                            schemas_js_1.TableModel.countDocuments(),
                            schemas_js_1.CouponModel.countDocuments(),
                            schemas_js_1.CustomerModel.countDocuments(),
                            schemas_js_1.SubscriptionPlanModel.countDocuments()
                        ])];
                case 2:
                    _a = _d.sent(), vendors = _a[0], categories = _a[1], products = _a[2], orders = _a[3], tables = _a[4], coupons = _a[5], customers = _a[6], subscriptionPlans = _a[7];
                    counts = { vendors: vendors, categories: categories, products: products, orders: orders, tables: tables, coupons: coupons, customers: customers, subscriptionPlans: subscriptionPlans };
                    return [3 /*break*/, 4];
                case 3:
                    _b = _d.sent();
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/, {
                        engine: isMongoConnected ? 'mongodb' : 'in_memory_fallback',
                        isConnected: isMongoConnected,
                        uriConfigured: Boolean(uri && uri.trim()),
                        uriPreview: uriPreview,
                        dbName: isMongoConnected ? (((_c = mongoose_1.default.connection) === null || _c === void 0 ? void 0 : _c.name) || 'dinesmart') : 'dinesmart_local',
                        counts: counts,
                        lastSyncedAt: new Date().toISOString(),
                        message: isMongoConnected
                            ? 'Connected to live MongoDB cluster with active Mongoose models'
                            : (connectionErrorMessage
                                ? "MongoDB disconnected (".concat(connectionErrorMessage, "). Dynamic store running with Mongoose schema structures.")
                                : 'Running in resilient dynamic store. Add MONGODB_URI to connect to external MongoDB cluster.')
                    }];
            }
        });
    });
}
// -------------------------------------------------------------
// UNIFIED DATA SERVICE (Routes calls to MongoDB or Fallback Store)
// -------------------------------------------------------------
exports.dbService = {
    // Vendors
    getVendors: function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.VendorModel.find({}).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.vendors];
                }
            });
        });
    },
    getVendorById: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.VendorModel.findOne({ id: id }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.vendors.find(function (v) { return v.id === id; }) || null];
                }
            });
        });
    },
    createVendor: function (vendorData) {
        return __awaiter(this, void 0, void 0, function () {
            var doc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.VendorModel.create(vendorData)];
                    case 2:
                        doc = _a.sent();
                        return [2 /*return*/, doc.toObject()];
                    case 3:
                        memoryDb.vendors.push(vendorData);
                        return [2 /*return*/, vendorData];
                }
            });
        });
    },
    updateVendor: function (id, updates) {
        return __awaiter(this, void 0, void 0, function () {
            var updated, idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.VendorModel.findOneAndUpdate({ id: id }, updates, { new: true }).lean()];
                    case 2:
                        updated = _a.sent();
                        return [2 /*return*/, updated];
                    case 3:
                        idx = memoryDb.vendors.findIndex(function (v) { return v.id === id; });
                        if (idx !== -1) {
                            memoryDb.vendors[idx] = __assign(__assign({}, memoryDb.vendors[idx]), updates);
                            return [2 /*return*/, memoryDb.vendors[idx]];
                        }
                        return [2 /*return*/, null];
                }
            });
        });
    },
    deleteVendor: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.VendorModel.deleteOne({ id: id })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, true];
                    case 3:
                        idx = memoryDb.vendors.findIndex(function (v) { return v.id === id; });
                        if (idx !== -1) {
                            memoryDb.vendors.splice(idx, 1);
                            return [2 /*return*/, true];
                        }
                        return [2 /*return*/, false];
                }
            });
        });
    },
    // Categories
    getCategories: function (vendorId) {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        query = vendorId ? { vendorId: vendorId } : {};
                        return [4 /*yield*/, schemas_js_1.CategoryModel.find(query).sort({ displayOrder: 1 }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        if (vendorId) {
                            return [2 /*return*/, memoryDb.categories
                                    .filter(function (c) { return c.vendorId === vendorId; })
                                    .sort(function (a, b) { return a.displayOrder - b.displayOrder; })];
                        }
                        return [2 /*return*/, memoryDb.categories];
                }
            });
        });
    },
    getCategoryById: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.CategoryModel.findOne({ id: id }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.categories.find(function (c) { return c.id === id; }) || null];
                }
            });
        });
    },
    createCategory: function (catData) {
        return __awaiter(this, void 0, void 0, function () {
            var doc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.CategoryModel.create(catData)];
                    case 2:
                        doc = _a.sent();
                        return [2 /*return*/, doc.toObject()];
                    case 3:
                        memoryDb.categories.push(catData);
                        return [2 /*return*/, catData];
                }
            });
        });
    },
    updateCategory: function (id, updates) {
        return __awaiter(this, void 0, void 0, function () {
            var idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.CategoryModel.findOneAndUpdate({ id: id }, updates, { new: true }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        idx = memoryDb.categories.findIndex(function (c) { return c.id === id; });
                        if (idx !== -1) {
                            memoryDb.categories[idx] = __assign(__assign({}, memoryDb.categories[idx]), updates);
                            return [2 /*return*/, memoryDb.categories[idx]];
                        }
                        return [2 /*return*/, null];
                }
            });
        });
    },
    deleteCategory: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.CategoryModel.deleteOne({ id: id })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, true];
                    case 3:
                        idx = memoryDb.categories.findIndex(function (c) { return c.id === id; });
                        if (idx !== -1) {
                            memoryDb.categories.splice(idx, 1);
                            return [2 /*return*/, true];
                        }
                        return [2 /*return*/, false];
                }
            });
        });
    },
    reorderCategories: function (vendorId, orderedIds) {
        return __awaiter(this, void 0, void 0, function () {
            var operations;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 4];
                        operations = orderedIds.map(function (id, index) {
                            return schemas_js_1.CategoryModel.updateOne({ id: id, vendorId: vendorId }, { $set: { displayOrder: index + 1 } });
                        });
                        return [4 /*yield*/, Promise.all(operations)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, schemas_js_1.CategoryModel.find({ vendorId: vendorId }).sort({ displayOrder: 1 }).lean()];
                    case 3: return [2 /*return*/, _a.sent()];
                    case 4:
                        orderedIds.forEach(function (id, index) {
                            var cat = memoryDb.categories.find(function (c) { return c.id === id && c.vendorId === vendorId; });
                            if (cat)
                                cat.displayOrder = index + 1;
                        });
                        return [2 /*return*/, memoryDb.categories
                                .filter(function (c) { return c.vendorId === vendorId; })
                                .sort(function (a, b) { return a.displayOrder - b.displayOrder; })];
                }
            });
        });
    },
    // Products
    getProducts: function (filter) {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        query = {};
                        if (filter.vendorId)
                            query.vendorId = filter.vendorId;
                        if (filter.categoryId)
                            query.categoryId = filter.categoryId;
                        if (filter.vegType && filter.vegType !== 'all')
                            query.vegType = filter.vegType;
                        if (filter.search) {
                            query.$or = [
                                { name: { $regex: filter.search, $options: 'i' } },
                                { description: { $regex: filter.search, $options: 'i' } }
                            ];
                        }
                        return [4 /*yield*/, schemas_js_1.ProductModel.find(query).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.products.filter(function (p) {
                            var _a;
                            if (filter.vendorId && p.vendorId !== filter.vendorId)
                                return false;
                            if (filter.categoryId && p.categoryId !== filter.categoryId)
                                return false;
                            if (filter.vegType && filter.vegType !== 'all' && p.vegType !== filter.vegType)
                                return false;
                            if (filter.search) {
                                var q = filter.search.toLowerCase();
                                var matchName = p.name.toLowerCase().includes(q);
                                var matchDesc = (_a = p.description) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(q);
                                if (!matchName && !matchDesc)
                                    return false;
                            }
                            return true;
                        })];
                }
            });
        });
    },
    getProductById: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.ProductModel.findOne({ id: id }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.products.find(function (p) { return p.id === id; }) || null];
                }
            });
        });
    },
    createProduct: function (productData) {
        return __awaiter(this, void 0, void 0, function () {
            var doc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.ProductModel.create(productData)];
                    case 2:
                        doc = _a.sent();
                        return [2 /*return*/, doc.toObject()];
                    case 3:
                        memoryDb.products.push(productData);
                        return [2 /*return*/, productData];
                }
            });
        });
    },
    updateProduct: function (id, updates) {
        return __awaiter(this, void 0, void 0, function () {
            var idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.ProductModel.findOneAndUpdate({ id: id }, updates, { new: true }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        idx = memoryDb.products.findIndex(function (p) { return p.id === id; });
                        if (idx !== -1) {
                            memoryDb.products[idx] = __assign(__assign({}, memoryDb.products[idx]), updates);
                            return [2 /*return*/, memoryDb.products[idx]];
                        }
                        return [2 /*return*/, null];
                }
            });
        });
    },
    deleteProduct: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.ProductModel.deleteOne({ id: id })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, true];
                    case 3:
                        idx = memoryDb.products.findIndex(function (p) { return p.id === id; });
                        if (idx !== -1) {
                            memoryDb.products.splice(idx, 1);
                            return [2 /*return*/, true];
                        }
                        return [2 /*return*/, false];
                }
            });
        });
    },
    // Orders
    getOrders: function (filter) {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        query = {};
                        if (filter.vendorId)
                            query.vendorId = filter.vendorId;
                        if (filter.phone)
                            query.customerPhone = filter.phone;
                        if (filter.status)
                            query.orderStatus = filter.status;
                        return [4 /*yield*/, schemas_js_1.OrderModel.find(query).sort({ createdAt: -1 }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.orders
                            .filter(function (o) {
                            if (filter.vendorId && o.vendorId !== filter.vendorId)
                                return false;
                            if (filter.phone && o.customerPhone !== filter.phone)
                                return false;
                            if (filter.status && o.orderStatus !== filter.status)
                                return false;
                            return true;
                        })
                            .sort(function (a, b) { return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); })];
                }
            });
        });
    },
    getOrderById: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.OrderModel.findOne({ id: id }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.orders.find(function (o) { return o.id === id; }) || null];
                }
            });
        });
    },
    createOrder: function (orderData) {
        return __awaiter(this, void 0, void 0, function () {
            var doc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 4];
                        return [4 /*yield*/, schemas_js_1.OrderModel.create(orderData)];
                    case 2:
                        doc = _a.sent();
                        // Also update or create customer record
                        return [4 /*yield*/, this.upsertCustomerFromOrder(orderData)];
                    case 3:
                        // Also update or create customer record
                        _a.sent();
                        return [2 /*return*/, doc.toObject()];
                    case 4:
                        memoryDb.orders.unshift(orderData);
                        return [4 /*yield*/, this.upsertCustomerFromOrder(orderData)];
                    case 5:
                        _a.sent();
                        return [2 /*return*/, orderData];
                }
            });
        });
    },
    updateOrderStatus: function (id, status) {
        return __awaiter(this, void 0, void 0, function () {
            var order;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.OrderModel.findOneAndUpdate({ id: id }, { orderStatus: status }, { new: true }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        order = memoryDb.orders.find(function (o) { return o.id === id; });
                        if (order) {
                            order.orderStatus = status;
                            return [2 /*return*/, order];
                        }
                        return [2 /*return*/, null];
                }
            });
        });
    },
    addOrderReview: function (id, rating, comment) {
        return __awaiter(this, void 0, void 0, function () {
            var review, order;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        review = { rating: rating, comment: comment, createdAt: new Date().toISOString() };
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.OrderModel.findOneAndUpdate({ id: id }, { review: review }, { new: true }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        order = memoryDb.orders.find(function (o) { return o.id === id; });
                        if (order) {
                            order.review = review;
                            return [2 /*return*/, order];
                        }
                        return [2 /*return*/, null];
                }
            });
        });
    },
    // Tables
    getTables: function (vendorId) {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        query = vendorId ? { vendorId: vendorId } : {};
                        return [4 /*yield*/, schemas_js_1.TableModel.find(query).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        if (vendorId) {
                            return [2 /*return*/, memoryDb.tables.filter(function (t) { return t.vendorId === vendorId; })];
                        }
                        return [2 /*return*/, memoryDb.tables];
                }
            });
        });
    },
    createTable: function (tableData) {
        return __awaiter(this, void 0, void 0, function () {
            var doc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.TableModel.create(tableData)];
                    case 2:
                        doc = _a.sent();
                        return [2 /*return*/, doc.toObject()];
                    case 3:
                        memoryDb.tables.push(tableData);
                        return [2 /*return*/, tableData];
                }
            });
        });
    },
    deleteTable: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.TableModel.deleteOne({ id: id })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, true];
                    case 3:
                        idx = memoryDb.tables.findIndex(function (t) { return t.id === id; });
                        if (idx !== -1) {
                            memoryDb.tables.splice(idx, 1);
                            return [2 /*return*/, true];
                        }
                        return [2 /*return*/, false];
                }
            });
        });
    },
    // Coupons
    getCoupons: function (vendorId) {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        query = vendorId ? { vendorId: vendorId } : {};
                        return [4 /*yield*/, schemas_js_1.CouponModel.find(query).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        if (vendorId) {
                            return [2 /*return*/, memoryDb.coupons.filter(function (c) { return c.vendorId === vendorId; })];
                        }
                        return [2 /*return*/, memoryDb.coupons];
                }
            });
        });
    },
    createCoupon: function (couponData) {
        return __awaiter(this, void 0, void 0, function () {
            var doc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.CouponModel.create(couponData)];
                    case 2:
                        doc = _a.sent();
                        return [2 /*return*/, doc.toObject()];
                    case 3:
                        memoryDb.coupons.push(couponData);
                        return [2 /*return*/, couponData];
                }
            });
        });
    },
    toggleCoupon: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var coupon_1, coupon;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 5];
                        return [4 /*yield*/, schemas_js_1.CouponModel.findOne({ id: id })];
                    case 2:
                        coupon_1 = _a.sent();
                        if (!coupon_1) return [3 /*break*/, 4];
                        coupon_1.isActive = !coupon_1.isActive;
                        return [4 /*yield*/, coupon_1.save()];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, coupon_1.toObject()];
                    case 4: return [2 /*return*/, null];
                    case 5:
                        coupon = memoryDb.coupons.find(function (c) { return c.id === id; });
                        if (coupon) {
                            coupon.isActive = !coupon.isActive;
                            return [2 /*return*/, coupon];
                        }
                        return [2 /*return*/, null];
                }
            });
        });
    },
    // Customers
    getCustomers: function (vendorId) {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        query = vendorId ? { vendorId: vendorId } : {};
                        return [4 /*yield*/, schemas_js_1.CustomerModel.find(query).sort({ totalSpent: -1 }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        if (vendorId) {
                            return [2 /*return*/, memoryDb.customers
                                    .filter(function (c) { return c.vendorId === vendorId; })
                                    .sort(function (a, b) { return b.totalSpent - a.totalSpent; })];
                        }
                        return [2 /*return*/, memoryDb.customers];
                }
            });
        });
    },
    upsertCustomerFromOrder: function (order) {
        return __awaiter(this, void 0, void 0, function () {
            var vendorId, customerName, customerPhone, total, items, dishNames, existing, mergedDishes, err_3, existingIdx, cust;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        vendorId = order.vendorId, customerName = order.customerName, customerPhone = order.customerPhone, total = order.total, items = order.items;
                        if (!customerPhone)
                            return [2 /*return*/];
                        dishNames = (items || []).map(function (it) { var _a; return (_a = it.product) === null || _a === void 0 ? void 0 : _a.name; }).filter(Boolean);
                        if (!isMongoConnected) return [3 /*break*/, 10];
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 8, , 9]);
                        return [4 /*yield*/, schemas_js_1.CustomerModel.findOne({ vendorId: vendorId, phone: customerPhone })];
                    case 3:
                        existing = _a.sent();
                        if (!existing) return [3 /*break*/, 5];
                        existing.ordersCount = (existing.ordersCount || 1) + 1;
                        existing.totalOrders = existing.ordersCount;
                        existing.totalSpent = (existing.totalSpent || 0) + total;
                        existing.loyaltyPoints = (existing.loyaltyPoints || 0) + Math.floor(total * 0.05);
                        existing.lastVisit = new Date().toISOString().split('T')[0];
                        existing.lastVisited = existing.lastVisit;
                        mergedDishes = Array.from(new Set(__spreadArray(__spreadArray([], (existing.favoriteDishes || []), true), dishNames, true))).slice(0, 5);
                        existing.favoriteDishes = mergedDishes;
                        return [4 /*yield*/, existing.save()];
                    case 4:
                        _a.sent();
                        return [3 /*break*/, 7];
                    case 5: return [4 /*yield*/, schemas_js_1.CustomerModel.create({
                            id: "cust-".concat(Date.now()),
                            vendorId: vendorId,
                            name: customerName,
                            phone: customerPhone,
                            ordersCount: 1,
                            totalOrders: 1,
                            totalSpent: total,
                            loyaltyPoints: Math.floor(total * 0.05),
                            lastVisit: new Date().toISOString().split('T')[0],
                            lastVisited: new Date().toISOString().split('T')[0],
                            favoriteDishes: dishNames.slice(0, 5)
                        })];
                    case 6:
                        _a.sent();
                        _a.label = 7;
                    case 7: return [3 /*break*/, 9];
                    case 8:
                        err_3 = _a.sent();
                        console.error('Error updating customer:', err_3);
                        return [3 /*break*/, 9];
                    case 9: return [2 /*return*/];
                    case 10:
                        existingIdx = memoryDb.customers.findIndex(function (c) { return c.vendorId === vendorId && c.phone === customerPhone; });
                        if (existingIdx !== -1) {
                            cust = memoryDb.customers[existingIdx];
                            cust.ordersCount = (cust.ordersCount || 1) + 1;
                            cust.totalOrders = cust.ordersCount;
                            cust.totalSpent = (cust.totalSpent || 0) + total;
                            cust.loyaltyPoints = (cust.loyaltyPoints || 0) + Math.floor(total * 0.05);
                            cust.lastVisit = new Date().toISOString().split('T')[0];
                            cust.lastVisited = cust.lastVisit;
                            cust.favoriteDishes = Array.from(new Set(__spreadArray(__spreadArray([], (cust.favoriteDishes || []), true), dishNames, true))).slice(0, 5);
                        }
                        else {
                            memoryDb.customers.push({
                                id: "cust-".concat(Date.now()),
                                vendorId: vendorId,
                                name: customerName,
                                phone: customerPhone,
                                ordersCount: 1,
                                totalOrders: 1,
                                totalSpent: total,
                                loyaltyPoints: Math.floor(total * 0.05),
                                lastVisit: new Date().toISOString().split('T')[0],
                                lastVisited: new Date().toISOString().split('T')[0],
                                favoriteDishes: dishNames.slice(0, 5)
                            });
                        }
                        return [2 /*return*/];
                }
            });
        });
    },
    // Subscription Plans
    getSubscriptionPlans: function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.find({}).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.subscriptionPlans];
                }
            });
        });
    },
    getActiveSubscriptionPlans: function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.find({ isActive: true }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.subscriptionPlans.filter(function (plan) { return plan.isActive; })];
                }
            });
        });
    },
    getSubscriptionPlanById: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.findOne({ id: id }).lean()];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3: return [2 /*return*/, memoryDb.subscriptionPlans.find(function (plan) { return plan.id === id; }) || null];
                }
            });
        });
    },
    createSubscriptionPlan: function (planData) {
        return __awaiter(this, void 0, void 0, function () {
            var doc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.create(planData)];
                    case 2:
                        doc = _a.sent();
                        return [2 /*return*/, doc.toObject()];
                    case 3:
                        memoryDb.subscriptionPlans.push(planData);
                        return [2 /*return*/, planData];
                }
            });
        });
    },
    updateSubscriptionPlan: function (id, updates) {
        return __awaiter(this, void 0, void 0, function () {
            var updated, idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.findOneAndUpdate({ id: id }, updates, { new: true }).lean()];
                    case 2:
                        updated = _a.sent();
                        return [2 /*return*/, updated];
                    case 3:
                        idx = memoryDb.subscriptionPlans.findIndex(function (p) { return p.id === id; });
                        if (idx !== -1) {
                            memoryDb.subscriptionPlans[idx] = __assign(__assign({}, memoryDb.subscriptionPlans[idx]), updates);
                            return [2 /*return*/, memoryDb.subscriptionPlans[idx]];
                        }
                        return [2 /*return*/, null];
                }
            });
        });
    },
    deleteSubscriptionPlan: function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var idx;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 3];
                        return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.deleteOne({ id: id })];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, true];
                    case 3:
                        idx = memoryDb.subscriptionPlans.findIndex(function (p) { return p.id === id; });
                        if (idx !== -1) {
                            memoryDb.subscriptionPlans.splice(idx, 1);
                            return [2 /*return*/, true];
                        }
                        return [2 /*return*/, false];
                }
            });
        });
    },
    setSubscriptionPlans: function (plans) {
        return __awaiter(this, void 0, void 0, function () {
            var docs;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ensureSeeded()];
                    case 1:
                        _a.sent();
                        if (!isMongoConnected) return [3 /*break*/, 4];
                        return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.deleteMany({})];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, schemas_js_1.SubscriptionPlanModel.insertMany(plans)];
                    case 3:
                        docs = _a.sent();
                        return [2 /*return*/, docs.map(function (doc) { return doc.toObject(); })];
                    case 4:
                        memoryDb.subscriptionPlans = plans;
                        return [2 /*return*/, plans];
                }
            });
        });
    }
};
