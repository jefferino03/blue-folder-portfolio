import uniqloLogo from "@/assets/uniqlo-logo.png.asset.json";
import uniqloOutfit01 from "@/assets/uniqlo-outfit-01.jpg.asset.json";
import uniqloOutfit02 from "@/assets/uniqlo-outfit-02.jpg.asset.json";
import uniqloOutfit03 from "@/assets/uniqlo-outfit-03.jpg.asset.json";
import uniqloOutfit04 from "@/assets/uniqlo-outfit-04.jpg.asset.json";
import uniqloStyling01 from "@/assets/uniqlo-styling-01.mp4.asset.json";
import uniqloStyling02 from "@/assets/uniqlo-styling-02.mp4.asset.json";
import uniqloStyling03 from "@/assets/uniqlo-styling-03.mp4.asset.json";
import zineMakingVideo from "@/assets/zine-making-video.mp4.asset.json";
import zineFrontCover from "@/assets/zine-front-cover.jpg.asset.json";
import zineBackCover from "@/assets/zine-back-cover.jpg.asset.json";
import zineIntroduction from "@/assets/zine-introduction.jpg.asset.json";
import zineMotorbikeSpread from "@/assets/zine-motorbike-spread.jpg.asset.json";
import zineArchitectureSpread from "@/assets/zine-architecture-spread.jpg.asset.json";
import zinePizzaSpread from "@/assets/zine-pizza-spread.jpg.asset.json";
import photographyAirportGate from "@/assets/photography-airport-gate.jpg.asset.json";
import photographyCafeCounter from "@/assets/photography-cafe-counter.jpg.asset.json";
import photographyCafeCourtyard from "@/assets/photography-cafe-courtyard.jpg.asset.json";
import photographyDarumaFlowers from "@/assets/photography-daruma-flowers.jpg.asset.json";
import photographyDarumaShelf from "@/assets/photography-daruma-shelf.jpg.asset.json";
import photographyGraduationCaps from "@/assets/photography-graduation-caps.jpg.asset.json";
import photographyPedestrianDiptych from "@/assets/photography-pedestrian-diptych.jpg.asset.json";
import photographyStairwellLight from "@/assets/photography-stairwell-light.jpg.asset.json";
import photographyStorefrontPansies from "@/assets/photography-storefront-pansies.jpg.asset.json";
import photographyClerestoryWindows from "@/assets/photography-clerestory-windows.jpg.asset.json";
import photographyElevatedTrain from "@/assets/photography-elevated-train.jpg.asset.json";
import photographyGraduationTriptych from "@/assets/photography-graduation-triptych.jpg.asset.json";
import photographyStationRoofTruss from "@/assets/photography-station-roof-truss.jpg.asset.json";
import tiktokLogo from "@/assets/tiktok-logo.png.asset.json";
import tiktokVideo01 from "@/assets/tiktok-video-01.mp4.asset.json";
import tiktokVideo02 from "@/assets/tiktok-video-02.mp4.asset.json";
import tiktokVideo03 from "@/assets/tiktok-video-03.mp4.asset.json";
import tiktokVideo04 from "@/assets/tiktok-video-04.mp4.asset.json";
import tiktokVideo05 from "@/assets/tiktok-video-05.mp4.asset.json";
import tiktokVideo06 from "@/assets/tiktok-video-06.mp4.asset.json";
import tiktokPoster01 from "@/assets/tiktok-video-01.jpg.asset.json";
import tiktokPoster02 from "@/assets/tiktok-video-02.jpg.asset.json";
import tiktokPoster03 from "@/assets/tiktok-video-03.jpg.asset.json";
import tiktokPoster04 from "@/assets/tiktok-video-04.jpg.asset.json";
import tiktokPoster05 from "@/assets/tiktok-video-05.jpg.asset.json";
import tiktokPoster06 from "@/assets/tiktok-video-06.jpg.asset.json";
import schoolFscDocumentary from "@/assets/school-fsc-documentary-web.mp4.asset.json";
import schoolFscDocumentaryCover from "@/assets/school-fsc-documentary-cover.jpg.asset.json";
import schoolDareToDream from "@/assets/school-dare-to-dream-web.mp4.asset.json";
import schoolDareToDreamCover from "@/assets/school-dare-to-dream-cover.jpg.asset.json";

export type ProjectCoverTheme = "film" | "shortform" | "zine" | "design" | "photography" | "fashion";

export type ProjectPerformanceMetric = {
  label: string;
  value: string;
};

export type ProjectMedia = {
  id: string;
  kind: "image" | "video";
  label: string;
  orientation: "landscape" | "portrait" | "square";
  src?: string;
  poster?: string;
  caption?: string;
  performanceMetrics?: ProjectPerformanceMetric[];
};

