import Image from "next/image";
import { initials, memberPhoto, type Member } from "@/lib/team";
import { cn } from "@/lib/utils";

/** Photo in a gradient ring, or the member's initials until a photo is added. */
export function MemberAvatar({
  member,
  size,
}: {
  member: Member;
  size: "lg" | "md";
}) {
  const px = size === "lg" ? 112 : 72;
  const photo = memberPhoto(member);
  const zoomPortrait = member.name === "Naresh Mahapatra";
  return (
    <div
      className={cn(
        "shrink-0 rounded-full bg-linear-to-br from-royal via-rose to-gold p-0.5",
        size === "lg" ? "size-28" : "size-18",
      )}
    >
      {photo ? (
        <div
          className={cn(
            "size-full rounded-full",
            zoomPortrait && "overflow-hidden",
          )}
        >
          <Image
            src={photo}
            alt={`Photo of ${member.name}`}
            width={px}
            height={px}
            sizes={`${px}px`}
            className={cn(
              "size-full rounded-full bg-surface object-cover",
              zoomPortrait && "scale-[1.4] -translate-y-1.5 object-bottom",
            )}
          />
        </div>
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
