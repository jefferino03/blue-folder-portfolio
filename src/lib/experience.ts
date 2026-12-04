import mmp2026Video from "@/assets/mmp-2026-final-video.mp4.asset.json";
import mmp2026Thumbnail from "@/assets/mmp-2026-video-thumbnail.png.asset.json";
import mmpPresentationPhoto from "@/assets/mmp-case-challenge-presentation.jpeg.asset.json";
import mmpWinningTeamPhoto from "@/assets/mmp-winning-team.jpeg.asset.json";
import artdecorCampaignVideo from "@/assets/artdecor-tiktok-campaign-video.mp4.asset.json";
import artdecorInteriorPhoto from "@/assets/artdecor-interior-design-photograph.jpg.asset.json";
import hogarthMaybellineVideo from "@/assets/hogarth-maybelline-campaign-video.mp4.asset.json";
import hogarthGarnierVideo from "@/assets/hogarth-garnier-campaign-video.mp4.asset.json";
import hogarthSingtelVideo from "@/assets/hogarth-singtel-campaign-video.mp4.asset.json";
import hogarthGroupPhoto from "@/assets/hogarth-group-photograph.jpg.asset.json";
import motulLinkedinPost from "@/assets/motul-aima-linkedin-post.png.asset.json";
import motulCoachingPost from "@/assets/motul-aima-coaching-mentoring-linkedin-post.png.asset.json";
import artdecorTeamPhoto from "@/assets/artdecor-team-photograph.jpg.asset.json";

export type ArchiveMedia = {
  label: string;
  kind: "image" | "video" | "document";
  caption?: string;
  src?: string;
  poster?: string;
  embedUrl?: string;
  orientation?: "landscape" | "portrait";
  href?: string;
  hrefLabel?: string;
  featured?: boolean;
  aspect?: string;
  fullWidth?: boolean;
};
export type ExperienceSection = {
  title: string;
  category?: string;
  paragraphs?: string[];
  bullets?: string[];
  media?: ArchiveMedia[];
};
export type ExperienceRecord = {
  id: string;
  company: string;
  tab: string;
  role: string;
  period: string;
  color: string;
  overview: string;
  introMedia?: ArchiveMedia[];
  upcoming?: boolean;
  sections: ExperienceSection[];
  achievements?: { value: number; suffix: string; label: string; months: number }[];
};

