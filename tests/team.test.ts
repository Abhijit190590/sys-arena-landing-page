import { describe, expect, it } from "vitest";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { initials, memberPhoto, memberProfile, photoSlug, visibleMembers } from "@/lib/team";

const team = DEFAULT_CONTENT.team;

describe("team", () => {
  it("provides the requested profile details for the five specified members", () => {
    expect(memberProfile("P. Sonali Patra")).toEqual({
      designation: "Photographer | Visual Storyteller",
      description: "Capturing moments that people can feel through every frame.",
      instagram: "phiotographor",
    });
    expect(memberProfile("Shantanu Das")).toEqual({
      designation: "Visual Creator | Videographer & Photographer",
      description: "Capturing moments, emotions and stories through creative visuals.",
      instagram: "capturedbySantanu",
    });
    expect(memberProfile("Priyanshu Rath")).toEqual({
      designation: "Photo Editor | Creative Visual Artist",
      description: "Turning raw moments into eye-catching visuals through creative photo and video editing.",
      instagram: "legend__2x_134",
    });
    expect(memberProfile("Kshitiz Kumar Chandel")).toEqual({
      designation: "Anchor | Event Host",
      description: "Hosting events, engaging audiences and making every stage memorable.",
      instagram: "i.kshitiz__",
    });
    expect(memberProfile("Priya Mahapatra")).toEqual({
      designation: "Professional Anchor | Public Speaker",
      description: "Creating memorable moments through event hosting and confident stage presentation.",
      instagram: "priya_mahapatra_18",
    });
    expect(memberProfile("Jayashree Manna")).toBeUndefined();
  });
  it("makes initials from first and last name", () => {
    expect(initials("Abhijit Dehury")).toBe("AD");
    expect(initials("Priyanshu")).toBe("P");
    expect(initials("  shreya  prakash ")).toBe("SP");
  });

  it("lists every member once", () => {
    const names = team.members.map((m) => m.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("shows all 20 built-in members", () => {
    expect(visibleMembers(team)).toHaveLength(20);
  });

  it("uses the supplied full names for the anchor profiles", () => {
    expect(team.members.some((member) => member.name === "Kshitiz Kumar Chandel")).toBe(true);
    expect(team.members.some((member) => member.name === "Priya Mahapatra")).toBe(true);
    expect(team.members.some((member) => member.name === "Kshitiz Kumar")).toBe(false);
    expect(team.members.some((member) => member.name === "Priya Mohapatra")).toBe(false);
  });
  it("hides members who are switched off or whose group was removed", () => {
    const edited = {
      ...team,
      groups: team.groups.filter((g) => g.name !== "Anchors"),
      members: team.members.map((m, i) => (i === 0 ? { ...m, visible: false } : m)),
    };
    // 20 minus 1 hidden founder minus 2 anchors.
    expect(visibleMembers(edited)).toHaveLength(17);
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

  it("uses the existing portraits for the two anchors with legacy photo filenames", () => {
    expect(memberPhoto({ ...member, name: "Kshitiz Kumar Chandel", group: "Anchors" }))
      .toBe("/profile-picture/kshitiz-kumar.jpg");
    expect(memberPhoto({ ...member, name: "Priya Mahapatra", group: "Anchors" }))
      .toBe("/profile-picture/priya-mohapatra.jpg");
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

  it("adds Naresh Mahapatra with his supplied portrait, LinkedIn, and description", () => {
    const naresh = team.members.find((m) => m.name === "Naresh Mahapatra");
    expect(naresh).toMatchObject({
      group: "Tech",
      role: "Backend Developer",
      photo: "/profile-picture/naresh-mahapatra.jpeg",
      link: "https://www.linkedin.com/in/naresh008/",
    });
    expect(memberPhoto(naresh!)).toBe("/profile-picture/naresh-mahapatra.jpeg");
    expect(naresh?.bio).toContain("Completed an AWS internship.");
    expect(naresh?.bio).toContain("FastAPI, Python, Node.js, Express, PostgreSQL, Redis, Docker, React.js, and AWS services.");
  });

  it("adds Amit Mohanty to the Editor team with his supplied skills, portrait, and LinkedIn", () => {
    const editors = team.members.filter((m) => m.group === "Editor");
    expect(editors.map((m) => m.name)).toEqual(["Priyanshu Rath", "Amit Mohanty"]);
    expect(editors[1]).toMatchObject({
      role: "Video Editing, Graphics Designing, Full Stack Developer, Videography",
      photo: "/profile-picture/amit-mohanty.jpeg",
      link: "https://www.linkedin.com/in/amit-mohanty-70039443b",
    });
    expect(memberPhoto(editors[1])).toBe("/profile-picture/amit-mohanty.jpeg");
  });
});

describe("Tech team order", () => {
  it("lists developers before QA testers in the requested order", () => {
    const techNames = team.members
      .filter((m) => m.group === "Tech")
      .map((m) => m.name);

    expect(techNames.slice(0, 5)).toEqual([
      "Pratikhya Sahoo",
      "Subham Choudhury",
      "Nikita Maharana",
      "Naresh Mahapatra",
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

  it("uses the existing portraits for Subham and Divyakant", () => {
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
    expect(divyakant?.bio).toBe([
      "Frontend & SEO Management",
      "Frontend Management: Contributes to frontend management and ongoing website improvements.",
      "SEO Optimization: Works on website SEO to improve its visibility in search.",
      "Website Quality Assurance: Supports quality checks across the website.",
      "Testing: Tests site functionality and helps identify issues.",
      "Performance Improvement: Focuses on improving site performance.",
      "User Experience: Works to ensure visitors have a smooth experience.",
    ].join("\n"));
    expect(divyakant?.link).toBe("https://www.linkedin.com/in/dibyakant-pradhan-27b625457");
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
  it("uses the supplied designations without changing the existing photos", () => {
    const subhaprakash = team.members.find((member) => member.name === "Subhaprakash Das");
    const shantanu = team.members.find((member) => member.name === "Shantanu Das");
    expect(subhaprakash?.role).toBe("Videographer & Cinematographer");
    expect(shantanu?.role).toBe("Visual Creator | Videographer & Photographer");
    expect(memberPhoto(subhaprakash!)).toBe("/profile-picture/subhaprakash-das.jpeg");
    expect(memberPhoto(shantanu!)).toBe("/profile-picture/shantanu-das.jpeg");
  });

  it("lists Subhaprakash Das once with the initials SD", () => {
    const m = team.members.find((x) => x.name === "Subhaprakash Das");
    expect(m?.group).toBe("Media");
    expect(team.members.filter((x) => x.name === "Subhaprakash Das")).toHaveLength(1);
    expect(initials("Subhaprakash Das")).toBe("SD");
    expect(team.members.some((x) => /^Subha Prakash$|^Shubham Prakash$/.test(x.name))).toBe(false);
  });
});
