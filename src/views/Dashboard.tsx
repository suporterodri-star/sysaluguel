import React, { useEffect, useState } from 'react';
import { useFirebase } from '../contexts/FirebaseContext';
import { collection, onSnapshot } from 'firebase/firestore';

interface Property {
  id: string;
  tenantId?: string;
  [key: string]: any;
}

interface Payment {
  id: string;
  tenantName?: string;
  propertyName?: string;
  amount?: number;
  status?: string;
  dueDate?: string;
  [key: string]: any;
}

const Dashboard: React.FC = () => {
  const { db } = useFirebase();
  const [properties, setProperties] = useState<Property[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    if (!db) return;
    const unsubProps = onSnapshot(collection(db, 'properties'), (snap) => {
      setProperties(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Property)));
    });
    const unsubPays = onSnapshot(collection(db, 'payments'), (snap) => {
      setPayments(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Payment)));
    });
    return () => { unsubProps(); unsubPays(); };
  }, [db]);

  const totalProperties = properties.length;
  const rentedProperties = properties.filter(p => p.tenantId).length;
  const openPayments = payments.filter(p => p.status === 'Aberto').length;
  const latePayments = payments.filter(p => p.status === 'Atrasado').length;

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold">Dashboard</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border bg-white text-gray-900 shadow-sm p-6 flex flex-col justify-between">
          <h3 className="text-sm font-medium">Imóveis Totais</h3>
          <div className="text-2xl font-bold">{totalProperties}</div>
        </div>
        <div className="rounded-lg border bg-white text-gray-900 shadow-sm p-6 flex flex-col justify-between">
          <h3 className="text-sm font-medium">Imóveis Alugados</h3>
          <div className="text-2xl font-bold">{rentedProperties}</div>
        </div>
        <div className="rounded-lg border bg-white text-gray-900 shadow-sm p-6 flex flex-col justify-between">
          <h3 className="text-sm font-medium">Pagamentos em Aberto</h3>
          <div className="text-2xl font-bold">{openPayments}</div>
        </div>
        <div className="rounded-lg border bg-white text-gray-900 shadow-sm p-6 flex flex-col justify-between">
          <h3 className="text-sm font-medium">Inadimplência</h3>
          <div className="text-2xl font-bold">{latePayments}</div>
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-2xl font-semibold mb-4">Pagamentos Recentes</h3>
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
              {payments.slice(0, 5).map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">{payment.tenantName || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{payment.propertyName || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{payment.amount || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{payment.status || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{payment.dueDate ? new Date(payment.dueDate).toLocaleDateString('pt-BR') : '-'}</td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">Nenhum pagamento recente.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;