import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#07070b] px-6 py-12 md:px-12 lg:px-20">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Main Footer */}
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-3">
              <span className="text-2xl font-semibold tracking-tight">
                Cognify<span className="text-violet-400">.</span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Your knowledge, connected. An intelligent platform that helps you
              explore documents, retrieve information, and get meaningful
              answers through AI.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-12 sm:gap-20">
            <div>
              <h3 className="mb-4 text-sm font-semibold text-white">
                Platform
              </h3>

              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <a
                  href="#features"
                  className="transition hover:text-purple-400"
                >
                  Features
                </a>

                <a
                  href="#how-it-works"
                  className="transition hover:text-purple-400"
                >
                  How It Works
                </a>

                <a href="#about" className="transition hover:text-purple-400">
                  About Cognify
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold text-white">
                Get Started
              </h3>

              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <Link to="/login" className="transition hover:text-purple-400">
                  Sign In
                </Link>

                <Link
                  to="/register"
                  className="transition hover:text-purple-400"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Cognify. Built with curiosity and AI.
          </p>

          <p className="text-xs text-gray-500">
            AI-Powered Knowledge & Support Platform
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
