interface PageHeaderProps {
  title: string;
  showDefaultTrailing?: boolean;
  trailingContent?: React.ReactNode;
}

export function PageHeader({
  title,
  showDefaultTrailing = false,
  trailingContent,
}: PageHeaderProps) {
  return (
    <header className="glass-header fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-white/20 px-6 shadow-[0_4px_20px_-4px_rgba(138,76,0,0.05)]">
      <div className="flex items-center gap-4">
        <span className="text-xl font-bold text-primary">☰</span>
        <h1 className="text-lg font-bold text-primary">{title}</h1>
      </div>
      {trailingContent ?? (showDefaultTrailing ? (
        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-surface-container-high text-primary ring-2 ring-primary-container/15 shadow-[0_6px_18px_-8px_rgba(138,76,0,0.25)]">
          <span className="text-lg">☺</span>
        </div>
      ) : <div className="w-10" />)}
    </header>
  );
}