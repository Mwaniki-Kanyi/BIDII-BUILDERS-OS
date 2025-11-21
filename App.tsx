import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProjectsView from './components/ProjectsView';
import CustomersView from './components/CustomersView';
import InvoicesView from './components/InvoicesView';
import SettingsView from './components/SettingsView';
import AuthView from './components/AuthView';
import { NavItem, Project, Customer, ProjectStatus, User } from './types';
import { MOCK_PROJECTS } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<NavItem>('Dashboard');
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    try {
      const storedUser = localStorage.getItem('bqb_user');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
        setProjects(MOCK_PROJECTS); // Load projects for the logged-in user
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (user: User) => {
    localStorage.setItem('bqb_user', JSON.stringify(user));
    setCurrentUser(user);
    setProjects(MOCK_PROJECTS);
  };

  const handleSignUp = (user: User) => {
    // In a real app, you'd save this to a DB. Here we just log them in.
    localStorage.setItem('bqb_user', JSON.stringify(user));
    setCurrentUser(user);
    setProjects(MOCK_PROJECTS); // Start with mock projects for new user
  };

  const handleLogout = () => {
    localStorage.removeItem('bqb_user');
    setCurrentUser(null);
    setProjects([]);
  };

  const handleProjectUpdate = (updatedProject: Project) => {
    setProjects(prevProjects =>
      prevProjects.map(p => (p.id === updatedProject.id ? updatedProject : p))
    );
  };

  const handleProjectAdd = (newEstimateData: {
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    customerAddress: string;
    projectTitle: string;
    projectDescription: string;
    estimateAmount: number;
  }) => {
    const newCustomerId = `cust_${Date.now()}`;
    const newCustomer: Customer = {
      id: newCustomerId,
      name: newEstimateData.customerName,
      phone: newEstimateData.customerPhone,
      email: newEstimateData.customerEmail,
      address: newEstimateData.customerAddress,
    };

    const newProject: Project = {
      id: `proj_${Date.now()}`,
      customer: newCustomer,
      title: newEstimateData.projectTitle,
      description: newEstimateData.projectDescription,
      status: ProjectStatus.Estimate,
      estimateDate: new Date().toISOString().split('T')[0],
      estimateAmount: newEstimateData.estimateAmount,
      startDate: null,
      completionDate: null,
      actualCost: null,
      invoiceId: null,
    };

    setProjects(prevProjects => [newProject, ...prevProjects]);
  };

  const renderView = () => {
    switch (activeView) {
      case 'Dashboard':
        return <Dashboard projects={projects} />;
      case 'Projects':
        return <ProjectsView projects={projects} onProjectUpdate={handleProjectUpdate} onProjectAdd={handleProjectAdd} />;
      case 'Customers':
        return <CustomersView projects={projects} />;
      case 'Invoices':
        return <InvoicesView projects={projects} onProjectUpdate={handleProjectUpdate} />;
      case 'Settings':
        return <SettingsView user={currentUser!} onLogout={handleLogout} />;
      default:
        return <Dashboard projects={projects} />;
    }
  };

  if (isLoading) {
    return (
       <div className="flex h-screen w-screen items-center justify-center bg-gray-900">
        <div className="w-16 h-16 border-4 border-dashed border-cyan-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-black/50 overflow-hidden">
       <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat z-[-1] opacity-10" 
        style={{backgroundImage: "url('https://picsum.photos/seed/builder/1920/1080')"}}
      ></div>
      {!currentUser ? (
        <AuthView onLogin={handleLogin} onSignUp={handleSignUp} />
      ) : (
        <>
          <Sidebar activeView={activeView} setActiveView={setActiveView} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 ml-16 sm:ml-20 lg:ml-64 transition-all duration-300 ease-in-out overflow-y-auto">
            <div className="h-full w-full">
              {renderView()}
            </div>
          </main>
        </>
      )}
    </div>
  );
};


export default App;
