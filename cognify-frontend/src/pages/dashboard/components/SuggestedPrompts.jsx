
import { Sparkles } from "lucide-react";

function SuggestedPrompts({ onSelectPrompt }) {
  const suggestedPrompts = [
    "Summarize the key specifications of our latest product.",
    "What troubleshooting steps are documented for this equipment?",
    "Compare the installation requirements of two products.",
    "Find the inspection procedure for this installation.",
  ];

  return (
    <div className="w-full max-w-3xl mt-8">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={15} className="text-violet-400" />

        <p className="text-sm text-gray-400">
          Try asking Cognify
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {suggestedPrompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onSelectPrompt(prompt)}
            className="text-left p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-violet-500/[0.07] hover:border-violet-400/20 transition text-sm text-gray-400 hover:text-white leading-relaxed"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SuggestedPrompts;
