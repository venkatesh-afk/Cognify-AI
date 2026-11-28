
import React from 'react'
import { Link } from 'react-router-dom'
import Features from './Features'
import HowItWorks from './HowItWorks'
import About from './About'
import Footer from './Footer'

const Landing = () => {
  return (
    <div className="min-h-screen w-full max-w-full bg-[#07070b] text-white overflow-x-clip">

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] rounded-full bg-purple-700/20 blur-[150px]" />
        <div className="absolute bottom-[-250px] left-[-100px] w-[700px] h-[600px] rounded-full bg-indigo-700/20 blur-[150px]" />
      </div>

      {/* Main container */}
      <div className="relative min-h-screen w-full max-w-full overflow-x-clip bg-gradient-to-br from-[#101016] via-[#08080d] to-[#160b25]">

        {/* Navbar */}
        <nav className="relative z-10 flex items-center justify-between px-6 py-7 md:px-12 lg:px-20">

          {/* Left navigation */}
          <div className="hidden md:flex items-center gap-7 text-sm text-gray-400">
            <a href="#home" className="text-white hover:text-purple-400 transition">
              Home
            </a>

            <a href="#features" className="hover:text-white transition">
              Features
            </a>

            <a href="#how-it-works" className="hover:text-white transition">
              How It Works
            </a>

            <a href="#about" className="hover:text-white transition">
              About
            </a>
          </div>

          {/* Logo */}
          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2"
          >
          
            <span className="text-2xl font-semibold tracking-tight">
              Cognify<span className="text-violet-400">.</span>
            </span>
          </Link>

          {/* Right buttons */}
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden sm:block text-sm text-gray-300 hover:text-white transition"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              className="rounded-full bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-gray-200 transition"
            >
              Get Started
            </Link>
          </div>

        </nav>

        {/* Hero */}
        <section
          id="home"
          className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-16 md:pt-10"
        >


          {/* Heading */}
          <h1 className="max-w-full sm:max-w-5xl text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-tight">
            Your Knowledge.
            <br />

            <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
              One Intelligent Assistant.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-3xl text-gray-400 text-base md:text-lg leading-8">
            Turn your documents into answers. Ask questions, explore
            information, and discover insights with an AI assistant
            powered by your knowledge base.
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-col sm:flex-row items-center gap-4">
            <Link
              to="/register"
              className="px-7 py-3.5 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition"
            >
              Get Started for Free →
            </Link>

            <Link
              to="/login"
              className="px-7 py-3.5 rounded-full border border-white/20 text-white hover:bg-white/5 transition"
            >
              Sign In
            </Link>
          </div>

          {/* Chat preview */}
          <div className="relative mt-20 w-full max-w-3xl">

            {/* Glow */}
            <div className="absolute inset-0 bg-purple-600/30 blur-[100px] rounded-full pointer-events-none" />

            {/* Chat box */}
            <div className="relative w-full rounded-2xl border border-white/10 bg-[#111114] shadow-2xl shadow-purple-900/20 overflow-hidden text-left">

              {/* Chat header */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />

                <span className="ml-3 text-sm text-gray-500">
                  Cognify AI Assistant
                </span>
              </div>

              {/* Chat content */}
              <div className="p-6 md:p-8 min-h-[230px]">

                {/* User message */}
                <div className="flex justify-end">
                  <div className="rounded-2xl rounded-br-sm bg-purple-600/20 border border-purple-500/20 px-4 py-3 max-w-md">
                    <p className="text-sm text-gray-200">
                      What products does Nexora offer?
                    </p>
                  </div>
                </div>

                {/* AI response */}
                <div className="mt-6 flex gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                    ✦
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-gray-300 leading-7">
                      Nexora offers smart home devices designed to
                      make everyday living more convenient through
                      connected technology.
                    </p>

                    <p className="mt-3 text-xs text-purple-400">
                      ✦ Generated using knowledge-base context
                    </p>
                  </div>
                </div>

              </div>

              {/* Fake input preview */}
              <div className="px-5 pb-5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#09090c] px-4 py-4">
                  <span className="text-sm text-gray-600 truncate">
                    Ask anything about your knowledge base...
                  </span>

                  <div className="w-8 h-8 shrink-0 rounded-lg bg-purple-600 flex items-center justify-center">
                    ↑
                  </div>
                </div>
              </div>

            </div>
          </div>

        </section>

        <Features />
        <HowItWorks />
        <About />
        <Footer />

      </div>

    </div>
  )
}

export default Landing
