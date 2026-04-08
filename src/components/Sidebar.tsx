import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '@store/appStore';
import { MAIN_NAV_ITEMS, SETTINGS_NAV_ITEMS } from '@constants/integrations';

function Sidebar() {
  const { user, subscriptionTier, canAccessModule } = useAppStore();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname === `/${path}`;
  };

  const getPath = (id: string) => {
    if (id === 'dashboard') return '/';
    return `/${id}`;
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">V</span>
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900">Vehana</h1>
            <p className="text-xs text-gray-500">AI Agent Platform</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <div className="space-y-1 mb-8">
          <p className="text-xs font-semibold text-gray-600 uppercase px-3 mb-3">Main Menu</p>
          {MAIN_NAV_ITEMS.map((item) => {
            const moduleRestricted = !canAccessModule(item.id as any);
            const isCurrentPath = isActive(getPath(item.id));

            return (
              <Link
                key={item.id}
                to={getPath(item.id)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors relative group ${
                  isCurrentPath
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100'
                } ${moduleRestricted ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
                {item.badge && (
                  <span className="ml-auto inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1 bg-blue-600 rounded-full">
                    {item.badge}
                  </span>
                )}
                {moduleRestricted && (
                  <span className="absolute left-full ml-2 px-2 py-1 text-xs bg-gray-900 text-white rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50">
                    Upgrade to access
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-600 uppercase px-3 mb-3">Account</p>
          {SETTINGS_NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={getPath(item.id)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive(getPath(item.id))
                  ? 'bg-blue-100 text-blue-700 font-semibold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          {user?.avatar && (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full"
            />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">
              {subscriptionTier} plan
            </p>
          </div>
        </div>
        <div className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded text-center">
          Email: {user?.email}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
