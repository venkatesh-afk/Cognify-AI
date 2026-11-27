import { BookOpen, FileText, History } from "lucide-react";

function FeatureCards() {
  const features = [
    {
      icon: BookOpen,
      title: "AI Knowledge Assistant",
      description: "Get accurate answers from your company's knowledge base.",
    },
    {
      icon: FileText,
      title: "Document Intelligence",
      description: "Understand technical documents and find important information.",
    },
    {
      icon: History,
      title: "Conversation History",
      description: "Continue previous conversations whenever you need.",
    },
  ];

  return (
    <div className="w-full max-w-4xl grid sm:grid-cols-3 gap-4 mt-14">
      {features.map((feature, index) => {
        const Icon = feature.icon;

        return (
          <div
            key={index}
            className="p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-violet-500/[0.05] hover:border-violet-400/20 transition"
          >
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4">
              <Icon size={20} className="text-violet-400" />
            </div>

            <h3 className="text-sm font-semibold text-white mb-2">
              {feature.title}
            </h3>

            <p className="text-xs text-gray-500 leading-relaxed">
              {feature.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default FeatureCards;