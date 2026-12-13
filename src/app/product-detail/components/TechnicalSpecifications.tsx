import Icon from '@/components/ui/AppIcon';

export default function TechnicalSpecifications({
  specs,
}: {
  specs?: Record<string, string> | null;
}) {
  const rows = Object.entries(specs ?? {}).filter(([, value]) => value?.trim());

  return (
    <section
      aria-labelledby="technical-specifications"
      className="mb-16 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      <div className="flex items-center gap-3 border-b-2 border-accent bg-primary px-4 py-5 sm:px-6">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-primary"
        >
          <Icon name="CpuChipIcon" size={22} />
        </span>
        <h2 id="technical-specifications" className="text-lg font-extrabold text-white sm:text-xl">
          Especificaciones técnicas
        </h2>
      </div>

      {rows.length ? (
        <table
          aria-labelledby="technical-specifications"
          className="w-full table-fixed text-left text-sm"
        >
          <thead className="border-b border-border bg-muted text-primary">
            <tr>
              <th scope="col" className="w-2/5 px-4 py-3 sm:w-1/3 sm:px-6">
                Característica
              </th>
              <th scope="col" className="px-4 py-3 sm:px-6">
                Detalle
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map(([label, value]) => (
              <tr key={label} className="even:bg-muted/50 hover:bg-lime-50">
                <th
                  scope="row"
                  className="break-words px-4 py-3.5 align-top font-bold text-primary sm:px-6"
                >
                  {label}
                </th>
                <td className="break-words px-4 py-3.5 align-top font-medium text-foreground sm:px-6">
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="px-4 py-6 text-sm text-muted-foreground sm:px-6">
          Este producto aún no tiene especificaciones publicadas.
        </p>
      )}
    </section>
  );
}
