
import React from 'react'

const features = [
  {
    number: '01',
    icon: '✦',
    title: 'AI Knowledge Assistant',
    description:
      'Ask questions in natural language and get intelligent answers grounded in your uploaded knowledge documents.',
    gradient: 'from-purple-500 to-indigo-500',
  },
  {
    number: '02',
    icon: '⌘',
    title: 'Document Intelligence',
    description:
      'Upload PDF documents and let Cognify process, understand, and retrieve relevant information when you need it.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    number: '03',
    icon: '↗',
    title: 'Context-Aware Conversations',
    description:
      'Keep the context of your conversations and ask follow-up questions without starting from scratch.',
    gradient: 'from-violet-500 to-pink-500',
  },
]

const Features = () => {
  return (
    <section
      id="features"
      className="relative w-full px-6 py-12 md:px-12 lg:px-20"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-400 mb-6">
            <span className="text-purple-400">✦</span>
            What Cognify Can Do
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
            Intelligence built around
            <span className="block mt-2 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              your knowledge.
            </span>
          </h2>

          <p className="mt-5 text-gray-400 leading-7 text-base md:text-lg">
            Everything you need to turn your documents into a
            knowledge base you can interact with.
          </p>

        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {features.map((feature) => (
            <div
              key={feature.number}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-7 md:p-8 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.04]"
            >

              {/* Card glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">

                {/* Number */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs tracking-[0.2em] text-gray-600">
                    {feature.number}
                  </span>

                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} bg-opacity-10 flex items-center justify-center text-white text-xl shadow-lg`}
                  >
                    {feature.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm text-gray-400 leading-7">
                  {feature.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-8 flex items-center gap-2 text-sm text-purple-400">
                  <span>Explore capability</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Features
