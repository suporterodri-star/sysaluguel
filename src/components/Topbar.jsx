const Topbar = ({ onMenuClick }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm p-4">
      <div className="flex items-center justify-between">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-md bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-gray-100"
        >
          ☰
        </button>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            ID do Usuário: {localStorage.getItem('userId') || 'N/A'}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;