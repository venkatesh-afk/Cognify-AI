
import React from 'react'

const steps = [
  {
    number: '01',
    title: 'Upload Your Documents',
    description:
      'Upload PDF documents to your knowledge base. Cognify extracts the text and prepares it for intelligent retrieval.',
    icon: '↑',
    label: 'DOCUMENT INGESTION',
    visual: (
      <div className="rounded-xl border border-white/10 bg-[#0b0b10] p-4">
        <div className="flex items-center gap-3 rounded-lg border border-purple-500/20 bg-purple-500/5 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/15 text-purple-400">
            PDF
          </div>
          <div className="min-w-0">
            <p className="text-sm text-gray-200">Knowledge.pdf</p>
            <p className="text-xs text-gray-500">Document uploaded</p>
          </div>
          <span className="ml-auto text-green-400">✓</span>
        </div>

        <div className="mt-4 space-y-2">
          <div className="h-2 w-full rounded-full bg-white/5">
            <div className="h-2 w-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500" />
          </div>
          <p className="text-xs text-gray-500">Processing document...</p>
        </div>
      </div>
    ),
  },
  {
    number: '02',
    title: 'Retrieve Relevant Context',
    description:
      'Your question is converted into embeddings and matched against stored document vectors to find the most relevant information.',
    icon: '⌕',
    label: 'SEMANTIC SEARCH',
    visual: (
      <div className="rounded-xl border border-white/10 bg-[#0b0b10] p-4">
        <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
          <p className="text-xs text-gray-500 mb-2">Query embedding</p>
          <div className="flex flex-wrap gap-1.5">
            {[65, 40, 80, 55, 30, 75, 45, 90].map((width, index) => (
              <div
                key={index}
                className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500"
                style={{ width: `${width}%`, opacity: 0.4 + (index % 4) * 0.15 }}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 space-y-2">
          {[1, 2, 3].map((item, index) => (
            <div
              key={item}
              className={`flex items-center gap-2 rounded-lg border p-2 ${
                index === 0
                  ? 'border-purple-500/30 bg-purple-500/5'
                  : 'border-white/5 bg-white/[0.02]'
              }`}
            >
              <span className="text-xs text-purple-400">✦</span>
              <div className="h-1.5 flex-1 rounded-full bg-white/10" />
              <span className="text-[10px] text-gray-600">
                {index === 0 ? 'Relevant' : 'Match'}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    number: '03',
    title: 'Get Intelligent Answers',
    description:
      'Spring AI combines the retrieved context with your question to generate a helpful answer grounded in your knowledge base.',
    icon: '✦',
    label: 'AI GENERATION',
    visual: (
      <div className="rounded-xl border border-white/10 bg-[#0b0b10] p-4">
        <div className="flex gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 text-sm">
            ✦
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-2 h-2 w-24 rounded-full bg-purple-400/30" />
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-white/10" />
              <div className="h-2 w-[90%] rounded-full bg-white/10" />
              <div className="h-2 w-[65%] rounded-full bg-white/10" />
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-purple-500/20 bg-purple-500/5 px-3 py-2">
          <p className="text-xs text-purple-300">
            Answer generated using retrieved context
          </p>
        </div>
      </div>
    ),
  },
]

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="relative w-full overflow-hidden px-6 py-2 md:px-12 lg:px-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            From documents to
            <span className="mt-2 block bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
              intelligent answers.
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 md:text-lg">
            Your knowledge goes through a simple process to deliver
            relevant, context-aware responses.
          </p>

        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          {steps.map((step, index) => (
            <div key={step.number} className="relative">

              {/* Connecting line */}
              {index !== steps.length - 1 && (
                <div className="absolute left-[calc(100%+12px)] top-12 z-10 hidden h-px w-6 bg-gradient-to-r from-purple-500/40 to-transparent lg:block" />
              )}

              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.04] md:p-7">

                {/* Step number and icon */}
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-sm tracking-[0.2em] text-gray-600">
                    STEP {step.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-xl text-purple-400 transition-transform duration-300 group-hover:scale-110">
                    {step.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-3 min-h-[84px] text-sm leading-7 text-gray-400">
                  {step.description}
                </p>

                {/* Visual */}
                <div className="mt-7">
                  {step.visual}
                </div>

                {/* Label */}
                <div className="mt-5 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                  <span className="text-[10px] tracking-[0.15em] text-gray-500">
                    {step.label}
                  </span>
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Bottom note */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500">
            Powered by <span className="text-gray-300">Spring AI</span>,
            {' '}<span className="text-gray-300">Ollama</span> and
            {' '}<span className="text-gray-300">PostgreSQL + pgvector</span>
          </p>
        </div>

      </div>
    </section>
  )
}

export default HowItWorks
