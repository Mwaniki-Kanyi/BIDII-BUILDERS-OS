import React, { useMemo, useState } from 'react';
import { Project, Customer } from '../types';

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`bg-gray-800/30 backdrop-blur-sm border border-cyan-400/20 rounded-xl shadow-lg shadow-cyan-900/10 ${className}`}>
      {children}
    </div>
);

interface CustomersViewProps {
    projects: Project[];
}

const CustomersView: React.FC<CustomersViewProps> = ({ projects }) => {
    const customers = useMemo(() => {
        const customerMap = new Map<string, { customer: Customer; projectCount: number }>();
        projects.forEach(project => {
            if (customerMap.has(project.customer.id)) {
                customerMap.get(project.customer.id)!.projectCount++;
            } else {
                customerMap.set(project.customer.id, { customer: project.customer, projectCount: 1 });
            }
        });
        return Array.from(customerMap.values()).sort((a, b) => a.customer.name.localeCompare(b.customer.name));
    }, [projects]);

    const [searchTerm, setSearchTerm] = useState('');

    const filteredCustomers = customers.filter(c => 
        c.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                 <div>
                    <h1 className="text-3xl font-orbitron text-cyan-300">Customers</h1>
                    <p className="text-gray-400">View and manage customer information.</p>
                </div>
            </header>
            
            <div className="relative">
                 <input 
                    type="text"
                    placeholder="Search customers by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full max-w-lg bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
                />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCustomers.map(({ customer, projectCount }) => (
                    <Card key={customer.id} className="p-6 flex flex-col">
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-white">{customer.name}</h3>
                            <p className="text-sm text-cyan-300 truncate">{customer.email}</p>
                            <p className="text-sm text-gray-400 mt-2">{customer.phone}</p>
                            <p className="text-sm text-gray-400">{customer.address}</p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-between items-center">
                            <span className="text-gray-400 text-sm">Projects</span>
                            <span className="text-white font-bold text-lg font-orbitron">{projectCount}</span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default CustomersView;
