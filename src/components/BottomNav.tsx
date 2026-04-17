import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Accueil', path: '/dashboard', icon: 'home_app_logo' },
  { label: 'Dépenses', path: '/categories', icon: 'account_balance_wallet' },
  { label: 'Revenus', path: '/add-revenue', icon: 'payments' },
  { label: 'Budgets', path: '/budgets', icon: 'pie_chart' },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-3 pb-6 bg-white border-t border-outline z-50">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center px-4 py-1 rounded-xl transition-all duration-200 active:scale-95 ${
              isActive
                ? 'bg-[#EEF2FF] text-primary scale-100'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : undefined }}
            >
              {item.icon}
            </span>
            <span className="font-body font-semibold text-[10px] uppercase tracking-wider mt-1">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
