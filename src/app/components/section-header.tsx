interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 mt-24">
      <h2 className="text-5xl text-[#1e3a8a] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-600">{subtitle}</p>
      )}
    </div>
  );
}
