
import { Project, Customer, ProjectStatus } from './types';
import React from 'react';

// --- ICONS ---

export const DashboardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M9 4v16m6-16v16" />
  </svg>
);

export const ProjectsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>
);

export const CustomersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 10a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

export const InvoicesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

export const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const ConstructionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-1.621-.87a3 3 0 01-.879-2.122v-1.007m-9 0a3 3 0 003.75 0M9 17.25h6m6-1.5V12a3 3 0 00-3-3H6a3 3 0 00-3 3v3.75m18 0a3 3 0 00-3-3V6a3 3 0 00-3-3h-3a3 3 0 00-3 3v3.75m6 0a3 3 0 00-3-3V6a3 3 0 00-3-3H6a3 3 0 00-3 3v3.75m18 0v-3.75a3 3 0 00-3-3h-3a3 3 0 00-3 3v3.75m0-9.75h-3a3 3 0 00-3 3v3.75" />
    </svg>
);

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'cust_001', name: 'Alice Johnson', phone: '555-0101', email: 'alice.j@email.com', address: '123 Maple St, Springfield' },
  { id: 'cust_002', name: 'Bob Williams', phone: '555-0102', email: 'bob.w@email.com', address: '456 Oak Ave, Metropolis' },
  { id: 'cust_003', name: 'Charlie Brown', phone: '555-0103', email: 'charlie.b@email.com', address: '789 Pine Ln, Gotham' },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj_001',
    customer: MOCK_CUSTOMERS[0],
    title: 'Kitchen Remodel',
    description: 'Full kitchen renovation including cabinets, countertops, and flooring.',
    status: ProjectStatus.InProgress,
    estimateDate: '2023-09-05',
    estimateAmount: 25000,
    startDate: '2023-10-15',
    completionDate: null,
    actualCost: null,
    invoiceId: null,
  },
  {
    id: 'proj_002',
    customer: MOCK_CUSTOMERS[1],
    title: 'Bathroom Addition',
    description: 'New master bathroom construction in the north wing.',
    status: ProjectStatus.Scheduled,
    estimateDate: '2023-09-10',
    estimateAmount: 35000,
    startDate: '2023-11-20',
    completionDate: null,
    actualCost: null,
    invoiceId: null,
  },
  {
    id: 'proj_003',
    customer: MOCK_CUSTOMERS[2],
    title: 'Deck Construction',
    description: 'Build a new multi-level deck in the backyard.',
    status: ProjectStatus.Estimate,
    estimateDate: '2023-10-20',
    estimateAmount: 12000,
    startDate: null,
    completionDate: null,
    actualCost: null,
    invoiceId: null,
  },
  {
    id: 'proj_004',
    customer: MOCK_CUSTOMERS[0],
    title: 'Roof Replacement',
    description: 'Complete tear-off and replacement of the main house roof.',
    status: ProjectStatus.Paid,
    estimateDate: '2023-07-01',
    estimateAmount: 18000,
    startDate: '2023-08-10',
    completionDate: '2023-08-25',
    actualCost: 18500,
    invoiceId: 'inv_001',
  },
  {
    id: 'proj_005',
    customer: MOCK_CUSTOMERS[1],
    title: 'Basement Finishing',
    description: 'Finish basement with drywall, electrical, and flooring.',
    status: ProjectStatus.Invoiced,
    estimateDate: '2023-08-15',
    estimateAmount: 22000,
    startDate: '2023-09-01',
    completionDate: '2023-09-30',
    actualCost: 22300,
    invoiceId: 'inv_002',
  },
   {
    id: 'proj_006',
    customer: MOCK_CUSTOMERS[2],
    title: 'Window Replacement',
    description: 'Replace all windows on the second floor with energy-efficient models.',
    status: ProjectStatus.Approved,
    estimateDate: '2023-10-01',
    estimateAmount: 9500,
    startDate: null,
    completionDate: null,
    actualCost: null,
    invoiceId: null,
  },
  {
    id: 'proj_007',
    customer: MOCK_CUSTOMERS[0],
    title: 'Exterior Painting',
    description: 'Repaint the entire exterior of the house.',
    status: ProjectStatus.Completed,
    estimateDate: '2023-09-20',
    estimateAmount: 8000,
    startDate: '2023-10-05',
    completionDate: '2023-10-18',
    actualCost: 8250,
    invoiceId: null,
  },
];
