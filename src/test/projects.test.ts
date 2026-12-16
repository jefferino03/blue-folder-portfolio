import { describe, expect, it } from "vitest";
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
import tiktokLogo from "@/assets/tiktok-logo.png.asset.json";
import tiktokVideo01 from "@/assets/tiktok-video-01.mp4.asset.json";
import tiktokVideo02 from "@/assets/tiktok-video-02.mp4.asset.json";
import tiktokVideo03 from "@/assets/tiktok-video-03.mp4.asset.json";
import tiktokVideo04 from "@/assets/tiktok-video-04.mp4.asset.json";
import tiktokVideo05 from "@/assets/tiktok-video-05.mp4.asset.json";
import tiktokVideo06 from "@/assets/tiktok-video-06.mp4.asset.json";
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
import { projects } from "@/lib/projects";
import schoolFscDocumentary from "@/assets/school-fsc-documentary-web.mp4.asset.json";
import schoolFscDocumentaryCover from "@/assets/school-fsc-documentary-cover.jpg.asset.json";
import schoolDareToDream from "@/assets/school-dare-to-dream-web.mp4.asset.json";
import schoolDareToDreamCover from "@/assets/school-dare-to-dream-cover.jpg.asset.json";

describe("Project archive data", () => {
  it("uses the supplied UNIQLO logo as the UNIQLO Style Creator book cover mark", () => {
    const uniqlo = projects.find((project) => project.id === "uniqlo-style-creator");
    expect(uniqlo?.coverLogo).toBe(uniqloLogo.url);
  });
  it("titles the short-form project TikTok and shows the supplied TikTok logo on its cover", () => {
    const project = projects.find((item) => item.id === "tiktok-video");
    expect(project?.title).toBe("TikTok");
    expect(project?.coverLogo).toBe(tiktokLogo.url);
  });
  it("uses the supplied FSC documentary and its attached cover in School Projects", () => {
    const school = projects.find((project) => project.id === "school-projects");
    const documentary = school?.collection?.find((entry) => entry.id === "school-documentary");
    expect(documentary?.media.find((media) => media.id === "school-documentary-video")).toMatchObject({
      kind: "video",
      orientation: "landscape",
      src: schoolFscDocumentary.url,
      poster: schoolFscDocumentaryCover.url,
    });
    expect(school?.media.find((media) => media.id === "school-documentary-video")?.src).toBe(schoolFscDocumentary.url);
  });
  it("keeps only the documentary video in the Documentary Project entry", () => {
    const school = projects.find((project) => project.id === "school-projects");
    const documentary = school?.collection?.find((entry) => entry.id === "school-documentary");
    expect(documentary?.media.map((media) => media.id)).toEqual(["school-documentary-video"]);
    expect(school?.media.some((media) => media.label.includes("Production photograph"))).toBe(false);
  });
  it("plays the supplied Dare to Dream video with its attached cover in the Digital Storytelling entry", () => {
    const school = projects.find((project) => project.id === "school-projects");
    const storytelling = school?.collection?.find((entry) => entry.id === "school-digital-storytelling");
    expect(storytelling?.media.find((media) => media.id === "school-storytelling-video")).toMatchObject({
      kind: "video",
      orientation: "landscape",
      src: schoolDareToDream.url,
      poster: schoolDareToDreamCover.url,
    });
    expect(school?.media.find((media) => media.id === "school-storytelling-video")?.poster).toBe(schoolDareToDreamCover.url);
  });
  it("keeps only the Dare to Dream video in Digital Storytelling and drops the Research / Communication entry", () => {
    const school = projects.find((project) => project.id === "school-projects");
    const storytelling = school?.collection?.find((entry) => entry.id === "school-digital-storytelling");
    expect(storytelling?.media.map((media) => media.id)).toEqual(["school-storytelling-video"]);
    expect(school?.media.some((media) => media.label.includes("Creative media"))).toBe(false);
    expect(school?.collection?.map((entry) => entry.id)).toEqual(["school-documentary", "school-digital-storytelling"]);
    expect(school?.media.some((media) => media.id.startsWith("school-research"))).toBe(false);
  });
  it("uses the supplied School Projects collection subtitle", () => {
    const school = projects.find((project) => project.id === "school-projects");
    expect(school?.collectionIntroduction).toBe("A collection of stories told through research, film, and creative exploration.");
  });
  it("adds only the supplied contribution label to the FSC documentary", () => {
    const school = projects.find((project) => project.id === "school-projects");
    const documentary = school?.collection?.find((entry) => entry.id === "school-documentary");
    expect(documentary?.contributions).toEqual(["Creative Direction", "Storyboarding", "Research", "Video Editing"]);
    const storytelling = school?.collection?.find((entry) => entry.id === "school-digital-storytelling");
    expect(storytelling?.contributions).toEqual([]);
  });
  it("shows the supplied title and two-paragraph synopsis for the Dare to Dream documentary", () => {
    const storytelling = projects
      .find((project) => project.id === "school-projects")
      ?.collection?.find((entry) => entry.id === "school-digital-storytelling");
    expect(storytelling?.title).toBe("Dare to Dream — Short Documentary");
    expect(storytelling?.description.split("\n\n")).toEqual([
      "As part of a Digital Storytelling module at the National University of Singapore, my team and I produced a short documentary featuring Lucas Wang (WHYLUCAS), a Singaporean singer-songwriter who took a leave of absence from university to pursue his passion for music and participate in CHUANG Asia 2.",
      "Through this documentary, we explored his journey, the challenges he faced, and his determination to pursue his dreams.",
    ]);
    expect(storytelling?.contributions).toEqual([]);
  });
  it("uses the supplied three-paragraph TikTok introduction without temporary notices", () => {
    const project = projects.find((item) => item.id === "tiktok-video");
    expect(project?.description.split("\n\n")).toEqual([
      "In my free time, I enjoy creating short-form videos for TikTok and Instagram Reels, capturing interesting moments, experiences, and everyday discoveries through my own creative lens.",
      "Beyond being an outlet for creativity, these videos allow me to experiment with visual storytelling, filming, and editing, while serving as a digital diary of memories I can look back on in the future.",
      "To date, my TikTok account has grown to over 2,700 followers and accumulated more than 280,000 likes.",
    ]);
    expect(project?.temporary).toBe(false);
    expect(project?.temporaryNote).toBeUndefined();
  });
  it("stores the two supplied TikTok achievements as editorial statistics", () => {
    const project = projects.find((item) => item.id === "tiktok-video");
    expect(project?.statistics).toEqual([
      { value: "2.7K+", label: "TikTok Followers" },
      { value: "280K+", label: "Total TikTok Likes" },
    ]);
  });
  it("uses the supplied TikTok creative process", () => {
    const project = projects.find((item) => item.id === "tiktok-video");
    expect(project?.creativeProcess).toBe("From conceptualising ideas and planning shots to filming and editing, I enjoy being involved in every stage of the creative process, experimenting with different styles and storytelling techniques to bring my ideas to life.");
  });
  it("replaces the TikTok contribution placeholder with the five supplied creative skills", () => {
    const project = projects.find((item) => item.id === "tiktok-video");
    expect(project?.skills).toEqual([
      "Videography",
      "Video Editing",
      "Visual Storytelling",
      "Content Ideation",
      "Short-form Content Creation",
    ]);
    expect(project?.contributions).toBeUndefined();
  });
  it("links the TikTok profile handle to the supplied TikTok profile", () => {
    const project = projects.find((item) => item.id === "tiktok-video");
    expect(project?.profile).toEqual({ handle: "@jefferin0", href: "https://www.tiktok.com/@jefferin0" });
    expect(projects.filter((item) => item.profile).map((item) => item.id)).toEqual(["tiktok-video"]);
  });
  it("stores the six supplied TikTok videos in upload order with a three-column layout", () => {
    const project = projects.find((item) => item.id === "tiktok-video");
    expect(project).toBeDefined();
    if (!project) throw new Error("TikTok Video project missing");
    expect(project.videoColumns).toBe(3);
    expect(project.media).toHaveLength(6);
    expect(project.media.map((item) => item.src)).toEqual([
      tiktokVideo01.url, tiktokVideo02.url, tiktokVideo03.url,
      tiktokVideo04.url, tiktokVideo05.url, tiktokVideo06.url,
    ]);
    expect(project.media.every((item) => item.kind === "video" && item.orientation === "portrait" && item.poster?.startsWith("/__l5e/assets-v1/"))).toBe(true);
  });
  it("stores the third project as Zines with the video above the cover and inside photographs", () => {
    const project = projects[2]!;
    expect(project).toMatchObject({
      id: "zines",
      title: "Zines",
      category: "Arts & Crafts",
      mediaType: "Vertical video",
    });
    expect(projects.some((item) => item.title === "Travel Zine" || item.id === "travel-zine")).toBe(false);
    expect(project.media).toHaveLength(7);
    expect(project.media[0]).toMatchObject({
      id: "zine-making-video",
      kind: "video",
      orientation: "portrait",
      src: zineMakingVideo.url,
    });
    expect(project.media[0]?.src?.startsWith("/__l5e/assets-v1/")).toBe(true);
    const images = project.media.filter((item) => item.kind === "image");
    expect(images.map((item) => item.src)).toEqual([
      zineFrontCover.url,
      zineBackCover.url,
      zineIntroduction.url,
      zineMotorbikeSpread.url,
      zineArchitectureSpread.url,
      zinePizzaSpread.url,
    ]);
    expect(images.every((item) => item.src?.startsWith("/__l5e/assets-v1/") && !item.caption)).toBe(true);
  });

  it("uses the supplied Zines writing, a Looking Ahead closing and no temporary notice", () => {
    const project = projects.find((item) => item.id === "zines");
    expect(project?.description).toBe(
      "Beyond digital photographs and videos, I've always wanted a more tangible way to preserve memories from my travels. And what better way to do that than through a physical zine?\n\nThere's something special about flipping through the pages of a book, feeling the texture of the paper, and revisiting moments captured along the way. It's an experience that a photograph on a screen simply can't replicate.",
    );
    expect(project?.creativeProcess).toBe(
      "Bringing the zine to life was no easy feat. From carefully curating photographs and experimenting with page layouts and cover designs, to comparing paper materials and sourcing a manufacturer, every stage involved plenty of trial and error.\n\nBut seeing the final product come together made the entire process worthwhile.",
    );
    expect(project?.closingHeading).toBe("Looking ahead");
    expect(project?.role).toBe("Here's to more travels, more memories, and hopefully many more zines to come!");
    expect(project?.temporary).toBe(false);
    expect(project?.temporaryNote).toBeUndefined();
  });

  it("stores Photography as the fifth image-gallery project", () => {
    expect(projects).toHaveLength(6);
    expect(projects[4]).toMatchObject({
      id: "photography",
      title: "Photography",
      category: "Photography",
      mediaType: "Image gallery",
    });
    expect(new Set(projects.map((project) => project.id)).size).toBe(6);
  });

  it("shows Photography as an image-only gallery with the thirteen supplied photographs", () => {
    const project = projects[4]!;
    expect(project).toMatchObject({ immersiveGallery: true, temporary: false });
    expect(project.collectionIntroduction).toBeUndefined();
    expect(project.media).toHaveLength(13);
    expect(project.media.map((item) => item.src)).toEqual([
      photographyGraduationCaps.url,
      photographyStationRoofTruss.url,
      photographyStairwellLight.url,
      photographyElevatedTrain.url,
      photographyAirportGate.url,
      photographyDarumaShelf.url,
      photographyDarumaFlowers.url,
      photographyCafeCourtyard.url,
      photographyCafeCounter.url,
      photographyPedestrianDiptych.url,
      photographyGraduationTriptych.url,
      photographyStorefrontPansies.url,
      photographyClerestoryWindows.url,
    ]);
    expect(project.media.every((item) => item.kind === "image" && item.src?.startsWith("/__l5e/assets-v1/"))).toBe(true);
    expect(new Set(project.media.map((item) => item.src)).size).toBe(13);
    expect(project.media.every((item) => !item.caption)).toBe(true);
    expect(new Set(project.media.map((item) => item.orientation))).toEqual(new Set(["landscape", "portrait"]));
    expect(projects.filter((item) => item.immersiveGallery === true).map((item) => item.id)).toEqual(["photography"]);
  });

  it("stores UNIQLO Style Creator as project 06 with three playable vertical videos and four outfit photographs", () => {
    const project = projects[5]!;
    expect(project).toMatchObject({
      id: "uniqlo-style-creator",
      category: "Fashion & Content Creation",
      mediaType: "Vertical video",
    });
    expect(project.media).toHaveLength(7);
    expect(project.media.every((item) => item.orientation === "portrait" && item.src?.startsWith("/__l5e/assets-v1/"))).toBe(true);
    const videos = project.media.filter((item) => item.kind === "video");
    const images = project.media.filter((item) => item.kind === "image");
    expect(videos.map((item) => item.src)).toEqual([uniqloStyling01.url, uniqloStyling02.url, uniqloStyling03.url]);
    expect(images.map((item) => item.src)).toEqual([uniqloOutfit01.url, uniqloOutfit02.url, uniqloOutfit03.url, uniqloOutfit04.url]);
    expect(images.every((item) => !item.caption)).toBe(true);
    expect(new Set(project.media.map((item) => item.src)).size).toBe(7);
    expect(project.media.every((item) => !item.performanceMetrics)).toBe(true);
    expect(project.contributions).toHaveLength(4);
  });
});
