import Image from "next/image";
import { Fragment } from "react";
import { directorMessage } from "@/content/school";
import { directorPhoto } from "@/content/media";
import { MaskReveal, Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export function DirectorMessage({ id, tone = "paper" }: { id?: string; tone?: "paper" | "stone" }) {
  const cardBg = tone === "stone" ? "bg-paper" : "bg-stone";

  return (
    <section
      id={id}
      className={cn("section-y scroll-mt-24", tone === "stone" ? "bg-stone" : "bg-paper")}
      aria-labelledby="director-message-title"
    >
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <Reveal>
            <figure className={cn("mx-auto max-w-[380px] overflow-hidden rounded-[1.75rem] border border-line lg:mx-0", cardBg)}>
              <MaskReveal className="relative aspect-[380/414] w-full overflow-hidden">
                <Image
                  src={directorPhoto.src}
                  alt={directorPhoto.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, 90vw"
                  style={{ objectPosition: directorPhoto.position ?? "50% 20%" }}
                  className="object-cover"
                />
              </MaskReveal>
              <figcaption className="border-t border-line p-6">
                <p className="font-display text-2xl text-ink">{directorMessage.name}</p>
                <p className="mt-1 text-sm font-medium text-graphite">{directorMessage.role}</p>
                <p lang="sa" className="mt-3 font-deva text-base text-maroon">
                  {directorMessage.mottoLine}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal y={12}>
            <p className="eyebrow">{directorMessage.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="director-message-title" className="mt-5 text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
              Director’s <em className="italic text-maroon">Message</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-8 font-display text-xl italic text-maroon sm:text-2xl">{directorMessage.salutation}</p>
          </Reveal>

          <div className="mt-6 space-y-5 text-lg leading-[1.8] text-graphite">
            {directorMessage.paragraphs.map((p, idx) => (
              <Reveal key={idx} delay={0.08 + idx * 0.03}>
                <p>{renderWithMotto(p, directorMessage.mottoLine)}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25} className="mt-10 border-t border-line pt-8">
            <p lang="sa" className="font-deva text-2xl text-maroon">
              {directorMessage.mottoLine}
            </p>
            <p className="mt-4 text-base text-graphite">{directorMessage.closing}</p>
            <p className="mt-2 font-display text-2xl text-ink">{directorMessage.name}</p>
            <p className="mt-0.5 text-sm text-muted">{directorMessage.role}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function renderWithMotto(text: string, motto: string) {
  if (!text.includes(motto)) return text;
  const parts = text.split(motto);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <span lang="sa" className="font-deva text-ink">
          {motto}
        </span>
      )}
    </Fragment>
  ));
}
