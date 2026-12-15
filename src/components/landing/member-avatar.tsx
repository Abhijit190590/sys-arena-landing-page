import Image from "next/image";
import { initials, memberPhoto, type Member } from "@/lib/team";
import { cn } from "@/lib/utils";

/** Photo in a gradient ring, or the member's initials until a photo is added. */
export function MemberAvatar({ member, size }: { member: Member; size: "lg" | "md" }) {
  const px = size === "lg" ? 112 : 72;
  const photo = memberPhoto(member);
  return (
    <div
      className={cn(
        "shrink-0 rounded-full bg-linear-to-br from-lavender via-fuchsia to-cyan p-0.5",
        size === "lg" ? "size-28" : "size-[4.5rem]",
      )}
    >
      {photo ? (
        <Image
          src={photo}
          alt={`Photo of ${member.name}`}
          width={px}
          height={px}
          sizes={`${px}px`}
          className="size-full rounded-full bg-surface object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={member.name}
          className={cn(
            "grid size-full place-items-center rounded-full bg-surface font-heading font-bold text-fg",
            size === "lg" ? "text-3xl" : "text-xl",
          )}
        >
          {initials(member.name)}
        </div>
      )}
    </div>
  );
}
