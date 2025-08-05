import PropTypes from 'prop-types';

const StatsCard = ({ title, value, icon }) => {
  return (
    <div className="rounded-lg border bg-white dark:bg-gray-800 shadow-sm p-6">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
        <span className="text-xl">{icon}</span>
      </div>
      <div className="mt-2">
        <p className="text-3xl font-semibold">{value}</p>
      </div>
    </div>
  );
};

StatsCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.string
};

export default StatsCard;