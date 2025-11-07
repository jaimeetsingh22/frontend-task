import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from "../logo.png"
export default function Login() {
    const nav = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    
// since api is not provided i have set the area for api callings and error handlings
    const handlesubmit = async (e) => {
        e.preventDefault();
        // API call area
        try {
            const res = await fetch('API_ENDPOINT', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });
            if (res.ok) {
                setLoading(false);
                nav('/dashboard', { replace: true });
            } else {
                alert('Login failed. Please check your credentials and try again.');
            }
        } catch (error) {
            console.error('Error during login:', error);
            alert('An error occurred. Please try again later.');
            setLoading(false);
        } finally {
            setLoading(false);
        }

    };



    return (
        <div className="min-h-screen flex flex-col items-center justify-start bg-linear-to-br from-[#071019] to-[#0b1114] text-white">
            <div className="w-full max-w-md px-4 md:px-0 mt-12 md:mt-20">
                {/* Logo */}
                <div className="flex flex-col items-center">
                    <img
                        src={logo}
                        alt="ChatSpark Logo"
                        className="w-24 md:w-32 h-auto mb-6 filter drop-shadow-[0_0_10px_rgba(0,255,255,0.3)]"
                    />

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">
                        Welcome To <span className="text-[#FFD700]">ChatSpark</span>
                    </h1>
                </div>

                {/* Login Form */}
                <div className="w-full space-y-6">
                    <div>
                        <label className="block text-base text-white mb-2">Email ID</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 rounded-lg bg-[#1a1f2e]/50 border border-gray-700 focus:outline-none focus:border-[#FFD700] text-white placeholder-gray-400"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-base text-white mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-[#1a1f2e]/50 border border-gray-700 focus:outline-none focus:border-[#FFD700] text-white placeholder-gray-400"
                            placeholder="Enter your password"
                        />
                    </div>

                    {/* Forgot Password */}
                    <div className="flex justify-end">
                        <span className="text-[#FFD700] text-sm cursor-pointer hover:underline">
                            Forget Password
                        </span>
                    </div>

                    {/* Login Button */}
                    <div className="pt-4">
                        <button
                        //remove the nav when api is connected
                            onClick={() => {
                                setLoading(true);
                                setTimeout(() => {
                                    setLoading(false);
                                    nav('/dashboard');
                                }, 2000);
                                handlesubmit(); }}
                            className="w-full flex items-center justify-center px-6 py-3 rounded-lg bg-[#0096FF] hover:bg-[#0084E0] transition-colors duration-200 text-white font-medium text-lg"
                        >
                            {
                                loading ? (
                                    <div class="animate-spin inline-block size-6 border-3 border-current border-t-transparent text-blue-100 rounded-full dark:text-blue-100" role="status" aria-label="loading">
                                        <span class="sr-only">Loading...</span>
                                    </div>) :
                                    (
                                        <>
                                            <span className="mr-2">Login IN  </span>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M17 16l4-4m0 0l-4-4m4 4H7" />
                                            </svg>
                                        </>
                                    )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
