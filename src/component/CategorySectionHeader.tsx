type CategorySectionHeaderProps = {
  title: string;
};

export default function CategorySectionHeader({
  title,
}: CategorySectionHeaderProps) {
  return (
    <div className="w-full border-b border-slate-300 pb-2 mb-5">
      <h2 className="text-[20px] sm:text-[22px] font-bold tracking-tight text-slate-900">
        {title}
      </h2>
    </div>
  );
}
