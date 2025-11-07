import React from 'react'
import { useNavigate } from 'react-router-dom'
import logo from "../logo.png"
export default function Landing() {
  const nav = useNavigate()

  return (
    <div className="min-h-screen flex items-start justify-center pt-12 bg-linear-to-br from-[#071019] to-[#0b1114] text-white">
      <div className="w-full max-w-2xl text-center">
        {/* Logo */}
        <img
          src={logo}
          alt="ChatSpark Logo"
          className="mx-auto w-40 logo-shadow"
        />

        {/* Title */}
        <h1 className="text-4xl font-extrabold mt-6">ChatSpark</h1>
        <h2 className="text-3xl text-white/90 mt-6">
          Welcome To <span className="text-yellow-400">ChatSpark</span>
        </h2>

        {/* Divider */}
        <div className="mt-6 border-t border-yellow-400/80 w-3/4 mx-auto"></div>

        {/* Login Button */}
        <button
          onClick={() => nav('/login')}
          className="mt-8 inline-flex items-center px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-lg transition-all"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 16l4-4m0 0l-4-4m4 4H7" />
          </svg>
          Login IN
        </button>
      </div>
    </div>
  )
}
