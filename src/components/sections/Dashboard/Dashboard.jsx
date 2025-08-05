import StatsCard from '../../common/StatsCard';
import RecentPaymentsTable from './RecentPaymentsTable';
// ✅ Adicione memoização:
import { memo, useMemo } from 'react';

const Dashboard = memo(() => {
  const stats = useMemo(() => calculateStats(data), [data]);
  return (...)
});

const Dashboard = () => {
  // Dados mockados - substitua por dados reais do Firebase
  const stats = {
    totalProperties: 24,
    rentedProperties: 18,
    openPayments: 5,
    latePayments: 2
  };

  const recentPayments = [
    { id: 1, tenantName: 'João Silva', propertyName: 'Rua A, 123', amount: 1500, status: 'Pago', dueDate: '2023-10-05' },
    { id: 2, tenantName: 'Maria Souza', propertyName: 'Rua B, 456', amount: 2000, status: 'Aberto', dueDate: '2023-11-05' },
    { id: 3, tenantName: 'Carlos Oliveira', propertyName: 'Rua C, 789', amount: 1800, status: 'Atrasado', dueDate: '2023-09-05' }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Imóveis Totais" 
          value={stats.totalProperties} 
          icon="🏠"
        />
        <StatsCard 
          title="Imóveis Alugados" 
          value={stats.rentedProperties} 
          icon="✅"
        />
        <StatsCard 
          title="Pagamentos em Aberto" 
          value={stats.openPayments} 
          icon="⏳"
        />
        <StatsCard 
          title="Inadimplência" 
          value={stats.latePayments} 
          icon="⚠️"
        />
      </div>

      <div className="mt-8">
        <h3 className="text-2xl font-semibold mb-4">Pagamentos Recentes</h3>
        <RecentPaymentsTable payments={recentPayments} />
      </div>
    </div>
  );
};

export default Dashboard;