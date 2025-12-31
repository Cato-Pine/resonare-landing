interface StepCardProps {
  number: string;
  title: string;
  description: string;
}

export default function StepCard({ number, title, description }: StepCardProps) {
  return (
    <div className="relative flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center
        rounded-full bg-[#05F26C] text-[#0a0a0a] font-mono font-bold text-lg">
        {number}
      </div>
      <div className="pt-1">
        <h3 className="text-lg font-semibold text-[#ededed] mb-1">{title}</h3>
        <p className="text-[#737373] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
