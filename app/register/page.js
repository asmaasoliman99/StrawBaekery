"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Marcellus } from 'next/font/google';

const marcellus = Marcellus({ 
  subsets: ['latin'], 
  weight: '400' 
});

export default function RegisterForm() {
    const router = useRouter();
    const [serviceErrors, setServiceErrors] = useState('');
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    async function submitLogic(params) {
        try {
            setLoading(true);
            setServiceErrors('');

            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(params),
            });

            const result = await response.json();

            if (response.ok) {
                router.push('/login');
            } else {
                setServiceErrors(result.message || 'Registration failed');
            }
        } catch (error) {
            setServiceErrors('An error occurred while registering. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (

        <div className="max-w-5xl w-full mx-auto bg-white rounded-[2.5rem] shadow-xl shadow-pink-100/40 border border-pink-50 
        overflow-hidden grid grid-cols-1 md:grid-cols-2 animate-in fade-in zoom-in duration-700 mt-30">
            
            <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className={`text-3xl font-bold mb-8 text-[#8C1007] text-center tracking-wide ${marcellus.className}`}>
                    Create an Account
                </h2>
                
                {serviceErrors && (
                    <div className="mb-6 p-4 bg-red-50 text-red-700 text-sm rounded-xl border border-red-100 flex items-center gap-2">
                        <span className="text-base">⚠️</span>
                        <span>{serviceErrors}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit(submitLogic)} className="space-y-5" noValidate>
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            {...register("userName", { 
                                required: "Full name is required", 
                                minLength: { value: 3, message: "Name must be at least 3 characters long" } 
                            })}
                            className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all duration-300 ${
                                errors.name 
                                ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10' 
                                : 'border-gray-200 focus:border-[#8C1007] focus:ring-1 focus:ring-[#8C1007]'
                            }`}
                            placeholder="John Doe"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1.5 font-light">{errors.name.message}</p>}
                    </div>

                    {/* Email Input */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            {...register("email", { 
                                required: "Email is required", 
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Invalid email address format"
                                }
                            })}
                            className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all duration-300 ${
                                errors.email 
                                ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10' 
                                : 'border-gray-200 focus:border-[#8C1007] focus:ring-1 focus:ring-[#8C1007]'
                            }`}
                            placeholder="example@mail.com"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1.5 font-light">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            {...register("password", { 
                                required: "Password is required", 
                                minLength: { value: 6, message: "Password must be at least 6 characters long" } 
                            })}
                            className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all duration-300 ${
                                errors.password 
                                ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-red-50/10' 
                                : 'border-gray-200 focus:border-[#8C1007] focus:ring-1 focus:ring-[#8C1007]'
                            }`}
                            placeholder="••••••••"
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1.5 font-light">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full mt-6 py-3 px-4 bg-[#8C1007] text-white text-sm font-semibold rounded-xl hover:bg-red-950 transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-red-900/10 hover:-translate-y-0.5 active:translate-y-0 ${
                            loading ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Creating Account...
                            </span>
                        ) : 'Register'}
                    </button>
                </form>
            </div>

            <div 
                className="hidden md:block relative overflow-hidden bg-cover bg-center h-full min-h-[550px]"
                style={{ backgroundImage: `url('/bac.jpg')` }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
            </div>

        </div>
    );
}