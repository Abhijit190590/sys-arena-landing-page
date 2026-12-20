import type { Metadata } from "next";
import { FreelanceOfferPage } from "@/components/landing/freelance-offer-page";
import { getContent } from "@/lib/content/load";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Landing Pages | SYS-Arena",
  description: "Responsive, conversion-focused landing pages from SYS-Arena.",
  alternates: { canonical: "/freelance/landing-pages" },
};

export default async function LandingPagesPage() {
  const content = await getContent();
  return <FreelanceOfferPage content={content} offer="landing-pages" />;
}
