interface ImagePlaceholderProps {
  label: string;
  width?: string;
  height?: string;
  className?: string;
}

export default function ImagePlaceholder({ label, className = '' }: ImagePlaceholderProps) {
  return (
    <div className={`img-placeholder w-full h-full relative ${className}`}>
      <span className="font-inter text-[13px] text-brand-gold px-4">{label}</span>
      {/* Decorative corners */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-brand-gold opacity-50" />
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-brand-gold opacity-50" />
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-brand-gold opacity-50" />
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-brand-gold opacity-50" />
    </div>
  );
}
