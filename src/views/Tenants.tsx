import React, { useEffect, useState } from 'react';
import { useFirebase } from '../contexts/FirebaseContext';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import TenantForm from '../components/TenantForm';
import type { Tenant } from '../components/TenantForm';
import Dialog from '../components/Dialog';

const Tenants: React.FC = () => {
  const { db } = useFirebase();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Tenant | null>(null);

  useEffect(() => {
    if (!db) return;
    const unsub = onSnapshot(collection(db, 'tenants'), snap => {
      setTenants(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Tenant)));
    });
    return () => unsub();
  }, [db]);

  const handleSave = async (data: Tenant) => {
    if (editing && editing.id) {
      await updateDoc(doc(db, 'tenants', editing.id), data);
    } else {
      await addDoc(collection(db, 'tenants'), data);
    }
    setModalOpen(false);
    setEditing(null);
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, 'tenants', id));
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Inquilinos</h2>
        <button onClick={() => { setEditing(null); setModalOpen(true); }} className="px-4 py-2 rounded bg-indigo-600 text-white">Adicionar</button>
      </div>
      <div className="rounded-md border overflow-x-auto bg-white dark:bg-gray-800">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr className="border-b">
              <th className="px-4 py-2">Nome</th>
              <th className="px-4 py-2">CPF/CNPJ</th>
              <th className="px-4 py-2">Contato</th>
              <th className="px-4 py-2">Endereço</th>
              <th className="px-4 py-2 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {tenants.length === 0 && (
              <tr><td colSpan={5} className="text-center py-4 text-gray-500">Nenhum inquilino cadastrado.</td></tr>
            )}
            {tenants.map(t => (
              <tr key={t.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-4 py-2">{t.name}</td>
                <td className="px-4 py-2">{t.cf_cnpj}</td>
                <td className="px-4 py-2">{t.contact}</td>
                <td className="px-4 py-2">{t.address}</td>
                <td className="px-4 py-2 text-right space-x-2">
                  <button onClick={() => { setEditing(t); setModalOpen(true); }} className="px-2 py-1 rounded bg-yellow-400 text-white">Editar</button>
                  <button onClick={() => handleDelete(t.id!)} className="px-2 py-1 rounded bg-red-500 text-white">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Dialog open={modalOpen} onOpenChange={setModalOpen} title={editing ? 'Editar Inquilino' : 'Novo Inquilino'}>
        <TenantForm initialData={editing || undefined} onSubmit={handleSave} onCancel={() => setModalOpen(false)} />
      </Dialog>
    </div>
  );
};

export default Tenants;
