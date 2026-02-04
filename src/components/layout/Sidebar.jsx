import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Key,
  Settings,
  BarChart3,
  Tag,
  User,
  HelpCircle,
  LogOut,
  Gamepad2
} from 'lucide-react';
import './Sidebar.css';

const adminNavItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { path: '/admin/orders', icon: ShoppingCart, label: 'Ordini' },
  { path: '/admin/products', icon: Package, label: 'Prodotti' },
  { path: '/admin/users', icon: Users, label: 'Utenti' },
  { path: '/admin/licenses', icon: Key, label: 'Licenze App' },
  { path: '/admin/coupons', icon: Tag, label: 'Coupon' },
  { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/admin/settings', icon: Settings, label: 'Impostazioni' },
];

const userNavItems = [
  { path: '/user', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { path: '/user/orders', icon: ShoppingCart, label: 'I Miei Ordini' },
  { path: '/user/games', icon: Gamepad2, label: 'I Miei Giochi' },
  { path: '/user/profile', icon: User, label: 'Profilo' },
  { path: '/user/support', icon: HelpCircle, label: 'Supporto' },
];

export function Sidebar({ type = 'admin', onLogout }) {
  const navItems = type === 'admin' ? adminNavItems : userNavItems;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span>TadaPlayGame</span>
        </div>
        <span className="sidebar-type-badge">
          {type === 'admin' ? 'Admin' : 'Account'}
        </span>
      </div>

      <nav className="sidebar-nav">
        <ul className="sidebar-nav-list">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `sidebar-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-logout" onClick={onLogout}>
          <LogOut size={20} />
          <span>Esci</span>
        </button>
      </div>
    </aside>
  );
}
