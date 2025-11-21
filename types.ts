export type NavItem = 'Dashboard' | 'Projects' | 'Customers' | 'Invoices' | 'Settings';

// Fix: Completed the ProjectStatus enum with all required statuses.
export enum ProjectStatus {
  Estimate = 'Estimate',
  Approved = 'Approved',
  Scheduled = 'Scheduled',
  InProgress = 'In Progress',
  Completed = 'Completed',
  Invoiced = 'Invoiced',
  Paid = 'Paid',
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface Project {
  id: string;
  customer: Customer;
  title: string;
  description: string;
  status: ProjectStatus;
  estimateDate: string;
  estimateAmount: number;
  startDate: string | null;
  completionDate: string | null;
  actualCost: number | null;
  invoiceId: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
