import { ServicesGallery } from "@/components/landing/services-gallery";
import type { Content } from "@/lib/content/schema";

const OFFER_TITLES = [
  "Esports Tournaments",
  "Online Gaming",
  "Hackathons",
  "Technology Fests",
  "Workshops",
  "Seminars & Webinars",
  "Online & On-Ground",
];

export function Offers({ intro }: { intro: Content["intro"] }) {
  const offerings = OFFER_TITLES.flatMap((title) => {
    const point = intro.points.find((item) => item.title === title);
    return point ? [point] : [];
  });

  return <ServicesGallery offerings={offerings} />;
}
