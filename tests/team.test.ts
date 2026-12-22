import { describe, expect, it } from "vitest";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { initials, memberPhoto, photoSlug, visibleMembers } from "@/lib/team";

const team = DEFAULT_CONTENT.team;

describe("team", () => {
  it("makes initials from first and last name", () => {
    expect(initials("Abhijit Dehury")).toBe("AD");
    expect(initials("Priyanshu")).toBe("P");
    expect(initials("  shreya  prakash ")).toBe("SP");
  });

  it("lists every member once", () => {
    const names = team.members.map((m) => m.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("shows all 18 built-in members", () => {
    expect(visibleMembers(team)).toHaveLength(18);
  });

  it("hides members who are switched off or whose group was removed", () => {
    const edited = {
      ...team,
      groups: team.groups.filter((g) => g.name !== "Anchors"),
      members: team.members.map((m, i) => (i === 0 ? { ...m, visible: false } : m)),
    };
    // 18 minus 1 hidden founder minus 2 anchors.
    expect(visibleMembers(edited)).toHaveLength(15);
  });
});

describe("Founder story", () => {
  it("adds the requested Founder & CEO note without changing the other founder profiles", () => {
    const abhijit = team.members.find((member) => member.name === "Abhijit Dehury");

    expect(abhijit?.role).toBe("Founder & CEO");
    expect(abhijit?.bio?.split("\n\n")).toEqual([
      "A vision built into reality.",
      "“I love building software and turning ideas into something people can actually use.",
      "SYS-ARENA began with a simple vision: creating a platform where gamers, tech enthusiasts and young students are taken seriously, valued fairly and given a genuine stage to showcase their potential.",
      "Today, as Founder & CEO, I continue to build that vision — often writing code late at night, because that's where I'm happiest.",
      "Everyone deserves a stage where they belong.”",
      "— Abhijit",
    ]);
    expect(abhijit?.bio?.length).toBeLessThanOrEqual(600);
    expect(team.members.find((member) => member.name === "Abhijit Sahoo")?.bio).toBe(
      "Hi, I'm Abhijit Sahoo, Co-founder & COO of SYS-Arena\n\nMy job is to keep the arena running. I help build the platform with the founding team, plan how we work every day, and lead our Media and Editor teams, so every reel, poster and event looks as sharp as the games we host.\n\nI'm here because I believe every gamer in India deserves a fair stage. Let's build it together.",
    );
    expect(team.members.find((member) => member.name === "Abhishek Das")?.role).toBe("Co-founder & CFO");
  });
});

describe("team photos", () => {
  const member = { name: "P. Sonali Patra", role: "", group: "Media", photo: "", link: "", visible: true };

  it("makes file names from names", () => {
    expect(photoSlug("P. Sonali Patra")).toBe("p-sonali-patra");
    expect(photoSlug("  Abhijit  Dehury ")).toBe("abhijit-dehury");
  });

  it("uses the saved file, else nothing", () => {
    expect(memberPhoto(member, { "p-sonali-patra": "/profile-picture/p-sonali-patra.jpg" })).toBe("/profile-picture/p-sonali-patra.jpg");
    expect(memberPhoto(member, {})).toBe("");
  });

  it("prefers a photo set on the member", () => {
    expect(memberPhoto({ ...member, photo: "/x.png" }, { "p-sonali-patra": "/y.jpg" })).toBe("/x.png");
  });

  it("includes Nikita Maharana in the Tech team", () => {
    const nikita = team.members.find((m) => m.name === "Nikita Maharana");
    expect(nikita?.group).toBe("Tech");
    expect(nikita?.role).toBe("Frontend & Backend Manager");
    expect(memberPhoto(nikita!, {})).toBe("/nikita-maharana.jpeg");
    expect(nikita?.bio?.split("\n")).toEqual([
      "Frontend & Backend Manager",
      "Frontend Development: Developed responsive, modern, and interactive user interfaces.",
      "UI/UX Implementation: Translated design concepts into functional and user-friendly web experiences.",
      "Backend Development: Worked on server-side functionality, API integration, and application logic.",
      "Database Management: Worked with database integration and data handling for application functionality.",
      "System Integration: Coordinated frontend and backend integration to ensure seamless application performance.",
      "Performance Optimization: Improved website responsiveness, functionality, and overall user experience.",
    ]);
  });
});

describe("Tech team order", () => {
  it("lists developers before QA testers in the requested order", () => {
    const techNames = team.members
      .filter((m) => m.group === "Tech")
      .map((m) => m.name);

    expect(techNames.slice(0, 4)).toEqual([
      "Pratikhya Sahoo",
      "Subham Choudhury",
      "Nikita Maharana",
      "Divyakant Pradhan",
    ]);
  });

  it("places Brand Ambassadors between Tech and Media with exact profiles, uploaded photos, and pending designations", () => {
    const groupNames = team.groups.map((g) => g.name);
    expect(groupNames.indexOf("Brand Ambassadors")).toBe(groupNames.indexOf("Tech") + 1);
    expect(groupNames.indexOf("Media")).toBe(groupNames.indexOf("Brand Ambassadors") + 1);

    const ambassadors = team.members.filter((m) => m.group === "Brand Ambassadors");
    expect(ambassadors.map((a) => a.name)).toEqual(["Alisha Sahoo", "Disha Palai", "Sneha Pal"]);
    expect(ambassadors.find((a) => a.name === "Alisha Sahoo")?.link).toBe("https://www.instagram.com/alissshhhaa.aa/");
    expect(ambassadors.find((a) => a.name === "Disha Palai")?.link).toBe("https://www.instagram.com/donnaa.______?dmpr=emU5c253ZHg1cHBv");
    expect(ambassadors.find((a) => a.name === "Sneha Pal")?.link).toBe("https://www.instagram.com/_.sugar_plumm/");
    expect(ambassadors.map((a) => a.photo)).toEqual([
      "/profile-picture/alisha-sahoo.jpg",
      "/profile-picture/disha-palai.jpg",
      "/profile-picture/sneha-pal.jpg",
    ]);
    expect(ambassadors.every((a) => a.visible)).toBe(true);
    expect(ambassadors.every((a) => a.role === "" && a.bio === "")).toBe(true);
    // No pending slots — real members are present
    const group = team.groups.find((g) => g.name === "Brand Ambassadors");
    expect(group?.pendingSlots).toBe(0);
  });

  it("uses the existing portraits for Subham and Dibyakant", () => {
    const subham = team.members.find((m) => m.name === "Subham Choudhury");
    const divyakant = team.members.find((m) => m.name === "Divyakant Pradhan");

    expect(subham?.photo).toBe("/profile-picture/shubham-choudhury.jpeg");
    expect(subham?.role).toBe("UI/UX Developer & Database Manager");
    expect(subham?.bio?.split("\n")).toEqual([
      "UI/UX Developer & Database Manager",
      "UI/UX Design: Designed intuitive, modern, and responsive user interfaces.",
      "Frontend Development: Developed and optimized reusable frontend components.",
      "Database Management: Managed Supabase databases and ensured data integrity.",
      "Database Security: Implemented secure access controls and database policies.",
      "Workflow Optimization: Enhanced event management, tournament, and registration workflows.",
      "Quality Assurance: Performed testing, debugging, and performance improvements.",
    ]);
    expect(divyakant?.photo).toBe("/profile-picture/divyakant-pradhan.jpeg");
  });

  it("uses the corrected Tech Team designations", () => {
    expect(team.members.find((m) => m.name === "Pratikhya Sahoo")?.role).toBe("Backend Developer");
    expect(team.members.find((m) => m.name === "Subham Choudhury")?.role).toBe("UI/UX Developer & Database Manager");
    expect(team.members.find((m) => m.name === "Nikita Maharana")?.role).toBe("Frontend & Backend Manager");
    const divyakant = team.members.find((m) => m.name === "Divyakant Pradhan");
    expect(divyakant?.role).toBe("Frontend & SEO Management");
    expect(divyakant?.link).toBe("https://www.linkedin.com/in/dibyakant-pradhan-27b625457");
    expect(divyakant?.bio).toBe("Contributing to frontend management, SEO optimization and website quality assurance. Focused on testing, improving performance and ensuring a smooth user experience.");
  });
});

describe("Founder card relocation and profiles", () => {
  it("moves Shreya Samantha to Founders once, preserving her portrait and requested HR description", () => {
    const shreya = team.members.filter((member) => member.name === "Shreya Samantha");

    expect(shreya).toHaveLength(1);
    expect(shreya[0].group).toBe("Founders");
    expect(shreya[0].role).toBe("HR (Human Resources)");
    expect(memberPhoto(shreya[0])).toBe("/profile-picture/shreya-samanta.jpeg");
    expect(shreya[0].bio).toBe(
      "Driving team coordination and people management as HR, contributing to research and sponsorship initiatives at Arena Venture, and collaborating with the Tech Team to bring ideas to life through technology.",
    );
    expect(team.members.filter((member) => member.group === "Founders")).toHaveLength(4);
    expect(team.members.some((member) => member.name === "Shreya Samantha" && member.group === "Tech")).toBe(false);
  });

  it("includes the supplied Backend Developer and Founder card descriptions", () => {
    const pratikhya = team.members.find((member) => member.name === "Pratikhya Sahoo");
    const abhishek = team.members.find((member) => member.name === "Abhishek Das");

    expect(pratikhya?.bio).toContain("API Development & Integration:");
    expect(pratikhya?.bio).toContain("Building reliable systems behind every experience.");
    expect(abhishek?.role).toBe("Co-founder & CFO");
    expect(abhishek?.bio).toBe([
      "Hey, I'm Abhisek Das, CFO of SYS-Arena! 👋",
      "I handle the finance and development for our society, and I'm also the person who jumps in to fill any role the team needs — whether it's planning, tech, coordination, or last-minute problem-solving.",
      "My job is simple: make sure our ideas turn into real, well-organised events. From budgeting and sponsorships to building the systems behind the scenes, I make sure everything runs smooth, on time, and on budget.",
      "For me, SYS-Arena is not just about events — it's about giving our team a platform to learn, lead, and create something legendary together.",
    ].join("\n\n"));
  });
});

describe("Media team names", () => {
  it("updates the requested designations without changing the existing photos", () => {
    const anil = team.members.find((member) => member.name === "Anil Kumar");
    const shantanu = team.members.find((member) => member.name === "Shantanu Das");
    const sonali = team.members.find((member) => member.name === "P. Sonali Patra");
    const priyanshu = team.members.find((member) => member.name === "Priyanshu Rath");
    const kshitiz = team.members.find((member) => member.name === "Kshitiz Kumar Chandel");
    const priya = team.members.find((member) => member.name === "Priya Mahapatra");

    expect(anil?.role).toBe("Videographer");
    expect(anil?.bio).toBe("Visual storyteller behind the lens. I shoot fashion, lifestyle and moments that deserve to be remembered. Creating frames with style, emotion and confidence. Your story, captured my way.");
    expect(anil?.link).toBe("https://www.instagram.com/anilkumarrr.__/");
    expect(shantanu?.role).toBe("Visual Creator | Videographer & Photographer");
    expect(memberPhoto(anil!)).toBe("/profile-picture/subhaprakash-das.jpeg");
    expect(memberPhoto(shantanu!, { "shantanu-das": "/profile-picture/shantanu-das.jpeg" })).toBe("/profile-picture/shantanu-das.jpeg");
    expect(sonali?.role).toBe("Photographer | Visual Storyteller");
    expect(sonali?.bio).toBe("Capturing moments that people can feel through every frame.");
    expect(sonali?.link).toBe("https://www.instagram.com/phiotographor/");
    expect(priyanshu?.role).toBe("Photo Editor | Creative Visual Artist");
    expect(priyanshu?.bio).toBe("Turning raw moments into eye-catching visuals through creative photo and video editing.");
    expect(priyanshu?.link).toBe("https://www.instagram.com/legend__2x_134/");
    expect(kshitiz?.role).toBe("Anchor | Event Host");
    expect(memberPhoto(kshitiz!, {})).toBe("/profile-picture/kshitiz-kumar.jpg");
    expect(kshitiz?.link).toBe("https://www.instagram.com/i.kshitiz__/");
    expect(priya?.role).toBe("Professional Anchor | Public Speaker");
    expect(memberPhoto(priya!, {})).toBe("/profile-picture/priya-mohapatra.jpg");
    expect(priya?.bio).toBe("Creating memorable moments through event hosting and confident stage presentation.");
    expect(priya?.link).toBe("https://www.instagram.com/priya_mahapatra_18/");
  });

  it("lists Anil Kumar once with the initials AK", () => {
    const m = team.members.find((x) => x.name === "Anil Kumar");
    expect(m?.group).toBe("Media");
    expect(team.members.filter((x) => x.name === "Anil Kumar")).toHaveLength(1);
    expect(initials("Anil Kumar")).toBe("AK");
    expect(team.members.some((x) => x.name === "Subhaprakash Das")).toBe(false);
  });
});
