
import React from 'react'
import { Link } from 'react-router-dom'

const technologies = [
  'Spring AI',
  'RAG',
  'Ollama',
  'PostgreSQL',
  'pgvector',
  'React',
]

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden px-6 py-24 md:px-12 lg:px-20"
    >
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-purple-600/10 blur-[140px] pointer-events-none" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">

        {/* Left content */}
        <div>

          {/* Heading */}
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl leading-tight">
            Knowledge should be
            <span className="block bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
              easy to explore.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 text-base leading-8 text-gray-400">
            Cognify is an AI-powered knowledge and support platform
            designed to make information easier to access and understand.
            Instead of manually searching through documents, users can
            simply ask questions and interact with their knowledge base
            through natural conversations.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-400">
            Built using Retrieval-Augmented Generation (RAG), Cognify
            retrieves relevant information from its knowledge base to
            provide context-aware responses. It also aims to avoid
            making up answers when the available information is
            insufficient.
          </p>

          {/* Highlights */}
          <div className="mt-8 space-y-4">

            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-purple-400">
                ✓
              </div>

              <p className="text-sm leading-6 text-gray-300">
                Answers grounded in retrieved knowledge
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-purple-400">
                ✓
              </div>

              <p className="text-sm leading-6 text-gray-300">
                Natural language interaction with documents
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-purple-400">
                ✓
              </div>

              <p className="text-sm leading-6 text-gray-300">
                Context-aware conversations with AI
              </p>
            </div>

          </div>

          {/* CTA */}
          <div className="mt-9">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-gray-200"
            >
              Explore Cognify
              <span>→</span>
            </Link>
          </div>

        </div>

        {/* Right visual */}
        <div className="relative">

          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-purple-600/20 blur-[100px] pointer-events-none" />

          {/* Card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#15121f] via-[#0c0c12] to-[#11101b] p-7 shadow-2xl shadow-purple-900/10 md:p-9">

            {/* Card header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-6">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg shadow-purple-500/20">
                  <span className="text-xl">✦</span>
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Cognify AI
                  </h3>
                  <p className="text-xs text-gray-500">
                    Knowledge & Support Platform
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-3 py-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                <span className="text-xs text-violet-400">
                  AI Powered
                </span>
              </div>

            </div>

            {/* Core architecture */}
            <div className="mt-7">

              <p className="mb-4 text-xs tracking-[0.15em] text-gray-500 uppercase">
                Built with
              </p>

              <div className="grid grid-cols-2 gap-3">

                {technologies.map((technology, index) => (
                  <div
                    key={technology}
                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5 transition hover:border-purple-500/20 hover:bg-white/[0.04]"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                      {['⚡', '◈', '✦', '▤', '⌘', '◉'][index]}
                    </div>

                    <span className="text-sm text-gray-300">
                      {technology}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            {/* Bottom info */}
            <div className="mt-7 rounded-xl border border-purple-500/15 bg-purple-500/[0.04] p-4">

              <div className="flex items-center gap-2 text-sm text-purple-300">
                <span>✦</span>
                Retrieval-Augmented Generation
              </div>

              <p className="mt-2 text-xs leading-6 text-gray-500">
                Combining semantic retrieval with language models
                to generate answers using relevant knowledge.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About
