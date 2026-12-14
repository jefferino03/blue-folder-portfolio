import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Camera,
  Clapperboard,
  Image as ImageIcon,
  Paperclip,
  Plane,
  Scissors,
  Shirt,
} from "lucide-react";
import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ToolkitIcon } from "@/components/about/ToolkitIcon";
import {
  aboutDeskCamera,
  aboutDeskObjects,
  aboutDeskMacbook,
  aboutDeskPaperClips,
  aboutDeskPenHolder,
  aboutInterests,
  aboutProfile,
  aboutToolkit,
  type AboutInterest,
  type AboutPhoto,
} from "@/lib/about";

const interestIcons = {
  film: Clapperboard,
  camera: Camera,
  travel: Plane,
  craft: Scissors,
  fashion: Shirt,
};

function Reveal({
  children,
  delay,
  reduce,
  className,
}: {
  children: ReactNode;
  delay: number;
  reduce: boolean;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.42, delay: reduce ? 0 : delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PhotoSurface({ photo, profile = false }: { photo: AboutPhoto; profile?: boolean }) {
  if (photo.src) {
    return (
      <img
        src={photo.src}
        alt={photo.alt ?? photo.label}
        className={`h-full w-full object-cover ${profile ? "aspect-[4/5]" : "aspect-[4/3]"}`}
        loading={profile ? "eager" : "lazy"}
      />
    );
  }

  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-4 bg-experience-neutral p-6 text-center text-muted-foreground ${
        profile ? "aspect-[4/5]" : "aspect-[4/3]"
      }`}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-paper">
        <ImageIcon size={25} strokeWidth={1.2} aria-hidden="true" />
      </span>
      <span className="max-w-52 text-xs leading-relaxed">{photo.label}</span>
      <span className="text-[9px] font-semibold uppercase tracking-[0.14em]">Replaceable photograph</span>
    </div>
  );
}

function InterestCard({ interest, index }: { interest: AboutInterest; index: number }) {
  const Icon = interestIcons[interest.icon];
  return (
    <li className={`about-interest rounded-2xl border border-border bg-experience-neutral p-5 shadow-small lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""} ${index === 4 ? "sm:col-span-2 sm:w-1/2 sm:justify-self-center lg:col-span-2 lg:col-start-4 lg:w-full" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${interest.accent}`}>
          <Icon size={21} strokeWidth={1.35} aria-hidden="true" />
        </span>
        <span className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground">0{index + 1}</span>
      </div>
      <h3 className="mt-5 font-serif text-2xl">{interest.title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{interest.detail}</p>
    </li>
  );
}

export function AboutArchive() {
  const reduce = useReducedMotion() ?? false;

  return (
    <main className="about-page min-h-screen px-6 py-6 sm:px-12 sm:py-8">
      <ArchiveHeader fileLabel="FILE 03 / ABOUT ME" />

      <div className="mx-auto w-full max-w-[1120px] lg:w-[92%]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.35 }}
          className="about-intro"
        >
          <h1 className="about-heading font-serif">About Me</h1>
          <p className="mt-3 text-base text-muted-foreground">The person behind the archive.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.48, delay: reduce ? 0 : 0.06 }}
          className="about-dossier-wrap"
        >
          <div className="about-desk-ruler" aria-hidden="true" />
          <div className="about-kraft-folder paper-texture" aria-hidden="true">
            <div className="about-kraft-tab paper-texture" />
            <div className="about-kraft-fold" />
          </div>
          <div className="about-desk-objects" aria-hidden="true">
            <div className="about-desk-film"><span /><span /><span /></div>
            <div className="about-desk-tape" />
          </div>
          <div className="about-desk-photographs" aria-hidden="true">
            {aboutDeskObjects.map((object) => (
              <img
                key={object.id}
                className={`about-desk-photo about-desk-photo--${object.id}`}
                src={object.src}
                alt=""
                draggable={false}
              />
            ))}
          </div>
          <article className="about-dossier paper-texture relative rounded-[28px] border border-border bg-paper px-6 py-8 sm:px-10 sm:py-11 lg:px-14 lg:py-14" aria-label="Jeff's personal dossier">
            <Paperclip className="about-paperclip text-muted-foreground" size={48} strokeWidth={1.25} aria-hidden="true" />

            <header className="border-b border-border pb-6">
              <div className="flex items-start justify-between gap-5 pr-5 sm:pr-9">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] sm:text-xs">Personal Dossier — No. 003</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">JEFF.ARCHIVE / Personal record</p>
                </div>
                <span className="about-stamp shrink-0 rounded-md px-3 py-2 text-center text-[9px] font-bold uppercase leading-[1.45] tracking-[0.14em]" aria-hidden="true">
                  Filed<br />with care
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <span>Name: Jeff</span>
                <span>File: 003</span>
                <span>Status: Active</span>
              </div>
            </header>

            <section className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16" aria-labelledby="subject-profile">
              <Reveal delay={0.14} reduce={reduce} className="mx-auto w-full max-w-[330px] lg:mx-0">
                <figure className="about-polaroid rounded-[4px] border border-border bg-background p-3 pb-5">
                  <div className="overflow-hidden bg-experience-neutral">
                    <PhotoSurface photo={aboutProfile.profilePhoto} profile />
                  </div>
                  <figcaption className="about-handwritten mt-4 text-center text-2xl">that's me!</figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.2} reduce={reduce}>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Subject profile</p>
                <h2 id="subject-profile" className="mt-4 font-serif text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">{aboutProfile.heading}</h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">{aboutProfile.subtitle}</p>
                <p className="mt-7 inline-flex rounded-full border border-border bg-experience-neutral px-4 py-2 text-[9px] font-bold tracking-[0.13em] sm:text-[10px]">{aboutProfile.status}</p>
                <div className="mt-8 border-t border-border pt-6">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Professional interests</h3>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Professional interests">
                    {aboutProfile.professionalInterests.map((interest) => (
                      <li key={interest} className="rounded-lg border border-border bg-background px-3 py-2 text-[11px] font-semibold">{interest}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </section>

            <Reveal delay={0.25} reduce={reduce}>
              <section className="border-t border-border py-12 sm:py-14" aria-labelledby="about-introduction">
                <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">01 / Introduction</p>
                    <h2 id="about-introduction" className="mt-3 font-serif text-4xl sm:text-5xl">A little about me.</h2>
                    <p className="about-handwritten mt-6 text-xl text-muted-foreground">a little more than a résumé.</p>
                  </div>
                  <div className="max-w-2xl space-y-5 text-[15px] leading-[1.9] sm:text-base">
                    {aboutProfile.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>
              </section>
            </Reveal>

            <Reveal delay={0.3} reduce={reduce}>
              <section className="about-interests border-t border-border py-12 sm:py-14" aria-labelledby="beyond-resume">
                <div className="about-desk-camera" aria-hidden="true">
                  <img src={aboutDeskCamera.src} alt="" draggable={false} />
                </div>
                <div className="about-desk-paper-clips" aria-hidden="true">
                  <img src={aboutDeskPaperClips.src} alt="" draggable={false} />
                </div>
                <div className="about-desk-pen-holder" aria-hidden="true">
                  <img src={aboutDeskPenHolder.src} alt="" draggable={false} />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">02 / Beyond the résumé</p>
                    <h2 id="beyond-resume" className="mt-3 font-serif text-4xl sm:text-5xl">When I'm not working...</h2>
                  </div>
                  <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">A few creative outlets that keep my curiosity occupied.</p>
                </div>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                  {aboutInterests.map((interest, index) => <InterestCard key={interest.id} interest={interest} index={index} />)}
                </ul>
              </section>
            </Reveal>

            <Reveal delay={0.34} reduce={reduce}>
              <section className="about-toolkit border-t border-border py-12 sm:py-14" aria-labelledby="creative-toolkit">
                <img
                  className="about-desk-photo about-desk-photo--macbook"
                  src={aboutDeskMacbook.src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">03 / My creative toolkit</p>
                    <h2 id="creative-toolkit" className="mt-3 font-serif text-4xl sm:text-5xl">Tools of the trade.</h2>
                  </div>
                  <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">The tools I use, the skills I've developed, and the ways I communicate.</p>
                </div>

                <div className="mt-9">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Software</h3>
                  <ul className="mt-5 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-5" aria-label="Software">
                    {aboutToolkit.software.map((tool) => (
                      <li key={tool.id} className="about-tool flex min-w-0 flex-col items-center gap-3 text-center">
                        <span className="about-tool-icon flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-background p-2.5 sm:h-[72px] sm:w-[72px]">
                          <ToolkitIcon id={tool.id} />
                        </span>
                        <span className="text-[11px] font-semibold leading-snug">{tool.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 border-t border-dashed border-border pt-8">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Creative &amp; professional skills</h3>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Creative and professional skills">
                    {aboutToolkit.skills.map((skill) => (
                      <li key={skill} className="about-skill rounded-full border px-3.5 py-2 text-[11px] font-semibold">{skill}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 border-t border-dashed border-border pt-8">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Languages</h3>
                  <ul className="mt-4 grid max-w-md grid-cols-2 gap-3" aria-label="Languages">
                    {aboutToolkit.languages.map((language) => (
                      <li key={language.id} className="rounded-xl border border-border bg-experience-neutral px-4 py-3 shadow-small">
                        <span className="font-serif text-xl">{language.name}</span>
                        {language.native ? <span className="ml-2 inline-block whitespace-nowrap text-sm text-muted-foreground" lang="zh">{language.native}</span> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </Reveal>

            <footer className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span>JEFF.ARCHIVE / Personal dossier</span>
              <span>End of file 003</span>
            </footer>
          </article>
        </motion.div>
      </div>
    </main>
  );
}
