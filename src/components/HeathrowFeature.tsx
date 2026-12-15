import Image from "next/image";
import { FadeIn } from "./FadeIn";

export function HeathrowFeature() {
  return (
    <article id="history" className="relative flex flex-col border-antique/15 md:border-r" style={{ scrollMarginTop: "80px" }}>
      <div className="relative aspect-[16/10] w-full">
        <Image
          src="/images/heathrow-cotton-field.jpg"
          alt="The cotton rows and quarters in the Heathrow experience"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0d0b09]/70" />
      </div>
      <FadeIn className="flex flex-1 flex-col px-5 py-10 sm:px-8 md:px-10 md:py-12 lg:px-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-antique">An Immersive Historical Experience</p>
        <h2 className="mt-5 font-serif text-5xl font-normal text-parchment">HEATHROW</h2>
        <p className="mt-2 text-sm text-aged">Virginia, Early 1830s</p>
        <h3 className="mt-5 font-serif text-3xl leading-tight text-parchment">Before it was Briar Glen, it was Heathrow.</h3>
        <p className="mt-5 font-serif text-xl leading-relaxed text-aged">
          Walk through the cotton fields. Enter the quarters. Examine the objects, records and instruments of cruelty that reveal the human cost of the plantation&apos;s prosperity.
        </p>
        <p className="mt-4 font-serif text-xl leading-relaxed text-aged">
          Somewhere within Heathrow lie the beginnings of a story that would survive for generations.
        </p>
        <p className="mt-4 font-serif text-xl leading-relaxed text-aged">
          Put on the glasses. Open the door. Investigate for yourself.
        </p>
        <div className="mt-auto pt-6">
          <a href="/heathrow" className="inline-block bg-antique px-6 py-4 text-sm font-medium tracking-widest text-charcoal transition hover:bg-aged">
            ENTER HEATHROW
          </a>
          <p className="mt-4 text-sm leading-relaxed text-aged">Free to explore · No purchase or registration required · Sound recommended</p>
          <p className="mt-3 text-xs leading-relaxed text-aged/80">
            Contains disturbing historical subject matter, references to physical and sexual violence, and sudden sounds.
          </p>
        </div>
      </FadeIn>
    </article>
  );
}
