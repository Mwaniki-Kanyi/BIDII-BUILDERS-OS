import React from 'react';
import { User } from '../types';

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`bg-gray-800/30 backdrop-blur-sm border border-cyan-400/20 rounded-xl shadow-lg shadow-cyan-900/10 ${className}`}>
      {children}
    </div>
);

interface SettingsViewProps {
    user: User;
    onLogout: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ user, onLogout }) => {
    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <header>
                <h1 className="text-3xl font-orbitron text-cyan-300">Settings</h1>
                <p className="text-gray-400">Manage your account and preferences.</p>
            </header>

            <Card className="p-6">
                <h2 className="text-xl font-semibold text-white mb-4">User Profile</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400">Name</label>
                        <p className="text-lg text-white mt-1">{user.name}</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400">Email</label>
                        <p className="text-lg text-white mt-1">{user.email}</p>
                    </div>
                </div>
            </Card>

            <Card className="p-6">
                 <h2 className="text-xl font-semibold text-white mb-4">Account Actions</h2>
                 <button 
                    onClick={onLogout}
                    className="w-full sm:w-auto bg-red-600/80 hover:bg-red-500/80 text-white font-bold py-2 px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                    Log Out
                </button>
            </Card>
        </div>
    );
};

export default SettingsView;
