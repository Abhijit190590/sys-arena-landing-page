import type { Metadata } from "next";
import { Footer } from "@/components/landing/footer";
import { Navbar } from "@/components/landing/navbar";
import { UpcomingEvents } from "@/components/landing/upcoming-events";
import { getContent } from "@/lib/content/load";
import { EventsExperience } from "./events-experience";
import styles from "./events.module.css";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Events | SYS-Arena",
  description: "Explore upcoming SYS-Arena gaming and technology events.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const content = await getContent();

  return (
    <div className={styles.eventsPage}>
      <Navbar nav={content.nav} variant="events" />
      <main>
        <EventsExperience copy={content.events} services={content.services} />
        <UpcomingEvents events={content.events} />
      </main>
      <Footer footer={content.footer} site={content.site} variant="events" />
    </div>
  );
}
