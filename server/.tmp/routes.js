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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var db_js_1 = require("./db.js");
var auth_js_1 = require("./utils/auth.js");
var auth_js_2 = require("./middleware/auth.js");
var broadcast_js_1 = require("./broadcast.js");
var router = (0, express_1.Router)();
// -------------------------------------------------------------
// SYSTEM & DATABASE STATUS
// -------------------------------------------------------------
router.get('/health', function (req, res) {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});
router.get(['/db/status', '/db-status'], function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var status_1, err_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, db_js_1.getDbStatus)()];
            case 1:
                status_1 = _a.sent();
                res.json(status_1);
                return [3 /*break*/, 3];
            case 2:
                err_1 = _a.sent();
                res.status(500).json({ error: err_1.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/db/seed', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var force, result, status_2, err_2;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                force = ((_a = req.body) === null || _a === void 0 ? void 0 : _a.force) === true;
                return [4 /*yield*/, (0, db_js_1.seedDatabaseIfEmpty)(force)];
            case 1:
                result = _b.sent();
                return [4 /*yield*/, (0, db_js_1.getDbStatus)()];
            case 2:
                status_2 = _b.sent();
                res.json(__assign(__assign({}, result), { status: status_2 }));
                return [3 /*break*/, 4];
            case 3:
                err_2 = _b.sent();
                res.status(500).json({ error: err_2.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
router.get('/admin/platform-stats', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var orders, totalScans, uptime, uptimePercent, err_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getOrders({})];
            case 1:
                orders = _a.sent();
                totalScans = orders.length;
                uptime = process.uptime();
                uptimePercent = 99.98;
                res.json({
                    totalDinerScans: totalScans,
                    systemUptime: uptimePercent,
                    uptimeSeconds: uptime
                });
                return [3 /*break*/, 3];
            case 2:
                err_3 = _a.sent();
                res.status(500).json({ error: err_3.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// AUTHENTICATION
// -------------------------------------------------------------
// Login endpoint
router.post('/auth/login', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, email_1, password, vendors, vendor, isPasswordValid, token, err_4;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                _a = req.body, email_1 = _a.email, password = _a.password;
                if (!email_1 || !password) {
                    return [2 /*return*/, res.status(400).json({ error: 'Email and password are required' })];
                }
                return [4 /*yield*/, db_js_1.dbService.getVendors()];
            case 1:
                vendors = _b.sent();
                vendor = vendors.find(function (v) { return v.email === email_1; });
                if (!vendor) {
                    return [2 /*return*/, res.status(401).json({ error: 'Invalid credentials' })];
                }
                if (!vendor.isActive) {
                    return [2 /*return*/, res.status(403).json({ error: 'Account is deactivated' })];
                }
                return [4 /*yield*/, (0, auth_js_1.comparePassword)(password, vendor.password)];
            case 2:
                isPasswordValid = _b.sent();
                if (!isPasswordValid) {
                    return [2 /*return*/, res.status(401).json({ error: 'Invalid credentials' })];
                }
                token = (0, auth_js_1.generateToken)(vendor.id, vendor.role, vendor.id);
                res.json({
                    token: token,
                    user: {
                        id: vendor.id,
                        email: vendor.email,
                        name: vendor.name,
                        role: vendor.role,
                        slug: vendor.slug,
                        permissions: vendor.permissions || (vendor.role === 'admin' ? auth_js_1.DEFAULT_ADMIN_PERMISSIONS : auth_js_1.DEFAULT_VENDOR_PERMISSIONS)
                    }
                });
                return [3 /*break*/, 4];
            case 3:
                err_4 = _b.sent();
                res.status(500).json({ error: err_4.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// Register endpoint (for admin to create vendors)
router.post('/auth/register', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, email_2, password, role, vendorData, vendors, existingVendor, hashedPassword, newVendor, createdVendor, token, err_5;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 4, , 5]);
                _a = req.body, email_2 = _a.email, password = _a.password, role = _a.role, vendorData = __rest(_a, ["email", "password", "role"]);
                if (!email_2 || !password) {
                    return [2 /*return*/, res.status(400).json({ error: 'Email and password are required' })];
                }
                return [4 /*yield*/, db_js_1.dbService.getVendors()];
            case 1:
                vendors = _b.sent();
                existingVendor = vendors.find(function (v) { return v.email === email_2; });
                if (existingVendor) {
                    return [2 /*return*/, res.status(409).json({ error: 'Email already exists' })];
                }
                return [4 /*yield*/, (0, auth_js_1.hashPassword)(password)];
            case 2:
                hashedPassword = _b.sent();
                newVendor = __assign(__assign({}, vendorData), { email: email_2, password: hashedPassword, role: role || 'vendor', permissions: role === 'admin' ? auth_js_1.DEFAULT_ADMIN_PERMISSIONS : auth_js_1.DEFAULT_VENDOR_PERMISSIONS, isActive: true });
                return [4 /*yield*/, db_js_1.dbService.createVendor(newVendor)];
            case 3:
                createdVendor = _b.sent();
                token = (0, auth_js_1.generateToken)(createdVendor.id, createdVendor.role, createdVendor.id);
                res.status(201).json({
                    token: token,
                    user: {
                        id: createdVendor.id,
                        email: createdVendor.email,
                        name: createdVendor.name,
                        role: createdVendor.role,
                        slug: createdVendor.slug,
                        permissions: createdVendor.permissions
                    }
                });
                return [3 /*break*/, 5];
            case 4:
                err_5 = _b.sent();
                res.status(500).json({ error: err_5.message });
                return [3 /*break*/, 5];
            case 5: return [2 /*return*/];
        }
    });
}); });
// Verify token endpoint
router.get('/auth/verify', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var token, decoded_1, vendors, vendor, err_6;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                token = (_a = req.headers.authorization) === null || _a === void 0 ? void 0 : _a.replace('Bearer ', '');
                if (!token) {
                    return [2 /*return*/, res.status(401).json({ error: 'No token provided' })];
                }
                decoded_1 = (0, auth_js_1.verifyToken)(token);
                if (!decoded_1) {
                    return [2 /*return*/, res.status(401).json({ error: 'Invalid token' })];
                }
                return [4 /*yield*/, db_js_1.dbService.getVendors()];
            case 1:
                vendors = _b.sent();
                vendor = vendors.find(function (v) { return v.id === decoded_1.userId; });
                if (!vendor || !vendor.isActive) {
                    return [2 /*return*/, res.status(401).json({ error: 'User not found or inactive' })];
                }
                res.json({
                    valid: true,
                    user: {
                        id: vendor.id,
                        email: vendor.email,
                        name: vendor.name,
                        role: vendor.role,
                        slug: vendor.slug,
                        permissions: vendor.permissions
                    }
                });
                return [3 /*break*/, 3];
            case 2:
                err_6 = _b.sent();
                res.status(500).json({ error: err_6.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// VENDORS
// -------------------------------------------------------------
// Get vendor by slug - Public for customer menu access
router.get('/vendors/by-slug/:slug', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var vendors, vendor, password, vendorWithoutPassword, err_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getVendors()];
            case 1:
                vendors = _a.sent();
                vendor = vendors.find(function (v) { return v.slug === req.params.slug; });
                if (!vendor)
                    return [2 /*return*/, res.status(404).json({ error: 'Vendor not found' })];
                password = vendor.password, vendorWithoutPassword = __rest(vendor, ["password"]);
                res.json(vendorWithoutPassword);
                return [3 /*break*/, 3];
            case 2:
                err_7 = _a.sent();
                res.status(500).json({ error: err_7.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Get all vendors - Public (for landing page)
router.get('/vendors', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var vendors, vendorsWithoutPasswords, err_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getVendors()];
            case 1:
                vendors = _a.sent();
                vendorsWithoutPasswords = vendors.map(function (v) {
                    var password = v.password, vendorWithoutPassword = __rest(v, ["password"]);
                    return vendorWithoutPassword;
                });
                res.json(vendorsWithoutPasswords);
                return [3 /*break*/, 3];
            case 2:
                err_8 = _a.sent();
                res.status(500).json({ error: err_8.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Get vendor by ID - Admin or own vendor
router.get('/vendors/:id', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var vendor, password, vendorWithoutPassword, err_9;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getVendorById(req.params.id)];
            case 1:
                vendor = _a.sent();
                if (!vendor)
                    return [2 /*return*/, res.status(404).json({ error: 'Vendor not found' })];
                // Only allow admin or the vendor themselves to view
                if (req.user.role !== 'admin' && req.user.userId !== req.params.id) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                password = vendor.password, vendorWithoutPassword = __rest(vendor, ["password"]);
                res.json(vendorWithoutPassword);
                return [3 /*break*/, 3];
            case 2:
                err_9 = _a.sent();
                res.status(500).json({ error: err_9.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Create vendor - Admin only
router.post('/vendors', auth_js_2.authenticate, (0, auth_js_2.authorize)(['admin']), function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var data, id, slug, hashedPassword, newVendor, created, password, createdWithoutPassword, err_10;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                data = req.body;
                if (!data.name)
                    return [2 /*return*/, res.status(400).json({ error: 'Vendor name is required' })];
                if (!data.email || !data.password)
                    return [2 /*return*/, res.status(400).json({ error: 'Email and password are required' })];
                id = data.id || "vendor-".concat(Date.now());
                slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                return [4 /*yield*/, (0, auth_js_1.hashPassword)(data.password)];
            case 1:
                hashedPassword = _a.sent();
                newVendor = __assign(__assign({}, data), { id: id, slug: slug, password: hashedPassword, role: data.role || 'vendor', permissions: data.role === 'admin' ? auth_js_1.DEFAULT_ADMIN_PERMISSIONS : auth_js_1.DEFAULT_VENDOR_PERMISSIONS, isActive: true });
                return [4 /*yield*/, db_js_1.dbService.createVendor(newVendor)];
            case 2:
                created = _a.sent();
                password = created.password, createdWithoutPassword = __rest(created, ["password"]);
                res.status(201).json(createdWithoutPassword);
                return [3 /*break*/, 4];
            case 3:
                err_10 = _a.sent();
                res.status(500).json({ error: err_10.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// Update vendor - Admin or own vendor
router.put('/vendors/:id', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, updated, password, updatedWithoutPassword, err_11;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 4, , 5]);
                // Only allow admin or the vendor themselves to update
                if (req.user.role !== 'admin' && req.user.userId !== req.params.id) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                if (!req.body.password) return [3 /*break*/, 2];
                _a = req.body;
                return [4 /*yield*/, (0, auth_js_1.hashPassword)(req.body.password)];
            case 1:
                _a.password = _b.sent();
                _b.label = 2;
            case 2: return [4 /*yield*/, db_js_1.dbService.updateVendor(req.params.id, req.body)];
            case 3:
                updated = _b.sent();
                if (!updated)
                    return [2 /*return*/, res.status(404).json({ error: 'Vendor not found' })];
                password = updated.password, updatedWithoutPassword = __rest(updated, ["password"]);
                res.json(updatedWithoutPassword);
                return [3 /*break*/, 5];
            case 4:
                err_11 = _b.sent();
                res.status(500).json({ error: err_11.message });
                return [3 /*break*/, 5];
            case 5: return [2 /*return*/];
        }
    });
}); });
// Delete vendor - Admin only
router.delete('/vendors/:id', auth_js_2.authenticate, (0, auth_js_2.authorize)(['admin']), function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var success, err_12;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.deleteVendor(req.params.id)];
            case 1:
                success = _a.sent();
                res.json({ success: success });
                return [3 /*break*/, 3];
            case 2:
                err_12 = _a.sent();
                res.status(500).json({ error: err_12.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// CATEGORIES
// -------------------------------------------------------------
// GET categories - Public (for customer menu)
router.get('/categories', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var vendorId, categories, err_13;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                vendorId = req.query.vendorId;
                return [4 /*yield*/, db_js_1.dbService.getCategories(vendorId)];
            case 1:
                categories = _a.sent();
                res.json(categories);
                return [3 /*break*/, 3];
            case 2:
                err_13 = _a.sent();
                res.status(500).json({ error: err_13.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/categories', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var data, id, created, err_14;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                data = req.body;
                if (!data.name || !data.vendorId) {
                    return [2 /*return*/, res.status(400).json({ error: 'name and vendorId are required' })];
                }
                // Vendors can only create categories for their own vendor
                if (req.user.role !== 'admin' && data.vendorId !== req.user.vendorId) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                id = data.id || "cat-".concat(Date.now());
                return [4 /*yield*/, db_js_1.dbService.createCategory(__assign(__assign({}, data), { id: id }))];
            case 1:
                created = _a.sent();
                res.status(201).json(created);
                return [3 /*break*/, 3];
            case 2:
                err_14 = _a.sent();
                res.status(500).json({ error: err_14.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.put('/categories/:id', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var category, updated, err_15;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, db_js_1.dbService.getCategoryById(req.params.id)];
            case 1:
                category = _a.sent();
                if (!category)
                    return [2 /*return*/, res.status(404).json({ error: 'Category not found' })];
                // Vendors can only update their own categories
                if (req.user.role !== 'admin' && category.vendorId !== req.user.vendorId) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                return [4 /*yield*/, db_js_1.dbService.updateCategory(req.params.id, req.body)];
            case 2:
                updated = _a.sent();
                res.json(updated);
                return [3 /*break*/, 4];
            case 3:
                err_15 = _a.sent();
                res.status(500).json({ error: err_15.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
router.delete('/categories/:id', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var category, success, err_16;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, db_js_1.dbService.getCategoryById(req.params.id)];
            case 1:
                category = _a.sent();
                if (!category)
                    return [2 /*return*/, res.status(404).json({ error: 'Category not found' })];
                // Vendors can only delete their own categories
                if (req.user.role !== 'admin' && category.vendorId !== req.user.vendorId) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                return [4 /*yield*/, db_js_1.dbService.deleteCategory(req.params.id)];
            case 2:
                success = _a.sent();
                res.json({ success: success });
                return [3 /*break*/, 4];
            case 3:
                err_16 = _a.sent();
                res.status(500).json({ error: err_16.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
router.post('/categories/reorder', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, vendorId, orderedIds, reordered, err_17;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.body, vendorId = _a.vendorId, orderedIds = _a.orderedIds;
                if (!vendorId || !Array.isArray(orderedIds)) {
                    return [2 /*return*/, res.status(400).json({ error: 'vendorId and orderedIds array are required' })];
                }
                return [4 /*yield*/, db_js_1.dbService.reorderCategories(vendorId, orderedIds)];
            case 1:
                reordered = _b.sent();
                res.json(reordered);
                return [3 /*break*/, 3];
            case 2:
                err_17 = _b.sent();
                res.status(500).json({ error: err_17.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// PRODUCTS / DISHES
// -------------------------------------------------------------
router.get('/products', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, vendorId, categoryId, search, vegType, products, err_18;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.query, vendorId = _a.vendorId, categoryId = _a.categoryId, search = _a.search, vegType = _a.vegType;
                return [4 /*yield*/, db_js_1.dbService.getProducts({
                        vendorId: vendorId,
                        categoryId: categoryId,
                        search: search,
                        vegType: vegType
                    })];
            case 1:
                products = _b.sent();
                res.json(products);
                return [3 /*break*/, 3];
            case 2:
                err_18 = _b.sent();
                res.status(500).json({ error: err_18.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.get('/products/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var product, err_19;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getProductById(req.params.id)];
            case 1:
                product = _a.sent();
                if (!product)
                    return [2 /*return*/, res.status(404).json({ error: 'Product not found' })];
                res.json(product);
                return [3 /*break*/, 3];
            case 2:
                err_19 = _a.sent();
                res.status(500).json({ error: err_19.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/products', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var data, id, created, err_20;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                data = req.body;
                if (!data.name || !data.vendorId || data.price === undefined) {
                    return [2 /*return*/, res.status(400).json({ error: 'name, vendorId, and price are required' })];
                }
                // Vendors can only create products for their own vendor
                if (req.user.role !== 'admin' && data.vendorId !== req.user.vendorId) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                id = data.id || "prod-".concat(Date.now());
                return [4 /*yield*/, db_js_1.dbService.createProduct(__assign(__assign({}, data), { id: id }))];
            case 1:
                created = _a.sent();
                res.status(201).json(created);
                return [3 /*break*/, 3];
            case 2:
                err_20 = _a.sent();
                res.status(500).json({ error: err_20.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.put('/products/:id', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var product, updated, err_21;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, db_js_1.dbService.getProductById(req.params.id)];
            case 1:
                product = _a.sent();
                if (!product)
                    return [2 /*return*/, res.status(404).json({ error: 'Product not found' })];
                // Vendors can only update their own products
                if (req.user.role !== 'admin' && product.vendorId !== req.user.vendorId) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                return [4 /*yield*/, db_js_1.dbService.updateProduct(req.params.id, req.body)];
            case 2:
                updated = _a.sent();
                if (!updated)
                    return [2 /*return*/, res.status(404).json({ error: 'Product not found' })];
                res.json(updated);
                return [3 /*break*/, 4];
            case 3:
                err_21 = _a.sent();
                res.status(500).json({ error: err_21.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
router.patch('/products/:id/stock', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var product, _a, stockStatus, stockCount, updates, updated, err_22;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                return [4 /*yield*/, db_js_1.dbService.getProductById(req.params.id)];
            case 1:
                product = _b.sent();
                if (!product)
                    return [2 /*return*/, res.status(404).json({ error: 'Product not found' })];
                // Vendors can only update their own products
                if (req.user.role !== 'admin' && product.vendorId !== req.user.vendorId) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                _a = req.body, stockStatus = _a.stockStatus, stockCount = _a.stockCount;
                updates = {};
                if (stockStatus)
                    updates.stockStatus = stockStatus;
                if (stockCount !== undefined)
                    updates.stockCount = stockCount;
                if (stockStatus === 'out_of_stock')
                    updates.isAvailable = false;
                else if (stockStatus === 'in_stock')
                    updates.isAvailable = true;
                return [4 /*yield*/, db_js_1.dbService.updateProduct(req.params.id, updates)];
            case 2:
                updated = _b.sent();
                if (!updated)
                    return [2 /*return*/, res.status(404).json({ error: 'Product not found' })];
                res.json(updated);
                return [3 /*break*/, 4];
            case 3:
                err_22 = _b.sent();
                res.status(500).json({ error: err_22.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
router.patch('/products/:id/toggle', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var prod, isAvailable, stockStatus, updated, err_23;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, db_js_1.dbService.getProductById(req.params.id)];
            case 1:
                prod = _a.sent();
                if (!prod)
                    return [2 /*return*/, res.status(404).json({ error: 'Product not found' })];
                // Vendors can only update their own products
                if (req.user.role !== 'admin' && prod.vendorId !== req.user.vendorId) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                isAvailable = !prod.isAvailable;
                stockStatus = isAvailable ? 'in_stock' : 'out_of_stock';
                return [4 /*yield*/, db_js_1.dbService.updateProduct(req.params.id, { isAvailable: isAvailable, stockStatus: stockStatus })];
            case 2:
                updated = _a.sent();
                res.json(updated);
                return [3 /*break*/, 4];
            case 3:
                err_23 = _a.sent();
                res.status(500).json({ error: err_23.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
router.delete('/products/:id', auth_js_2.authenticate, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var product, success, err_24;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, db_js_1.dbService.getProductById(req.params.id)];
            case 1:
                product = _a.sent();
                if (!product)
                    return [2 /*return*/, res.status(404).json({ error: 'Product not found' })];
                // Vendors can only delete their own products
                if (req.user.role !== 'admin' && product.vendorId !== req.user.vendorId) {
                    return [2 /*return*/, res.status(403).json({ error: 'Access denied' })];
                }
                return [4 /*yield*/, db_js_1.dbService.deleteProduct(req.params.id)];
            case 2:
                success = _a.sent();
                res.json({ success: success });
                return [3 /*break*/, 4];
            case 3:
                err_24 = _a.sent();
                res.status(500).json({ error: err_24.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// ORDERS
// -------------------------------------------------------------
router.get('/orders', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, vendorId, phone, status_3, orders, err_25;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.query, vendorId = _a.vendorId, phone = _a.phone, status_3 = _a.status;
                return [4 /*yield*/, db_js_1.dbService.getOrders({
                        vendorId: vendorId,
                        phone: phone,
                        status: status_3
                    })];
            case 1:
                orders = _b.sent();
                res.json(orders);
                return [3 /*break*/, 3];
            case 2:
                err_25 = _b.sent();
                res.status(500).json({ error: err_25.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.get('/orders/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var order, err_26;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getOrderById(req.params.id)];
            case 1:
                order = _a.sent();
                if (!order)
                    return [2 /*return*/, res.status(404).json({ error: 'Order not found' })];
                res.json(order);
                return [3 /*break*/, 3];
            case 2:
                err_26 = _a.sent();
                res.status(500).json({ error: err_26.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/orders', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var data, orderNumber, id, createdAt, newOrder, created, err_27;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                data = req.body;
                if (!data.vendorId || !data.customerName || !data.customerPhone || !Array.isArray(data.items)) {
                    return [2 /*return*/, res.status(400).json({ error: 'vendorId, customerName, customerPhone, and items array are required' })];
                }
                orderNumber = data.orderNumber || "#ORD-".concat(Math.floor(1000 + Math.random() * 9000));
                id = data.id || "ord-".concat(Date.now());
                createdAt = data.createdAt || new Date().toISOString();
                newOrder = __assign(__assign({}, data), { id: id, orderNumber: orderNumber, createdAt: createdAt, orderStatus: data.orderStatus || 'received' });
                return [4 /*yield*/, db_js_1.dbService.createOrder(newOrder)];
            case 1:
                created = _a.sent();
                // Broadcast new order to vendor clients
                (0, broadcast_js_1.broadcastToVendor)(data.vendorId, {
                    type: 'new_order',
                    order: created
                });
                res.status(201).json(created);
                return [3 /*break*/, 3];
            case 2:
                err_27 = _a.sent();
                res.status(500).json({ error: err_27.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.patch('/orders/:id/status', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var status_4, updated, err_28;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                status_4 = req.body.status;
                if (!status_4)
                    return [2 /*return*/, res.status(400).json({ error: 'status is required' })];
                return [4 /*yield*/, db_js_1.dbService.updateOrderStatus(req.params.id, status_4)];
            case 1:
                updated = _a.sent();
                if (!updated)
                    return [2 /*return*/, res.status(404).json({ error: 'Order not found' })];
                // Broadcast order status update to vendor clients
                (0, broadcast_js_1.broadcastToVendor)(updated.vendorId, {
                    type: 'order_status_update',
                    order: updated
                });
                res.json(updated);
                return [3 /*break*/, 3];
            case 2:
                err_28 = _a.sent();
                res.status(500).json({ error: err_28.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/orders/:id/review', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, rating, comment, updated, err_29;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.body, rating = _a.rating, comment = _a.comment;
                if (rating === undefined)
                    return [2 /*return*/, res.status(400).json({ error: 'rating is required' })];
                return [4 /*yield*/, db_js_1.dbService.addOrderReview(req.params.id, Number(rating), comment || '')];
            case 1:
                updated = _b.sent();
                if (!updated)
                    return [2 /*return*/, res.status(404).json({ error: 'Order not found' })];
                res.json(updated);
                return [3 /*break*/, 3];
            case 2:
                err_29 = _b.sent();
                res.status(500).json({ error: err_29.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// TABLES & QR
// -------------------------------------------------------------
router.get('/tables', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var vendorId, tables, err_30;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                vendorId = req.query.vendorId;
                return [4 /*yield*/, db_js_1.dbService.getTables(vendorId)];
            case 1:
                tables = _a.sent();
                res.json(tables);
                return [3 /*break*/, 3];
            case 2:
                err_30 = _a.sent();
                res.status(500).json({ error: err_30.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/tables', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var data, id, created, err_31;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                data = req.body;
                if (!data.vendorId || !data.tableNumber) {
                    return [2 /*return*/, res.status(400).json({ error: 'vendorId and tableNumber are required' })];
                }
                id = data.id || "tbl-".concat(Date.now());
                return [4 /*yield*/, db_js_1.dbService.createTable(__assign(__assign({}, data), { id: id, status: data.status || 'available' }))];
            case 1:
                created = _a.sent();
                res.status(201).json(created);
                return [3 /*break*/, 3];
            case 2:
                err_31 = _a.sent();
                res.status(500).json({ error: err_31.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.delete('/tables/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var success, err_32;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.deleteTable(req.params.id)];
            case 1:
                success = _a.sent();
                res.json({ success: success });
                return [3 /*break*/, 3];
            case 2:
                err_32 = _a.sent();
                res.status(500).json({ error: err_32.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// COUPONS
// -------------------------------------------------------------
router.get('/coupons', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var vendorId, coupons, err_33;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                vendorId = req.query.vendorId;
                return [4 /*yield*/, db_js_1.dbService.getCoupons(vendorId)];
            case 1:
                coupons = _a.sent();
                res.json(coupons);
                return [3 /*break*/, 3];
            case 2:
                err_33 = _a.sent();
                res.status(500).json({ error: err_33.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/coupons', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var data, id, created, err_34;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                data = req.body;
                if (!data.vendorId || !data.code || data.discountValue === undefined) {
                    return [2 /*return*/, res.status(400).json({ error: 'vendorId, code, and discountValue are required' })];
                }
                id = data.id || "cpn-".concat(Date.now());
                return [4 /*yield*/, db_js_1.dbService.createCoupon(__assign(__assign({}, data), { id: id, usageCount: 0 }))];
            case 1:
                created = _a.sent();
                res.status(201).json(created);
                return [3 /*break*/, 3];
            case 2:
                err_34 = _a.sent();
                res.status(500).json({ error: err_34.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.patch('/coupons/:id/toggle', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var toggled, err_35;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.toggleCoupon(req.params.id)];
            case 1:
                toggled = _a.sent();
                if (!toggled)
                    return [2 /*return*/, res.status(404).json({ error: 'Coupon not found' })];
                res.json(toggled);
                return [3 /*break*/, 3];
            case 2:
                err_35 = _a.sent();
                res.status(500).json({ error: err_35.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// CUSTOMERS & LOYALTY
// -------------------------------------------------------------
router.get('/customers', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var vendorId, customers, err_36;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                vendorId = req.query.vendorId;
                return [4 /*yield*/, db_js_1.dbService.getCustomers(vendorId)];
            case 1:
                customers = _a.sent();
                res.json(customers);
                return [3 /*break*/, 3];
            case 2:
                err_36 = _a.sent();
                res.status(500).json({ error: err_36.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/customers', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var data, customers, err_37;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                data = req.body;
                if (!data.vendorId || !data.name || !data.phone) {
                    return [2 /*return*/, res.status(400).json({ error: 'vendorId, name, and phone are required' })];
                }
                return [4 /*yield*/, db_js_1.dbService.upsertCustomerFromOrder({
                        vendorId: data.vendorId,
                        customerName: data.name,
                        customerPhone: data.phone,
                        total: data.totalSpent || 0,
                        items: []
                    })];
            case 1:
                _a.sent();
                return [4 /*yield*/, db_js_1.dbService.getCustomers(data.vendorId)];
            case 2:
                customers = _a.sent();
                res.json(customers);
                return [3 /*break*/, 4];
            case 3:
                err_37 = _a.sent();
                res.status(500).json({ error: err_37.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// -------------------------------------------------------------
// SUBSCRIPTION PLANS
// -------------------------------------------------------------
router.get('/subscription-plans', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var plans, err_38;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getSubscriptionPlans()];
            case 1:
                plans = _a.sent();
                res.json(plans);
                return [3 /*break*/, 3];
            case 2:
                err_38 = _a.sent();
                res.status(500).json({ error: err_38.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.get('/subscription-plans/active', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var plans, err_39;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getActiveSubscriptionPlans()];
            case 1:
                plans = _a.sent();
                res.json(plans);
                return [3 /*break*/, 3];
            case 2:
                err_39 = _a.sent();
                res.status(500).json({ error: err_39.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.get('/subscription-plans/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var plan, err_40;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.getSubscriptionPlanById(req.params.id)];
            case 1:
                plan = _a.sent();
                if (!plan)
                    return [2 /*return*/, res.status(404).json({ error: 'Subscription plan not found' })];
                res.json(plan);
                return [3 /*break*/, 3];
            case 2:
                err_40 = _a.sent();
                res.status(500).json({ error: err_40.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.post('/subscription-plans', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var data, id, created, err_41;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                data = req.body;
                if (!data.name || !data.price || !data.desc) {
                    return [2 /*return*/, res.status(400).json({ error: 'name, price, and desc are required' })];
                }
                id = data.id || data.name.toLowerCase().replace(/\s+/g, '-');
                return [4 /*yield*/, db_js_1.dbService.createSubscriptionPlan(__assign(__assign({}, data), { id: id }))];
            case 1:
                created = _a.sent();
                res.status(201).json(created);
                return [3 /*break*/, 3];
            case 2:
                err_41 = _a.sent();
                res.status(500).json({ error: err_41.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.put('/subscription-plans/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var updated, err_42;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.updateSubscriptionPlan(req.params.id, req.body)];
            case 1:
                updated = _a.sent();
                if (!updated)
                    return [2 /*return*/, res.status(404).json({ error: 'Subscription plan not found' })];
                res.json(updated);
                return [3 /*break*/, 3];
            case 2:
                err_42 = _a.sent();
                res.status(500).json({ error: err_42.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.delete('/subscription-plans/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var success, err_43;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, db_js_1.dbService.deleteSubscriptionPlan(req.params.id)];
            case 1:
                success = _a.sent();
                res.json({ success: success });
                return [3 /*break*/, 3];
            case 2:
                err_43 = _a.sent();
                res.status(500).json({ error: err_43.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.put('/subscription-plans', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var plans, updated, err_44;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                plans = req.body.plans;
                if (!Array.isArray(plans)) {
                    return [2 /*return*/, res.status(400).json({ error: 'plans array is required' })];
                }
                return [4 /*yield*/, db_js_1.dbService.setSubscriptionPlans(plans)];
            case 1:
                updated = _a.sent();
                res.json(updated);
                return [3 /*break*/, 3];
            case 2:
                err_44 = _a.sent();
                res.status(500).json({ error: err_44.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
exports.default = router;
