export default function SectionTitle({eyebrow, title, subtitle, id}:{eyebrow?:string; title:string; subtitle?:string; id?:string}) {
  return (
    <div id={id} className="mx-auto max-w-2xl text-center">
      {eyebrow && <p className="text-primary font-semibold">{eyebrow}</p>}
      <h2 className="mt-1 text-2xl sm:text-3xl font-bold">{title}</h2>
      {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
    </div>
  );
}
