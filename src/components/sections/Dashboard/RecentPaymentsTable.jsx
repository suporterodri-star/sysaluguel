import PropTypes from 'prop-types';

const RecentPaymentsTable = ({ payments }) => {
  return (
    <div className="rounded-md border overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr className="border-b">
            <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase">Inquilino</th>
            <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase">Imóvel</th>
            <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase">Valor</th>
            <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase">Status</th>
            <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase">Vencimento</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200">
          {payments.map((payment) => (
            <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td className="px-6 py-4 whitespace-nowrap">{payment.tenantName}</td>
              <td className="px-6 py-4 whitespace-nowrap">{payment.propertyName}</td>
              <td className="px-6 py-4 whitespace-nowrap">R$ {payment.amount.toFixed(2)}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  payment.status === 'Pago' ? 'bg-green-100 text-green-800' :
                  payment.status === 'Atrasado' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {payment.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {new Date(payment.dueDate).toLocaleDateString('pt-BR')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

RecentPaymentsTable.propTypes = {
  payments: PropTypes.array.isRequired
};

export default RecentPaymentsTable;