// src/types.ts

export interface Property {
  id: string;
  name: string;
  address: string;
  type: 'Apartamento' | 'Casa' | 'Comercial';
  tenantId?: string;
  rentAmount: number;
  available: boolean;
  createdAt: string; // ISO date string
}

export interface Payment {
  id: string;
  tenantId: string;
  tenantName: string;
  propertyId: string;
  propertyName: string;
  amount: number;
  status: 'Aberto' | 'Atrasado' | 'Pago';
  dueDate: string; // ISO date string
  paidDate?: string;
  createdAt: string;
}