export type ProjectRecord = {
  id: string;
  title: string;
  category: string;
  year?: string;
  coverImage?: string;
  /** Brand mark shown in place of the drawn cover mark. */
  coverLogo?: string;
  coverTheme: ProjectCoverTheme;
  mediaType: "Landscape video" | "Vertical video" | "Image gallery" | "Mixed media collection";
  videoColumns?: 3;
  /** Show a lone vertical video as large as the media panel allows. */
  featuredVideo?: boolean;
  immersiveGallery?: boolean;
  /** Show only a centred "Coming Soon." message in the viewer. */
  comingSoon?: boolean;
  subtitle?: string;
  /** Clickable social handle shown beneath the project title. */
  profile?: { handle: string; href: string };
  description: string;
  creativeProcess: string;
  role: string;
  contributions?: string[];
  skills?: string[];
  statistics?: ProjectPerformanceMetric[];
  collectionIntroduction?: string;
  temporary: boolean;
  temporaryNote?: string;
  /** Replaces the default heading above the closing `role` paragraph. */
  closingHeading?: string;
  media: ProjectMedia[];
  /** Separate entries shown one after another, each with its own text and media. */
  collection?: ProjectCollectionEntry[];
};

export type ProjectLink = { label: string; href: string };

export type ProjectCollectionEntry = {
  id: string;
  title: string;
  course?: string;
  year?: string;
  description: string;
  contributions: string[];
  media: ProjectMedia[];
  links?: ProjectLink[];
};

/** School Projects entries — add, remove or rename entries here. All are placeholders until real content arrives. */
const schoolProjectEntries: ProjectCollectionEntry[] = [
  {
    id: "school-documentary",
    title: "FSC Certification — Educational Documentary",
    description: "As part of a Malay Studies module at the National University of Singapore, I had the opportunity to produce a five-minute educational documentary exploring the purpose and limitations of Forest Stewardship Council (FSC) certification.",
    contributions: ["Creative Direction", "Storyboarding", "Research", "Video Editing"],
    media: [
      { id: "school-documentary-video", kind: "video", label: "FSC Documentary", orientation: "landscape", src: schoolFscDocumentary.url, poster: schoolFscDocumentaryCover.url },
    ],
  },
  {
    id: "school-digital-storytelling",
    title: "Dare to Dream — Short Documentary",
    description: "As part of a Digital Storytelling module at the National University of Singapore, my team and I produced a short documentary featuring Lucas Wang (WHYLUCAS), a Singaporean singer-songwriter who took a leave of absence from university to pursue his passion for music and participate in CHUANG Asia 2.\n\nThrough this documentary, we explored his journey, the challenges he faced, and his determination to pursue his dreams.",
    contributions: [],
    media: [
      { id: "school-storytelling-video", kind: "video", label: "Dare to Dream — WHYLUCAS on chasing music beyond Singapore", orientation: "landscape", src: schoolDareToDream.url, poster: schoolDareToDreamCover.url },
    ],
  },
];

