interface SectionTitleProps {
    title: string;
    description?: string;
  }
  
  export default function SectionTitle({
    title,
    description,
  }: SectionTitleProps) {
    return (
      <div className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {title}
        </h2>
  
        {description && (
          <p className="mt-2 text-base leading-7 text-slate-500">
            {description}
          </p>
        )}
      </div>
    );
  }