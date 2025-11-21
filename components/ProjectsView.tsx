import React, { useState, useMemo } from 'react';
import { Project, ProjectStatus } from '../types';

// --- Reusable Components ---

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`bg-gray-800/30 backdrop-blur-sm border border-cyan-400/20 rounded-xl shadow-lg shadow-cyan-900/10 ${className}`}>
    {children}
  </div>
);

const STATUS_COLORS: Record<ProjectStatus, string> = {
  [ProjectStatus.Estimate]: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  [ProjectStatus.Approved]: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  [ProjectStatus.Scheduled]: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  [ProjectStatus.InProgress]: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  [ProjectStatus.Completed]: 'bg-green-500/20 text-green-300 border-green-500/30',
  [ProjectStatus.Invoiced]: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  [ProjectStatus.Paid]: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
};

const StatusBadge: React.FC<{ status: ProjectStatus }> = ({ status }) => (
  <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${STATUS_COLORS[status]}`}>
    {status}
  </span>
);

const Modal: React.FC<{ isOpen: boolean; onClose: () => void; children: React.ReactNode; title: string }> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="w-full max-w-2xl bg-gray-900/80 border border-cyan-400/30 rounded-2xl shadow-2xl shadow-cyan-900/20 transform transition-all" onClick={e => e.stopPropagation()}>
        <header className="flex justify-between items-center p-4 border-b border-cyan-400/20">
          <h2 className="text-xl font-orbitron text-cyan-300">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </header>
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- New Estimate Form ---
interface NewEstimateFormProps {
    onAdd: (data: any) => void;
    onClose: () => void;
}
const NewEstimateForm: React.FC<NewEstimateFormProps> = ({ onAdd, onClose }) => {
    const [formData, setFormData] = useState({
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        customerAddress: '',
        projectTitle: '',
        projectDescription: '',
        estimateAmount: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd({ ...formData, estimateAmount: Number(formData.estimateAmount) });
    };

    const formFields = [
        { name: 'customerName', label: 'Customer Name', type: 'text', required: true },
        { name: 'customerPhone', label: 'Customer Phone', type: 'tel', required: true },
        { name: 'customerEmail', label: 'Customer Email', type: 'email', required: true },
        { name: 'customerAddress', label: 'Customer Address', type: 'text', required: true },
        { name: 'projectTitle', label: 'Project Title', type: 'text', required: true },
        { name: 'projectDescription', label: 'Project Description', type: 'textarea', required: true },
        { name: 'estimateAmount', label: 'Estimate Amount ($)', type: 'number', required: true },
    ];
    
    const inputClasses = "w-full bg-gray-700/50 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition";

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {formFields.map(field => (
                <div key={field.name}>
                    <label htmlFor={field.name} className="block text-sm font-medium text-gray-300 mb-1">{field.label}</label>
                    {field.type === 'textarea' ? (
                        <textarea
                            id={field.name}
                            name={field.name}
                            value={formData[field.name as keyof typeof formData]}
                            onChange={handleChange}
                            required={field.required}
                            className={inputClasses}
                            rows={3}
                        />
                    ) : (
                         <input
                            id={field.name}
                            type={field.type}
                            name={field.name}
                            value={formData[field.name as keyof typeof formData]}
                            onChange={handleChange}
                            required={field.required}
                            className={inputClasses}
                        />
                    )}
                </div>
            ))}
            <div className="pt-4 flex justify-end gap-4">
                 <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Cancel
                </button>
                <button type="submit" className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Create Estimate
                </button>
            </div>
        </form>
    );
};


// --- Project Modal Content ---
interface ProjectDetailsProps {
    project: Project;
    onUpdate: (project: Project) => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onUpdate }) => {
    const nextActionText = (status: ProjectStatus): string | null => {
        switch(status) {
            case ProjectStatus.Estimate: return 'Approve Estimate';
            case ProjectStatus.Approved: return 'Schedule Job';
            case ProjectStatus.Scheduled: return 'Start Job';
            case ProjectStatus.InProgress: return 'Complete Job';
            case ProjectStatus.Completed: return 'Generate Invoice';
            case ProjectStatus.Invoiced: return 'Mark as Paid';
            default: return null;
        }
    };
    
    const handleActionClick = () => {
        let updatedProject = { ...project };
        switch(project.status) {
            case ProjectStatus.Estimate:
                updatedProject.status = ProjectStatus.Approved;
                break;
            case ProjectStatus.Approved:
                updatedProject.status = ProjectStatus.Scheduled;
                updatedProject.startDate = new Date().toISOString().split('T')[0];
                break;
            case ProjectStatus.Scheduled:
                updatedProject.status = ProjectStatus.InProgress;
                break;
            case ProjectStatus.InProgress:
                updatedProject.status = ProjectStatus.Completed;
                updatedProject.completionDate = new Date().toISOString().split('T')[0];
                updatedProject.actualCost = Math.round(project.estimateAmount * (1 + (Math.random() - 0.4) * 0.1));
                break;
            case ProjectStatus.Completed:
                updatedProject.status = ProjectStatus.Invoiced;
                updatedProject.invoiceId = `inv_${project.id.split('_')[1]}_${Date.now()}`;
                break;
            case ProjectStatus.Invoiced:
                updatedProject.status = ProjectStatus.Paid;
                break;
        }
        onUpdate(updatedProject);
    };

    const actionText = nextActionText(project.status);

    return (
        <div className="space-y-6 text-gray-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Project Info</h3>
                    <p><span className="font-semibold text-gray-400">Title:</span> {project.title}</p>
                    <p className="flex items-center gap-2"><span className="font-semibold text-gray-400">Status:</span> <StatusBadge status={project.status} /></p>
                    <p><span className="font-semibold text-gray-400">Description:</span> {project.description}</p>
                </div>
                 <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Customer Details</h3>
                    <p><span className="font-semibold text-gray-400">Name:</span> {project.customer.name}</p>
                    <p><span className="font-semibold text-gray-400">Phone:</span> {project.customer.phone}</p>
                    <p><span className="font-semibold text-gray-400">Email:</span> {project.customer.email}</p>
                    <p><span className="font-semibold text-gray-400">Address:</span> {project.customer.address}</p>
                </div>
            </div>

            <div className="border-t border-cyan-400/20 pt-4">
                <h3 className="text-lg font-semibold text-white mb-4">Financials</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <p><span className="font-semibold text-gray-400">Estimate Amount:</span> ${project.estimateAmount.toLocaleString()}</p>
                    <p><span className="font-semibold text-gray-400">Actual Cost:</span> {project.actualCost ? `$${project.actualCost.toLocaleString()}` : 'N/A'}</p>
                 </div>
            </div>
             <div className="border-t border-cyan-400/20 pt-4">
                <h3 className="text-lg font-semibold text-white mb-4">Timeline</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <p><span className="font-semibold text-gray-400">Estimate Date:</span> {project.estimateDate}</p>
                    <p><span className="font-semibold text-gray-400">Start Date:</span> {project.startDate || 'Not Scheduled'}</p>
                    <p><span className="font-semibold text-gray-400">Completion Date:</span> {project.completionDate || 'In Progress'}</p>
                 </div>
            </div>

            {actionText && (
                <div className="pt-6 flex justify-end">
                    <button onClick={handleActionClick} className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                        {actionText}
                    </button>
                </div>
            )}
        </div>
    );
};


// --- Project Card ---
const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => (
    <Card className="hover:border-cyan-300/50 hover:shadow-cyan-700/20 transition-all duration-300 cursor-pointer">
        <button onClick={onClick} className="w-full text-left p-4">
            <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <StatusBadge status={project.status} />
            </div>
            <p className="text-sm text-gray-400 mt-1">{project.customer.name}</p>
            <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-between text-sm">
                <span className="text-gray-400">Estimate</span>
                <span className="text-white font-mono">${project.estimateAmount.toLocaleString()}</span>
            </div>
        </button>
    </Card>
);

// --- Main Projects View ---
const filterTabs: ('All' | ProjectStatus)[] = ['All', ...Object.values(ProjectStatus)];

interface ProjectsViewProps {
  projects: Project[];
  onProjectUpdate: (project: Project) => void;
  onProjectAdd: (data: any) => void;
}

const ProjectsView: React.FC<ProjectsViewProps> = ({ projects, onProjectUpdate, onProjectAdd }) => {
    const [activeFilter, setActiveFilter] = useState<'All' | ProjectStatus>('All');
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
    const [isNewEstimateModalOpen, setIsNewEstimateModalOpen] = useState(false);


    const filteredProjects = useMemo(() => {
        if (activeFilter === 'All') return projects;
        return projects.filter(p => p.status === activeFilter);
    }, [activeFilter, projects]);

    const selectedProject = useMemo(() => {
        return projects.find(p => p.id === selectedProjectId) || null;
    }, [selectedProjectId, projects]);

    const handleUpdateAndClose = (updatedProject: Project) => {
        onProjectUpdate(updatedProject);
        setSelectedProjectId(null); // Close modal on update
    }

    const handleAddAndClose = (data: any) => {
        onProjectAdd(data);
        setIsNewEstimateModalOpen(false);
    }

    return (
        <div className="space-y-6">
            <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-orbitron text-cyan-300">Projects</h1>
                    <p className="text-gray-400">Manage all estimates and active jobs.</p>
                </div>
                 <button 
                    onClick={() => setIsNewEstimateModalOpen(true)}
                    className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-2 px-4 rounded-lg transition-colors self-start sm:self-center">
                    + New Estimate
                </button>
            </header>

            <div className="flex flex-wrap gap-2 border-b border-cyan-400/20 pb-2">
                {filterTabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveFilter(tab)}
                        className={`px-3 py-1.5 text-sm rounded-md transition-colors ${activeFilter === tab ? 'bg-cyan-500/80 text-white' : 'text-gray-300 hover:bg-gray-700/50'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(project => (
                    <ProjectCard key={project.id} project={project} onClick={() => setSelectedProjectId(project.id)} />
                ))}
            </div>

            <Modal 
                isOpen={!!selectedProject} 
                onClose={() => setSelectedProjectId(null)} 
                title={selectedProject?.title || ''}
            >
                {selectedProject && <ProjectDetails project={selectedProject} onUpdate={handleUpdateAndClose} />}
            </Modal>

            <Modal
                isOpen={isNewEstimateModalOpen}
                onClose={() => setIsNewEstimateModalOpen(false)}
                title="Create New Estimate"
            >
                <NewEstimateForm onAdd={handleAddAndClose} onClose={() => setIsNewEstimateModalOpen(false)} />
            </Modal>
        </div>
    );
};

export default ProjectsView;