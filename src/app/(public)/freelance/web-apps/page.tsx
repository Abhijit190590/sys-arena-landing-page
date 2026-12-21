import type { Metadata } from "next";
import { FreelanceOfferPage } from "@/components/landing/freelance-offer-page";
import { getContent } from "@/lib/content/load";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Web Applications | Coming Soon | SYS-Arena",
  description: "Web application development is coming soon at SYS-Arena.",
  alternates: { canonical: "/freelance/web-apps" },
};

export default async function WebAppsPage() {
  const content = await getContent();
  return <FreelanceOfferPage content={content} offer="web-apps" />;
}
