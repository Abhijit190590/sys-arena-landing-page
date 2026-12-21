import type { Metadata } from "next";
import { FreelanceOfferPage } from "@/components/landing/freelance-offer-page";
import { getContent } from "@/lib/content/load";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Final Year Projects | SYS-Arena",
  description: "Build a polished final-year digital project with SYS-Arena.",
  alternates: { canonical: "/freelance/final-year-projects" },
};

export default async function FinalYearProjectsPage() {
  const content = await getContent();
  return <FreelanceOfferPage content={content} offer="final-year-projects" />;
}
