import type { EventItem } from "@/content/site";

export function EventList({ items, empty }: { items: EventItem[]; empty: string }) {
  if (!items.length) return <p className="mt-4 text-muted">{empty}</p>;
  return (
    <ul className="mt-4 border-t border-line">
      {items.map((e, i) => (
        <li key={i} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
          <p className="font-display font-bold">{e.date}</p>
          <div>
            {e.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={e.photo} alt={e.title} className="mb-4 aspect-video w-full max-w-md rounded-lg object-cover" />
            )}
            <h3 className="font-display text-xl font-bold">{e.title}</h3>
            <p className="mt-2 max-w-prose leading-relaxed text-muted">{e.description}</p>
            <p className="mt-3 text-sm">{e.type}, {e.place}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
