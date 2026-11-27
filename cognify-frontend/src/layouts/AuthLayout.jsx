
function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#211b29] flex items-center justify-center p-4 sm:p-8">

      {/* Main Container */}
      <div className="w-full max-w-[1250px] min-h-[650px] bg-[#0b0910] rounded-2xl p-3 sm:p-4 flex gap-3 sm:gap-5 shadow-2xl">

        {/* Left Branding Panel */}
        <div className="hidden md:flex relative overflow-hidden flex-1 rounded-xl bg-[#100c19]">

          {/* Background Gradients */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#30204b] via-[#130d20] to-black" />

          <div className="absolute w-[500px] h-[300px] bg-purple-700/20 blur-[100px] rounded-full top-10 -left-20" />

          <div className="absolute w-[400px] h-[300px] bg-violet-500/20 blur-[100px] rounded-full bottom-10 right-0" />

          {/* Branding */}
          <div className="relative z-10 w-full p-8 lg:p-12 flex flex-col justify-between">

            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold tracking-wide text-white">
                Cognify<span className="text-violet-400">.</span>
              </h1>

              <a
                href="/"
                className="text-sm text-gray-300 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition"
              >
                Back to website →
              </a>
            </div>

            <div>
              <p className="text-3xl lg:text-4xl font-semibold text-white leading-snug max-w-md">
                Your Knowledge.
                <br />
                Your Intelligence.
              </p>

              <p className="text-gray-400 mt-4 max-w-sm leading-relaxed">
                Discover a smarter way to explore information,
                understand documents and interact with AI.
              </p>

              <div className="flex gap-2 mt-8">
                <span className="w-12 h-1 rounded-full bg-violet-400" />
                <span className="w-8 h-1 rounded-full bg-white/20" />
                <span className="w-8 h-1 rounded-full bg-white/20" />
              </div>
            </div>

          </div>
        </div>

        {/* Right Form Panel */}
        <div className="w-full md:flex-1 rounded-xl border border-white/5 bg-[#100d17] flex items-center justify-center p-6 sm:p-10 lg:p-14">

          <div className="w-full max-w-[440px]">
            {children}
          </div>

        </div>

      </div>
    </div>
  );
}

export default AuthLayout;
