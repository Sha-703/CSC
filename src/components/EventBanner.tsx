import Link from "next/link";
import { events } from "@/content/site";

export function EventBanner() {
  const next = events[0];
  if (!next) return null;
  return (
    <Link href="/evenements" className="block bg-yellow px-5 py-2 text-center text-sm text-navy hover:underline">
      <strong>Prochain événement : {next.title}</strong>, {next.date}, {next.place}
    </Link>
  );
}
