import { NavLink } from 'react-router-dom';

const navigationItems = [
  { name: 'Dashboard', icon: '📊', path: '/' },
  { name: 'Inquilinos', icon: '👥', path: '/tenants' },
  { name: 'Proprietários', icon: '🏠', path: '/owners' },
  { name: 'Imóveis', icon: '🏢', path: '/properties' },
  { name: 'Pagamentos', icon: '💰', path: '/payments' },
  { name: 'Contrato', icon: '📝', path: '/contract' },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden ${
          isOpen ? 'block' : 'hidden'
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-xl transform transition-transform duration-300 md:relative md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">SysAluguel</h1>
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`
                }
                onClick={onClose}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;