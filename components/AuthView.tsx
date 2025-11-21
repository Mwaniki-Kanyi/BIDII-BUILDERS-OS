import React, { useState } from 'react';
import { User } from '../types';

interface AuthViewProps {
    onLogin: (user: User) => void;
    onSignUp: (user: User) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin, onSignUp }) => {
    const [isLoginView, setIsLoginView] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (isLoginView) {
            // In a real app, you'd fetch from your backend to verify credentials.
            // Here, we'll just simulate a successful login.
            if (!email || !password) {
                setError('Please enter email and password.');
                return;
            }
            // For demo, we create a user object from login details, assuming login is always successful
            const user: User = { id: `user_${Date.now()}`, name: email.split('@')[0], email };
            onLogin(user);
        } else {
            // Sign up
            if (!name || !email || !password) {
                setError('Please fill in all fields.');
                return;
            }
            const newUser: User = { id: `user_${Date.now()}`, name, email };
            onSignUp(newUser);
        }
    };

    const inputClasses = "w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition";

    return (
        <div className="w-full h-full flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-lg border border-cyan-400/20 rounded-2xl shadow-2xl shadow-cyan-900/20 p-8">
                <div className="text-center mb-8">
                    <div className="inline-block w-12 h-12 bg-cyan-400 rounded-md transform rotate-45 mb-4"></div>
                    <h1 className="text-3xl font-orbitron text-cyan-300 tracking-widest">BIDII OS</h1>
                    <p className="text-gray-400 mt-2">{isLoginView ? 'Welcome back, please log in.' : 'Create your account.'}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLoginView && (
                        <div>
                            <input
                                type="text"
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={inputClasses}
                                aria-label="Name"
                            />
                        </div>
                    )}
                    <div>
                         <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputClasses}
                            aria-label="Email"
                        />
                    </div>
                     <div>
                         <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={inputClasses}
                            aria-label="Password"
                        />
                    </div>
                    
                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}

                    <div>
                        <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg">
                            {isLoginView ? 'Log In' : 'Sign Up'}
                        </button>
                    </div>
                </form>

                <div className="text-center mt-6">
                    <button onClick={() => { setIsLoginView(!isLoginView); setError(''); }} className="text-sm text-cyan-300 hover:text-cyan-200">
                        {isLoginView ? 'Need an account? Sign Up' : 'Already have an account? Log In'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthView;