export const projects: ProjectRecord[] = [
  {
    id: "short-film",
    title: "Short Film",
    category: "Filmmaking",
    coverTheme: "film",
    mediaType: "Landscape video",
    comingSoon: true,
    description: "Temporary project description — replace with a short synopsis and the context behind the film.",
    creativeProcess: "Creative process placeholder — add notes about the concept, storyboard, production and edit later.",
    role: "Personal contribution placeholder — describe your role in the project here.",
    temporary: true,
    media: [
      { id: "short-film-video", kind: "video", label: "Short Film — 16:9 Video Coming Soon", orientation: "landscape" },
    ],
  },
  {
    id: "tiktok-video",
    title: "TikTok",
    category: "Short-form Video",
    coverTheme: "shortform",
    coverLogo: tiktokLogo.url,
    mediaType: "Vertical video",
    videoColumns: 3,
    profile: { handle: "@jefferin0", href: "https://www.tiktok.com/@jefferin0" },
    description: "In my free time, I enjoy creating short-form videos for TikTok and Instagram Reels, capturing interesting moments, experiences, and everyday discoveries through my own creative lens.\n\nBeyond being an outlet for creativity, these videos allow me to experiment with visual storytelling, filming, and editing, while serving as a digital diary of memories I can look back on in the future.\n\nTo date, my TikTok account has grown to over 2,700 followers and accumulated more than 280,000 likes.",
    creativeProcess: "From conceptualising ideas and planning shots to filming and editing, I enjoy being involved in every stage of the creative process, experimenting with different styles and storytelling techniques to bring my ideas to life.",
    role: "Content Creator",
    skills: [
      "Videography",
      "Video Editing",
      "Visual Storytelling",
      "Content Ideation",
      "Short-form Content Creation",
    ],
    statistics: [
      { value: "2.7K+", label: "TikTok Followers" },
      { value: "280K+", label: "Total TikTok Likes" },
    ],
    temporary: false,
    media: [
      { id: "tiktok-video-01", kind: "video", label: "TikTok Video 01", orientation: "portrait", src: tiktokVideo01.url, poster: tiktokPoster01.url },
      { id: "tiktok-video-02", kind: "video", label: "TikTok Video 02", orientation: "portrait", src: tiktokVideo02.url, poster: tiktokPoster02.url },
      { id: "tiktok-video-03", kind: "video", label: "TikTok Video 03", orientation: "portrait", src: tiktokVideo03.url, poster: tiktokPoster03.url },
      { id: "tiktok-video-04", kind: "video", label: "TikTok Video 04", orientation: "portrait", src: tiktokVideo04.url, poster: tiktokPoster04.url },
      { id: "tiktok-video-05", kind: "video", label: "TikTok Video 05", orientation: "portrait", src: tiktokVideo05.url, poster: tiktokPoster05.url },
      { id: "tiktok-video-06", kind: "video", label: "TikTok Video 06", orientation: "portrait", src: tiktokVideo06.url, poster: tiktokPoster06.url },
    ],
  },
  {
    id: "zines",
    title: "Zines",
    category: "Arts & Crafts",
    coverTheme: "zine",
    featuredVideo: true,
    mediaType: "Vertical video",
    description: "Beyond digital photographs and videos, I've always wanted a more tangible way to preserve memories from my travels. And what better way to do that than through a physical zine?\n\nThere's something special about flipping through the pages of a book, feeling the texture of the paper, and revisiting moments captured along the way. It's an experience that a photograph on a screen simply can't replicate.",
    creativeProcess: "Bringing the zine to life was no easy feat. From carefully curating photographs and experimenting with page layouts and cover designs, to comparing paper materials and sourcing a manufacturer, every stage involved plenty of trial and error.\n\nBut seeing the final product come together made the entire process worthwhile.",
    role: "Here's to more travels, more memories, and hopefully many more zines to come!",
    closingHeading: "Looking ahead",
    temporary: false,
    media: [
      { id: "zine-making-video", kind: "video", label: "Zine announcement — holding a printed zine and showing the Paperbacks and Manuals app screens", orientation: "portrait", src: zineMakingVideo.url },
      { id: "zine-front-cover", kind: "image", label: "Front cover of the Ho Chi Minh, Vietnam photography zine", orientation: "portrait", src: zineFrontCover.url },
      { id: "zine-back-cover", kind: "image", label: "Back cover of the Ho Chi Minh, Vietnam photography zine", orientation: "portrait", src: zineBackCover.url },
      { id: "zine-introduction", kind: "image", label: "Zine introduction describing Vietnam seen through the photographer's lens", orientation: "landscape", src: zineIntroduction.url },
      { id: "zine-motorbike-spread", kind: "image", label: "Open zine spread with motion-blurred photographs of motorbikes in Vietnam", orientation: "landscape", src: zineMotorbikeSpread.url },
      { id: "zine-architecture-spread", kind: "image", label: "Open zine spread featuring photographs of Ho Chi Minh City apartment buildings", orientation: "landscape", src: zineArchitectureSpread.url },
      { id: "zine-pizza-spread", kind: "image", label: "Open zine spread showing pizza preparation and finished pizzas", orientation: "portrait", src: zinePizzaSpread.url },
    ],
  },
  {
    id: "school-projects",
    title: "School Projects",
    category: "Academic & Creative Work",
    coverTheme: "design",
    mediaType: "Mixed media collection",
    description: "Temporary collection introduction — replace with an overview of your university assignments and creative academic work.",
    collectionIntroduction: "A collection of stories told through research, film, and creative exploration.",
    creativeProcess: "Creative process placeholder — add notes on how these projects were researched, planned and produced.",
    role: "Personal contribution placeholder — each entry lists its own contributions.",
    temporary: true,
    temporaryNote: "Temporary collection. The two entries, their media and written content are placeholders to be replaced later.",
    collection: schoolProjectEntries,
    media: schoolProjectEntries.flatMap((entry) => entry.media),
  },
  {
    id: "photography",
    title: "Photography",
    category: "Photography",
    coverTheme: "photography",
    mediaType: "Image gallery",
    immersiveGallery: true,
    description: "Photographs collected over time, presented as an image-only gallery.",
    creativeProcess: "Selected and sequenced without captions or written commentary.",
    role: "Photographer",
    temporary: false,
    media: [
      { id: "photography-graduation-caps", kind: "image", label: "Four graduates in gowns throwing their caps into a cloudy sky", orientation: "portrait", src: photographyGraduationCaps.url },
      { id: "photography-station-roof-truss", kind: "image", label: "Dark station roof truss with triangular skylights above a sign pointing to Pasir Ris, Changi Airport and the Transit Link", orientation: "portrait", src: photographyStationRoofTruss.url },
      { id: "photography-stairwell-light", kind: "image", label: "A stairwell with a wooden handrail and a shaft of light across the tiled floor", orientation: "landscape", src: photographyStairwellLight.url },
      { id: "photography-elevated-train", kind: "image", label: "Elevated train track seen from below, a train behind a metal mesh screen against a blue sky", orientation: "portrait", src: photographyElevatedTrain.url },
      { id: "photography-airport-gate", kind: "image", label: "Silhouetted travellers at airport gate 48 beneath a curved wall of windows", orientation: "portrait", src: photographyAirportGate.url },
      { id: "photography-daruma-shelf", kind: "image", label: "Shelves stacked with red daruma dolls painted with the character for victory", orientation: "portrait", src: photographyDarumaShelf.url },
      { id: "photography-daruma-flowers", kind: "image", label: "Two red daruma dolls nestled among small white flowers", orientation: "landscape", src: photographyDarumaFlowers.url },
      { id: "photography-cafe-courtyard", kind: "image", label: "Woman in a white cardigan seated at a round table in a sunlit courtyard", orientation: "portrait", src: photographyCafeCourtyard.url },
      { id: "photography-cafe-counter", kind: "image", label: "Café counter with hanging sweatshirts, potted plants, a pink cap and a framed print of a person holding a cat", orientation: "landscape", src: photographyCafeCounter.url },
      { id: "photography-pedestrian-diptych", kind: "image", label: "Black-and-white diptych of blurred pedestrians crossing a paved square", orientation: "portrait", src: photographyPedestrianDiptych.url },
      { id: "photography-graduation-triptych", kind: "image", label: "Three-frame vertical sequence of graduates in gowns walking, blurred by motion", orientation: "portrait", src: photographyGraduationTriptych.url },
      { id: "photography-storefront-pansies", kind: "image", label: "Diptych of a Lawson convenience store and a bed of purple pansies", orientation: "portrait", src: photographyStorefrontPansies.url },
      { id: "photography-clerestory-windows", kind: "image", label: "Row of clerestory windows showing a cloudy sky above a pale wall with cast shadows", orientation: "landscape", src: photographyClerestoryWindows.url },
    ],
  },
  {
    id: "uniqlo-style-creator",
    title: "UNIQLO Style Creator",
    category: "Fashion & Content Creation",
    coverTheme: "fashion",
    coverLogo: uniqloLogo.url,
    mediaType: "Vertical video",
    subtitle: "Fashion · Styling · Short-form Content",
    description: "As someone with a strong interest in fashion and personal styling, being a UNIQLO Style Creator gave me the opportunity to combine my love for fashion with content creation.\n\nThrough short-form videos, I explored different outfit combinations and styling ideas, using visual storytelling to showcase how everyday clothing can be styled in different ways.",
    creativeProcess: "Exploring outfit combinations and styling ideas through short-form visual storytelling.",
    role: "UNIQLO Style Creator",
    contributions: [
      "Outfit styling",
      "Fashion content creation",
      "Short-form video production",
      "Personal style storytelling",
    ],
    temporary: true,
    temporaryNote: "Temporary cover artwork. The three styling videos and four outfit photographs are included in the media gallery.",
    media: [
      { id: "uniqlo-styling-01", kind: "video", label: "UNIQLO Styling Video 01", orientation: "portrait", src: uniqloStyling01.url },
      { id: "uniqlo-styling-02", kind: "video", label: "UNIQLO Styling Video 02", orientation: "portrait", src: uniqloStyling02.url },
      { id: "uniqlo-styling-03", kind: "video", label: "UNIQLO Styling Video 03", orientation: "portrait", src: uniqloStyling03.url },
      { id: "uniqlo-outfit-01", kind: "image", label: "UNIQLO Outfit Photograph 01", orientation: "portrait", src: uniqloOutfit01.url },
      { id: "uniqlo-outfit-02", kind: "image", label: "UNIQLO Outfit Photograph 02", orientation: "portrait", src: uniqloOutfit02.url },
      { id: "uniqlo-outfit-03", kind: "image", label: "UNIQLO Outfit Photograph 03", orientation: "portrait", src: uniqloOutfit03.url },
      { id: "uniqlo-outfit-04", kind: "image", label: "UNIQLO Outfit Photograph 04", orientation: "portrait", src: uniqloOutfit04.url },
    ],
  },
];
