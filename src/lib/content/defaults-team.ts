import type { Content } from "@/lib/content/schema";
import {
  ABHIJIT_FOUNDER_NOTE,
  ABHISHEK_CFO_NOTE,
  PRATIKHYA_BACKEND_BIO,
} from "@/lib/team";

// From "SYS-Arena_Team_Plan.xlsx". Spellings confirmed: "Sahoo" and "Kshitiz Kumar Chandel".
const m = (name: string, role: string, group: string) => ({ name, role, group, photo: "", link: "", bio: "", visible: true });

export const team: Content["team"] = {
  label: "Our Team",
  title: "Meet the people behind *SYS-Arena*",
  intro: "{count} developers, creators, editors and anchors who plan, build, film and host every SYS-Arena event.",
  groups: [
    { name: "Founders", blurb: "Build the platform and lead the organisation", featured: true, pendingSlots: 0 },
    { name: "Tech", blurb: "Test, fix and build new features", featured: false, pendingSlots: 0 },
    // Profiles are pending until the supplied photographs, names and designations are added;
    // placeholder cards render automatically for missing photos (never fabricated details).
    // Instagram profiles are stored in `link`; the AmbassadorCard renders them as Instagram links.
    { name: "Brand Ambassadors", blurb: "Representing SYS-Arena across campuses and communities", featured: false, pendingSlots: 0 },
    { name: "Media", blurb: "Photos, videos, reels and promotion", featured: false, pendingSlots: 0 },
    { name: "Editor", blurb: "Logos, posters and video edits", featured: false, pendingSlots: 0 },
    { name: "Anchors", blurb: "On stage, on stream and on voice-over", featured: false, pendingSlots: 0 },
  ],
  members: [
    {
      ...m("Abhijit Dehury", "Founder & CEO", "Founders"),
      bio: ABHIJIT_FOUNDER_NOTE,
    },
    {
      ...m("Abhijit Sahoo", "Co-founder & COO", "Founders"),
      bio: [
        "Hi, I'm Abhijit Sahoo, Co-founder & COO of SYS-Arena",
        "My job is to keep the arena running. I help build the platform with the founding team, plan how we work every day, and lead our Media and Editor teams, so every reel, poster and event looks as sharp as the games we host.",
        "I'm here because I believe every gamer in India deserves a fair stage. Let's build it together.",
      ].join("\n\n"),
    },
    { ...m("Abhishek Das", "Co-founder & CFO", "Founders"), bio: ABHISHEK_CFO_NOTE },
    {
      ...m("Shreya Samantha", "HR (Human Resources)", "Founders"),
      photo: "/profile-picture/shreya-samanta.jpeg",
      bio: "Driving team coordination and people management as HR, contributing to research and sponsorship initiatives at Arena Venture, and collaborating with the Tech Team to bring ideas to life through technology.",
    },
    { ...m("Pratikhya Sahoo", "Backend Developer", "Tech"), bio: PRATIKHYA_BACKEND_BIO },
    {
      ...m("Subham Choudhury", "UI/UX Developer & Database Manager", "Tech"),
      photo: "/profile-picture/shubham-choudhury.jpeg",
      bio: "UI/UX Developer & Database Manager\nUI/UX Design: Designed intuitive, modern, and responsive user interfaces.\nFrontend Development: Developed and optimized reusable frontend components.\nDatabase Management: Managed Supabase databases and ensured data integrity.\nDatabase Security: Implemented secure access controls and database policies.\nWorkflow Optimization: Enhanced event management, tournament, and registration workflows.\nQuality Assurance: Performed testing, debugging, and performance improvements.",
    },
    {
      ...m("Nikita Maharana", "Frontend & Backend Manager", "Tech"),
      photo: "/nikita-maharana.jpeg",
      bio: [
        "Frontend & Backend Manager",
        "Frontend Development: Developed responsive, modern, and interactive user interfaces.",
        "UI/UX Implementation: Translated design concepts into functional and user-friendly web experiences.",
        "Backend Development: Worked on server-side functionality, API integration, and application logic.",
        "Database Management: Worked with database integration and data handling for application functionality.",
        "System Integration: Coordinated frontend and backend integration to ensure seamless application performance.",
        "Performance Optimization: Improved website responsiveness, functionality, and overall user experience.",
      ].join("\n"),
    },
    {
      ...m("Naresh Mahapatra", "Backend Developer", "Tech"),
      photo: "/profile-picture/naresh-mahapatra.jpeg",
      link: "https://www.linkedin.com/in/naresh008/",
      bio: [
        "Backend-focused Computer Science student",
        "Hands-on experience building full-stack and security-focused applications using FastAPI, Python, Node.js, Express, PostgreSQL, Redis, Docker, React.js, and AWS services.",
        "Completed an AWS internship.",
        "Skilled in REST API development, database design, cloud deployment, frontend-backend integration, and modern software engineering practices.",
        "Strong foundation in Data Structures & Algorithms and passionate about building scalable backend systems and solving real-world problems through technology.",
      ].join("\n"),
    },
    {
      ...m("Divyakant Pradhan", "Frontend & SEO Management", "Tech"),
      photo: "/profile-picture/divyakant-pradhan.jpeg",
      link: "https://www.linkedin.com/in/dibyakant-pradhan-27b625457",
      bio: [
        "Frontend & SEO Management",
        "Frontend Management: Contributes to frontend management and ongoing website improvements.",
        "SEO Optimization: Works on website SEO to improve its visibility in search.",
        "Website Quality Assurance: Supports quality checks across the website.",
        "Testing: Tests site functionality and helps identify issues.",
        "Performance Improvement: Focuses on improving site performance.",
        "User Experience: Works to ensure visitors have a smooth experience.",
      ].join("\n"),
    },
    // Brand Ambassadors — Instagram links stored in `link`. Supplied photographs live in
    // public/profile-picture/. Designations remain pending confirmation (role and bio stay empty).
    { ...m("Alisha Sahoo", "", "Brand Ambassadors"), photo: "/profile-picture/alisha-sahoo.jpg", link: "https://www.instagram.com/alissshhhaa.aa/" },
    { ...m("Disha Palai", "", "Brand Ambassadors"), photo: "/profile-picture/disha-palai.jpg", link: "https://www.instagram.com/donnaa.______?dmpr=emU5c253ZHg1cHBv" },
    { ...m("Sneha Pal", "", "Brand Ambassadors"), photo: "/profile-picture/sneha-pal.jpg", link: "https://www.instagram.com/_.sugar_plumm/" },
    m("Shreya Prakash", "Content Creator & Social Media", "Media"),
    {
      ...m("Shantanu Das", "Visual Creator | Videographer & Photographer", "Media"),
      bio: "Capturing moments, emotions and stories through creative visuals.",
      link: "https://www.instagram.com/capturedbySantanu/",
    },
    {
      ...m("P. Sonali Patra", "Photographer | Visual Storyteller", "Media"),
      bio: "Capturing moments that people can feel through every frame.",
      link: "https://www.instagram.com/phiotographor/",
    },
    m("Subhaprakash Das", "Videographer & Cinematographer", "Media"),
    {
      ...m("Priyanshu Rath", "Photo Editor | Creative Visual Artist", "Editor"),
      bio: "Turning raw moments into eye-catching visuals through creative photo and video editing.",
      link: "https://www.instagram.com/legend__2x_134/",
    },
    {
      ...m("Amit Mohanty", "Video Editing, Graphics Designing, Full Stack Developer, Videography", "Editor"),
      photo: "/profile-picture/amit-mohanty.jpeg",
      link: "https://www.linkedin.com/in/amit-mohanty-70039443b",
    },
    {
      ...m("Kshitiz Kumar Chandel", "Anchor | Event Host", "Anchors"),
      photo: "/profile-picture/kshitiz-kumar.jpg",
      bio: "Hosting events, engaging audiences and making every stage memorable.",
      link: "https://www.instagram.com/i.kshitiz__/",
    },
    {
      ...m("Priya Mahapatra", "Professional Anchor | Public Speaker", "Anchors"),
      photo: "/profile-picture/priya-mohapatra.jpg",
      bio: "Creating memorable moments through event hosting and confident stage presentation.",
      link: "https://www.instagram.com/priya_mahapatra_18/",
    },
  ],
};
