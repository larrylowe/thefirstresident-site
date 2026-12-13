import Image from "next/image";
import { FadeIn } from "./FadeIn";

// Larry Lowe's approved author's note — reproduce in full, unedited.
const note = [
  { id: "author-note-1", text: "My imagination has always taken me to places outside of myself. Places that can be fantastical, yet often deeply meaningful." },
  { id: "author-note-2", text: "The First Resident of Briar Glen is a story I wanted to tell, rooted in the very real horrors of history, human cruelty and the disturbing reality that the consequences of our actions can endure long after we are gone." },
  { id: "author-note-3", text: "The premise, story, characters, historical setting and narrative direction are my own. Throughout the development of the novel, I employed contemporary creative technologies, including artificial intelligence, as tools for editing and formatting within my editorial process." },
  { id: "author-note-4", text: "Every aspect of the finished work reflects my creative direction, editorial judgment and, most importantly, my imagination." },
  { id: "author-note-5", text: "The First Resident of Briar Glen is my story and my vision. It is my hope that you will allow your own imagination to run free and enjoy the journey." }
];

export function AuthorSection() {
  return (
    <section id="author" className="section-anchor border-t border-antique/15 bg-[#0d0b09]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 py-16 sm:px-8 md:grid-cols-[minmax(240px,360px)_minmax(0,1fr)] md:gap-14 md:px-12 md:py-24 lg:gap-20 lg:px-16">
        <FadeIn className="mx-auto w-full max-w-[360px] md:sticky md:top-28 md:self-start">
          <div className="relative aspect-[4/5] overflow-hidden border border-antique/25">
            <Image
              src="/images/author-larry-lowe.jpg"
              alt="Larry Lowe, author of The First Resident of Briar Glen"
              fill
              sizes="600px"
              className="origin-[48%_42%] scale-[1.7] object-cover object-[50%_0%]"
            />
          </div>
          <p className="mt-4 text-center text-[11px] font-medium uppercase tracking-[0.28em] text-aged/70 md:text-left">
            Larry Lowe
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="max-w-[640px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-antique">From the Author</p>
          <h2 className="mt-5 font-serif text-4xl font-normal leading-tight text-parchment md:text-5xl">
            A Note from the Author
          </h2>
          <div className="mt-8 space-y-5 font-serif text-[20px] leading-[1.6] text-aged">
            {note.map(({ id, text }) => (
              <p key={id}>{text}</p>
            ))}
          </div>
          <p className="mt-8 font-serif text-2xl italic text-antique">Larry Lowe</p>

          {/* Dedication — kept separate from the author's note */}
          <div className="mt-12 border-t border-antique/15 pt-8">
            <p className="font-serif text-xl italic leading-relaxed text-aged/85">
              &ldquo;And for the ancestors, whose names, stories, and silences still ask to be remembered.&rdquo;
            </p>
            <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.22em] text-aged/55">
              From the Dedication
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
