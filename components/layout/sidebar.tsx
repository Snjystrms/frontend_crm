import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiUsers, FiSettings, FiPieChart, FiFileText, FiCalendar, FiLogOut } from 'react-icons/fi';

type SidebarProps = {
  onNavigation?: () => void;
};

const navigation = [
  { name: 'Dashboard', href: '/', icon: FiHome },
  { 
    name: 'Invoices', 
    href: '/invoices', 
    icon: FiFileText,
    badge: '3 New'
  },
  { name: 'Customers', href: '/customers', icon: FiUsers },
  { name: 'Calendar', href: '/calendar', icon: FiCalendar },
  { name: 'Reports', href: '/reports', icon: FiPieChart },
  { name: 'Settings', href: '/settings', icon: FiSettings },
];

export function Sidebar({ onNavigation }: SidebarProps) {
  const pathname = usePathname();
  
  const handleLogout = () => {
    // Handle logout logic here
    if (onNavigation) onNavigation();
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200 dark:bg-gray-900 dark:border-gray-800">
      <div className="flex items-center h-16 px-6 border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">CRM Dashboard</h1>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-4 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <div key={item.name} className="relative">
                <Link
                  href={item.href}
                  className={`flex items-center p-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-400'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
                  }`}
                  onClick={onNavigation}
                >
                  <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                  <span className="font-medium">{item.name}</span>
                  {item.badge && (
                    <span className="ml-auto inline-block py-0.5 px-2 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </div>
            );
          })}
        </nav>
      </div>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
        >
          <FiLogOut className="mr-3 h-5 w-5 text-gray-400" />
          Sign out
        </button>
      </div>
    </div>
  );
}
