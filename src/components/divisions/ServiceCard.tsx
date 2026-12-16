import Icon from '@/components/ui/AppIcon';

export default function ServiceCard({
  icon,
  title,
  description,
  example,
}: {
  icon: string;
  title: string;
  description: string;
  example?: string;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-white p-6">
      <div className="grid size-11 place-items-center rounded-xl bg-[#19192B] text-[#E4FF40]">
        <Icon name={icon} size={24} />
      </div>
      <h3 className="mb-3 mt-5 text-xl font-bold tracking-tight text-primary">{title}</h3>
      <p className="mb-auto leading-relaxed text-slate-600">{description}</p>
      {example && (
        <p className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-slate-700">
          <strong className="mr-1 text-primary">Por ejemplo,</strong> {example}
        </p>
      )}
    </article>
  );
}
