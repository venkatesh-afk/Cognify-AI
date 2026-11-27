
import { Sparkles } from "lucide-react";

function WelcomeSection() {
  return (
    <div className="w-full max-w-4xl flex flex-col items-center text-center mt-10 lg:mt-16">

      {/* Animated Cognify Orb */}
      <div className="relative w-24 h-24 mb-8 flex items-center justify-center">

        {/* Outer Glow */}
        <div className="absolute inset-0 rounded-full bg-violet-600/30 blur-2xl animate-pulse" />

        {/* Outer Orb */}
        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#E9B7FF] via-[#8B35D6] to-[#251044] shadow-[0_0_45px_rgba(168,85,247,0.55)] flex items-center justify-center">

          {/* Inner Orb */}
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C084FC] via-[#6B21A8] to-[#130820] shadow-inner flex items-center justify-center">
            <Sparkles size={25} className="text-purple-100" />
          </div>

        </div>

      </div>

      {/* Welcome Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
        Ready to Explore Your{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-purple-500">
          Knowledge?
        </span>
      </h2>

      {/* Description */}
      <p className="text-gray-400 text-sm sm:text-base mt-4 max-w-xl leading-relaxed">
        Ask questions, discover insights and get answers
        from your company's knowledge base.
      </p>

    </div>
  );
}

export default WelcomeSection;
