import { Mail, MessageCircle, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { InstagramIcon } from "@/components/landing/instagram-icon";
import { ContactForm } from "@/components/landing/contact-form";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionHeading } from "@/components/landing/section-heading";
import type { Content } from "@/lib/content/schema";

type Channel = { icon: ComponentType<SVGProps<SVGSVGElement>>; label: string; value: string; href: string; external?: boolean };

export function Contact({ contact, site }: { contact: Content["contact"]; site: Content["site"] }) {
  const channels: Channel[] = [
    { icon: Phone, label: "Call", value: site.phoneDisplay, href: site.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: site.phoneDisplay, href: site.whatsappHref, external: true },
  ];
  if (site.email) {
    channels.push({ icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` });
  }
  // Instagram shows once its link is set in site settings.
  if (site.instagramUrl) {
    channels.push({ icon: InstagramIcon, label: "Instagram", value: "Follow us", href: site.instagramUrl, external: true });
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-deep px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="contact-title"
            label={contact.label}
            title={<RichTitle value={contact.title} />}
            intro={contact.intro}
          />
          <ul className="grid gap-3">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-shadow hover:shadow-glow"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-violet/15 text-lavender">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted">{label}</span>
                    <span className="block font-heading text-lg font-semibold">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {contact.note ? <p className="mt-6 text-sm text-muted">{contact.note}</p> : null}
        </div>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
