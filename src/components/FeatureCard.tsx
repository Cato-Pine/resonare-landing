interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="p-6 bg-[#171717] border border-[#262626] rounded-lg
      hover:border-[#05F26C]/30 transition-colors">
      <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#05F26C]/10 text-[#05F26C] mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-[#ededed] mb-2">{title}</h3>
      <p className="text-[#737373] leading-relaxed">{description}</p>
    </div>
  );
}
