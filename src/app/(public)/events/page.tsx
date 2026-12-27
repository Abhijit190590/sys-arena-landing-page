import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function EventsPage() {
  redirect("https://event.sys-arena.co.in/");
}