export const experiences: ExperienceRecord[] = [
  {
    id: "mbs", company: "Marina Bay Sands", tab: "Marina Bay Sands",
    role: "Property Marketing Intern", period: "Upcoming", color: "bg-experience-blue", upcoming: true,
    overview: "My next chapter takes me to Marina Bay Sands, where I will be joining the Property Marketing team. I'm looking forward to gaining exposure to hospitality marketing, campaign planning, and the strategic processes behind integrated marketing initiatives.",
    sections: [],
  },
  {
    id: "motul", company: "Motul Asia Pacific", tab: "Motul", role: "Regional Employer Branding",
    period: "May–August 2026", color: "bg-experience-sage",
    overview: "During my internship with Motul Asia Pacific, I supported regional employer branding and internal communications initiatives across multiple markets. My work involved multimedia production, employee storytelling, campaign planning, and collaboration with regional HR teams.",
    sections: [
      {
        title: "Motul Most Promising Programme 2026", category: "Event Recap & Video Production",
        media: [{ kind: "video", label: "MMP 2026 Final Video", src: mmp2026Video.url, poster: mmp2026Thumbnail.url, caption: "Motul Most Promising Programme 2026 recap." }],
        paragraphs: ["The Motul Most Promising Programme (MMP) 2026 brought participants together for a case challenge focused on developing innovative ideas and fostering collaboration.", "I was responsible for producing and filming a recap video documenting the programme, capturing key moments throughout the challenge and highlighting the experiences and insights gained by its participants.", "The video aimed to bring the programme's journey to life through visual storytelling, showcasing the activities, personal growth, and learning experiences of the contestants."],
        bullets: ["Video production", "Filming", "Event storytelling"],
      },
      {
        title: "MMP Case Challenge — Winning Team",
        paragraphs: ["As part of the winning team in the Motul Most Promising Programme case challenge, I contributed to developing and presenting an innovative customer experience centre concept to regional leadership."],
        media: [
          { kind: "image", label: "MMP case challenge presentation", src: mmpPresentationPhoto.url, caption: "Presenting the customer experience centre concept." },
          { kind: "image", label: "MMP winning team photograph", src: mmpWinningTeamPhoto.url, caption: "The winning case challenge team." },
        ],
      },
      { title: "Behind the Wheel", paragraphs: ["End-to-end video production, from concept development and filming to post-production."], media: [{ kind: "video", label: "Behind the Wheel — Video Coming Soon" }] },
      { title: "Regional Employer Branding", paragraphs: ["Regional communications and collaboration with HR teams."], media: [
        { kind: "image", orientation: "portrait", featured: true, aspect: "aspect-[493/629]", label: "Motul AIMA LinkedIn post on the TalentTrust NextGen Leadership Programme", src: motulLinkedinPost.url, href: "https://www.linkedin.com/company/motul-aima/posts/", hrefLabel: "View the original post on LinkedIn", caption: "Motul AIMA's LinkedIn post on supporting the TalentTrust NextGen Leadership Programme, a six-month structured initiative for first-time managers in the social sector." },
        { kind: "image", orientation: "portrait", featured: true, aspect: "aspect-[495/683]", label: "Motul AIMA LinkedIn post on the Coaching and Mentoring programme", src: motulCoachingPost.url, href: "https://www.linkedin.com/company/motul-aima/posts/", hrefLabel: "View the original post on LinkedIn", caption: "Motul AIMA's LinkedIn post on the Coaching and Mentoring programme, a two-day initiative equipping managers with practical skills for active listening and meaningful conversations." },
      ] },
    ],
  },
  {
    id: "hogarth", company: "Hogarth / L'Oréal", tab: "Hogarth / L'Oréal", role: "Content Creator / Producer",
    period: "May–August 2025", color: "bg-experience-rose",
    overview: "During my time with Hogarth and L'Oréal's LeStudio, I worked on digital-first content production, contributing to creative projects from conceptualisation and storyboarding through filming, editing, and final delivery.",
    introMedia: [{ kind: "image", label: "Hogarth / L'Oréal group photograph", src: hogarthGroupPhoto.url, aspect: "aspect-[1565/1043]" }],
    sections: [
      { title: "Selected Contributions", bullets: ["Produced visual content for social media and campaign use.", "Worked with brands including L'Oréal Paris, Maybelline, Garnier, and 3CE.", "Supported creative workflows through ideation, storyboarding, filming, and post-production.", "Applied AI tools to support selected creative production processes."] },
      { title: "Selected Work", media: [
        { kind: "video", orientation: "portrait", label: "Maybelline campaign video", src: hogarthMaybellineVideo.url, caption: "Baby Matte cushion styling clip produced for Maybelline New York." },
        { kind: "video", orientation: "portrait", label: "Garnier campaign video", src: hogarthGarnierVideo.url, caption: "Vitamin C Dry Touch Cream product clip produced for Garnier." },
        { kind: "video", orientation: "portrait", label: "Singtel campaign video", src: hogarthSingtelVideo.url, caption: "Singtel 5G+ customer challenge clip." },
      ] },
    ],
  },
  {
    id: "artdecor", company: "Artdecor Design Studio", tab: "Artdecor", role: "Marketing Executive",
    period: "October 2023–March 2024", color: "bg-experience-kraft",
    overview: "At Artdecor Design Studio, I worked on social media marketing, content creation, and campaign execution, helping strengthen the company's digital presence across platforms including TikTok, Instagram, and Facebook.",
    achievements: [
      { value: 400, suffix: "+", label: "TikTok followers gained within three months.", months: 3 },
      { value: 100, suffix: "+", label: "Leads generated through social media campaigns within two months.", months: 2 },
    ],
    sections: [
      { title: "Selected Contributions", bullets: ["Analysed social media trends and performance data to inform content strategies.", "Collaborated with a three-person team to develop and optimise social media content.", "Supported growth of more than 400 TikTok followers within three months.", "Contributed to social media campaigns that generated over 100 leads within two months.", "Coordinated content planning and filming with multiple subsidiaries.", "Participated in company merchandise design and production sourcing."] },
      { title: "Selected Work", media: [
        { kind: "video", orientation: "portrait", label: "TikTok campaign video", src: artdecorCampaignVideo.url, caption: "Short-form campaign content produced for Artdecor's social channels." },
        { kind: "image", orientation: "portrait", label: "Interior design campaign photograph", src: artdecorInteriorPhoto.url, caption: "Completed living-room project photographed for the studio's interior design campaign." },
        { kind: "image", label: "Content Performance Screenshots — Coming Soon" },
        { kind: "image", label: "Merchandise Design — Coming Soon" },
        { kind: "image", label: "Artdecor team photograph in the uniform I designed", src: artdecorTeamPhoto.url, aspect: "aspect-[600/245]", fullWidth: true, caption: "The company uniform I designed during my time at the studio." },
      ] },
    ],
  },
];