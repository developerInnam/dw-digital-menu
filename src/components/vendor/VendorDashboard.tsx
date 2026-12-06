import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { OverviewAnalyticsTab } from './tabs/OverviewAnalyticsTab';
import { OrdersTab } from './tabs/OrdersTab';
import { MenuManagementTab } from './tabs/MenuManagementTab';
import { CategoryManagementTab } from './tabs/CategoryManagementTab';
import { TableQrTab } from './tabs/TableQrTab';
import { KitchenDisplayTab } from './tabs/KitchenDisplayTab';
import { CouponsTab } from './tabs/CouponsTab';
import { CustomersTab } from './tabs/CustomersTab';
import { ShopSettingsTab } from './tabs/ShopSettingsTab';
import {
  LayoutDashboard,
  ShoppingBag,
  ChefHat,
  UtensilsCrossed,
  Layers,
  QrCode,
  Tag,
  Users,
  Store,
  ExternalLink,
  LogOut
} from 'lucide-react';

interface VendorDashboardProps {
  initialTab?: string;
}

export const VendorDashboard: React.FC<VendorDashboardProps> = ({ initialTab = 'overview' }) => {
  const { vendorSlug } = useParams<{ vendorSlug: string }>();
  const navigate = useNavigate();
  const { vendors, activeVendor, setActiveVendor, orders, isLoading } = useApp();
  const { logout } = useAuth();

  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [isLoadingVendor, setIsLoadingVendor] = useState(true);
  const isMounted = useRef(true);

  // Set vendor based on URL slug
  useEffect(() => {
    isMounted.current = true;

    const setVendorFromSlug = async () => {
      if (!vendorSlug) {
        if (isMounted.current) setIsLoadingVendor(false);
        return;
      }

      // Wait for initial data to load
      if (isLoading) {
        return;
      }

      // First try to find in already loaded vendors
      const vendor = vendors.find(v => v.slug === vendorSlug);
      if (vendor) {
        if (isMounted.current) {
          setActiveVendor(vendor.id);
          setIsLoadingVendor(false);
        }
        return;
      }

      // If not found in vendors array, fetch directly from API
      try {
        const fetchedVendor = await api.getVendorBySlug(vendorSlug);
        if (isMounted.current) {
          setActiveVendor(fetchedVendor.id);
          setIsLoadingVendor(false);
        }
      } catch (err) {
        console.error('Failed to fetch vendor by slug:', err);
        if (isMounted.current) {
          setIsLoadingVendor(false);
          // Vendor not found - redirect to home
          navigate('/');
        }
      }
    };

    setVendorFromSlug();

    return () => {
      isMounted.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vendorSlug, vendors, isLoading]);

  // Synchronize when initialTab changes (e.g. clicking KDS or Vendor Dashboard in navbar)
  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Shared modals state - MUST be before any early returns
  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false);
  const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false);

  // Show loading state while vendor is being fetched
  if (isLoading || isLoadingVendor || !activeVendor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading vendor data...</p>
        </div>
      </div>
    );
  }

  const pendingOrdersCount = orders.filter(
    o => o.orderStatus === 'received' || o.orderStatus === 'preparing'
  ).length;

  const tabs = [
    { id: 'overview', label: 'Analytics', icon: LayoutDashboard },
    { id: 'orders', label: 'Live Orders', icon: ShoppingBag, badge: pendingOrdersCount },
    { id: 'kds', label: 'Kitchen KDS', icon: ChefHat },
    { id: 'menu', label: 'Menu Items', icon: UtensilsCrossed },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'tables_qr', label: 'QR Generator', icon: QrCode },
    { id: 'coupons', label: 'Coupons & Promos', icon: Tag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'shop_details', label: 'Shop Details', icon: Store }
  ];

  const previewButton = (
    <button
      onClick={() => activeVendor && navigate(`/${activeVendor.slug}`)}
      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-orange-600 rounded-xl hover:bg-orange-50 border border-slate-200 transition-colors shrink-0"
    >
      <span>Preview QR Menu</span>
      <ExternalLink className="w-3.5 h-3.5" />
    </button>
  );

  const logoutButton = (
    <button
      onClick={() => {
        logout();
        navigate('/login');
      }}
      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 rounded-xl hover:bg-red-50 border border-slate-200 transition-colors shrink-0"
    >
      <LogOut className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">Logout</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar Navigation for Vendor Tabs */}
      <aside className="bg-white border-b md:border-b-0 md:border-r border-slate-200 md:sticky md:top-0 md:h-screen md:w-64 shrink-0 flex flex-col">
        {/* Brand / Restaurant */}
        <div className="hidden md:flex items-center gap-3 px-5 py-5 border-b border-slate-100">
          {activeVendor?.logo ? (
            <img
              src={activeVendor.logo}
              alt={activeVendor.name}
              className="w-10 h-10 rounded-xl object-cover border border-slate-200"
            />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate">{activeVendor?.name || 'Vendor Dashboard'}</p>
            <p className="text-[11px] text-slate-500 truncate">Vendor Portal</p>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex md:flex-col gap-1 px-3 py-3 overflow-x-auto md:overflow-y-auto no-scrollbar flex-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 md:w-full md:justify-start ${
                  isActive
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && tab.badge > 0 ? (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                      isActive ? 'bg-white text-orange-700' : 'bg-rose-600 text-white'
                    }`}
                  >
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Sidebar footer actions (desktop) */}
        <div className="hidden md:flex flex-col gap-2 p-4 border-t border-slate-100">
          {previewButton}
          {logoutButton}
        </div>
      </aside>

      {/* Mobile top bar with actions */}
      <div className="md:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-slate-900 truncate">
          {activeVendor?.name || 'Vendor Dashboard'}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {previewButton}
          {logoutButton}
        </div>
      </div>

      {/* Tab Contents */}
      <main className="flex-1 min-w-0">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'overview' && (
          <OverviewAnalyticsTab
            onNavigateTab={tabId => setActiveTab(tabId)}
            onOpenNewItemModal={() => {
              setActiveTab('menu');
              setIsAddItemModalOpen(true);
            }}
            onOpenNewCategoryModal={() => {
              setActiveTab('categories');
              setIsAddCategoryModalOpen(true);
            }}
          />
        )}

        {activeTab === 'orders' && <OrdersTab />}

        {activeTab === 'kds' && <KitchenDisplayTab />}

        {activeTab === 'menu' && (
          <MenuManagementTab
            isAddModalOpen={isAddItemModalOpen}
            setIsAddModalOpen={setIsAddItemModalOpen}
          />
        )}

        {activeTab === 'categories' && (
          <CategoryManagementTab
            isAddModalOpen={isAddCategoryModalOpen}
            setIsAddModalOpen={setIsAddCategoryModalOpen}
          />
        )}

        {activeTab === 'tables_qr' && <TableQrTab />}

        {activeTab === 'coupons' && <CouponsTab />}

        {activeTab === 'customers' && <CustomersTab />}

        {activeTab === 'shop_details' && <ShopSettingsTab />}
        </div>
      </main>
    </div>
  );
};
