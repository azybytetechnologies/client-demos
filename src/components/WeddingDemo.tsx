"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import together1 from "@/assets/together-1.jpg";
import together2 from "@/assets/together-2.jpg";
import together3 from "@/assets/together-3.jpg";

import bridePhoto from "@/assets/bride.jpg";
import groomPhoto from "@/assets/groom.jpg";
import { motion } from "framer-motion";
const WEDDING_DATE = new Date("2026-11-14T16:00:00");

function useCountdown(target: Date) {
  const [now, setNow] = useState<Date | null>(null);



  useEffect(() => {
    setNow(new Date());

    const id = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  const diff = now
    ? Math.max(0, target.getTime() - now.getTime())
    : 0;

  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return {
    ref,
    visible,
  };
}

const STORY = [
  {
    year: "2019",
    title: "First Glance",
    text:
      "A rainy evening, a shared umbrella, and a conversation that lasted hours.",
  },
  {
    year: "2021",
    title: "Two Cities, One Heart",
    text:
      "Letters, late calls, and a promise that distance would never decide our story.",
  },
  {
    year: "2023",
    title: "Yes, Forever",
    text:
      "Beneath a sky full of lanterns, a question whispered and an answer with tears.",
  },
  {
    year: "2026",
    title: "Our Beginning",
    text:
      "And so we invite you—to witness where the story turns into a lifetime.",
  },
];

const GALLERY = [
  {
    src: together1,
    caption: "The way she laughs.",
    offset: "md:mt-14",
  },
  {
    src: together2,
    caption: "Walking into forever.",
    offset: "",
  },
  {
    src: together3,
    caption: "Closer than words.",
    offset: "md:mt-24",
  },
];

export function WeddingDemo() {
  const { days, hours, minutes, seconds } =
    useCountdown(WEDDING_DATE);

  const story = useReveal<HTMLDivElement>();
  const gallery = useReveal<HTMLDivElement>();
  const details = useReveal<HTMLDivElement>();

  return (
    <div className="min-h-screen bg-cream text-ink font-body overflow-x-hidden">

          {/* NAVIGATION */}

      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-8 md:px-16">

        <div className="font-display text-xl tracking-[0.35em]">
          A & E
        </div>

        <div className="hidden md:flex gap-10 text-xs uppercase tracking-[0.35em] text-taupe">
          <a href="#date">Date</a>
          <a href="#story">Story</a>
          <a href="#gallery">Gallery</a>
          <a href="#rsvp">RSVP</a>
        </div>

      </nav>

      {/* HERO */}

      <header className="relative min-h-screen flex items-center justify-center px-6">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-sand)_0%,var(--color-cream)_70%)]" />

        <div className="relative z-10 max-w-4xl text-center">

          <p className="wd-fade-up text-xs uppercase tracking-[0.45em] text-taupe">
            Together with their families
          </p>

          <div className="my-12 flex items-center justify-center gap-6 md:gap-12">

            <figure className="text-center">

              <div className="overflow-hidden rounded-full border border-beige shadow-[0_30px_80px_-40px_rgba(0,0,0,0.4)]">

                <Image
                  src={groomPhoto}
                  alt="Elias"
                  width={350}
                  height={350}
                  className="h-36 w-36 md:h-56 md:w-56 object-cover grayscale"
                />

              </div>

              <figcaption className="mt-4 font-display italic text-taupe">
                Rahul
              </figcaption>

            </figure>

            <div className="wd-float text-taupe">

              <svg
                className="h-8 w-8"
                viewBox="0 0 40 40"
                fill="currentColor"
              >
                <path d="M20 34 C8 24 2 16 8 10 C13 5 18 8 20 13 C22 8 27 5 32 10 C38 16 32 24 20 34Z" />
              </svg>

            </div>

            <figure className="text-center">

              <div className="overflow-hidden rounded-full border border-beige shadow-[0_30px_80px_-40px_rgba(0,0,0,0.4)]">

                <Image
                  src={bridePhoto}
                  alt="Aria"
                  width={350}
                  height={350}
                  className="h-36 w-36 md:h-56 md:w-56 object-cover grayscale"
                />

              </div>

              <figcaption className="mt-4 font-display italic text-taupe">
                Ryea
              </figcaption>

            </figure>

          </div>

          <h1 className="font-display text-6xl md:text-8xl font-light leading-none">

            Rahul
            <span className="italic text-taupe"> & </span>
            Ryea

          </h1>

          <div className="mt-8 flex items-center justify-center gap-4 text-xs uppercase tracking-[0.45em] text-taupe">

            <span className="h-px w-12 bg-beige" />

            <span>November 14, 2026</span>

            <span className="h-px w-12 bg-beige" />

          </div>

          <p className="mt-8 max-w-md mx-auto text-sm text-taupe leading-relaxed">

            Are getting married and would be honoured by your
            presence as they say

            <span className="font-display text-base">
              {" "}
              “I do.”
            </span>

          </p>

        </div>

      </header>


            {/* SAVE THE DATE */}

      <section id="date" className="bg-sand py-28 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-xs uppercase tracking-[0.45em] text-taupe">
            Save The Date
          </p>

          <h2 className="mt-4 font-display text-5xl md:text-6xl font-light">
            Counting the moments
          </h2>

          <div className="mt-14 grid grid-cols-4 gap-4">

            {[
              { label: "Days", value: days },
              { label: "Hours", value: hours },
              { label: "Minutes", value: minutes },
              { label: "Seconds", value: seconds },
            ].map((item) => (

              <div
                key={item.label}
                className="bg-cream border border-beige py-6"
              >

                <div className="font-display text-4xl md:text-5xl">
                  {String(item.value).padStart(2, "0")}
                </div>

                <div className="mt-2 text-[10px] uppercase tracking-[0.4em] text-taupe">
                  {item.label}
                </div>

              </div>

            ))}

          </div>

          <div className="mt-14">

            <p className="text-xs uppercase tracking-[0.45em] text-taupe">
              The Olive Grove · Tuscany
            </p>

            <p className="mt-3 font-display italic text-2xl">
              Ceremony at four in the afternoon
            </p>

          </div>

        </div>

      </section>



<section id="events" className="py-32 px-6 bg-cream">

  <div className="max-w-5xl mx-auto text-center">

    <p className="text-xs uppercase tracking-[0.5em] text-taupe">
      The Celebration
    </p>

    <h2 className="mt-4 font-display text-5xl md:text-6xl font-light">
      Wedding Events
    </h2>

    <p className="mt-4 text-sm text-taupe max-w-md mx-auto">
      A carefully curated day of love, laughter, and celebration
      with our closest family and friends.
    </p>

  </div>

  {/* EVENTS GRID */}

  <div className="mt-20 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

    {/* EVENT 1 */}
    <div className="group relative p-8 border border-beige bg-white/40 backdrop-blur-xl rounded-2xl shadow-[0_40px_100px_-50px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition">

      <div className="text-xs uppercase tracking-[0.4em] text-taupe">
        16:00
      </div>

      <h3 className="mt-4 font-display text-2xl italic">
        Ceremony
      </h3>

      <div className="mt-4 h-px w-12 bg-beige" />

      <p className="mt-4 text-sm text-taupe leading-relaxed">
        Ahmedabad<br />
        Gujarat
      </p>

      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-beige/10 to-transparent" />

    </div>

    {/* EVENT 2 */}
    <div className="group relative p-8 border border-beige bg-white/40 backdrop-blur-xl rounded-2xl shadow-[0_40px_100px_-50px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition">

      <div className="text-xs uppercase tracking-[0.4em] text-taupe">
        18:30
      </div>

      <h3 className="mt-4 font-display text-2xl italic">
        Reception
      </h3>

      <div className="mt-4 h-px w-12 bg-beige" />

      <p className="mt-4 text-sm text-taupe leading-relaxed">
        Goa<br />
        Garden Terrace Dinner
      </p>

      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-beige/10 to-transparent" />

    </div>

    {/* EVENT 3 */}
    <div className="group relative p-8 border border-beige bg-white/40 backdrop-blur-xl rounded-2xl shadow-[0_40px_100px_-50px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition">

      <div className="text-xs uppercase tracking-[0.4em] text-taupe">
        21:00
      </div>

      <h3 className="mt-4 font-display text-2xl italic">
        Dancing
      </h3>

      <div className="mt-4 h-px w-12 bg-beige" />

      <p className="mt-4 text-sm text-taupe leading-relaxed">
        Under the Stars<br />
        Until Late Night
      </p>

      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-beige/10 to-transparent" />

    </div>

  </div>

</section>

            {/* STORY */}

      <section
        id="story"
        ref={story.ref}
        className="py-32 px-6 bg-cream"
      >

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-xs uppercase tracking-[0.45em] text-taupe">
            Our Story
          </p>

          <h2 className="mt-4 font-display text-5xl md:text-6xl font-light">
            How we wrote us
          </h2>

        </div>

        <div className="relative mt-20 max-w-3xl mx-auto">

          <div className="absolute left-1/2 top-0 h-full w-px bg-beige -translate-x-1/2" />

          {STORY.map((item, i) => (

            <div key={item.year} className="relative py-14 text-center">

              <div className="font-display text-5xl text-beige">
                {item.year}
              </div>

              <div className="mt-3 font-display text-2xl italic">
                {item.title}
              </div>

              <p className="mt-4 text-sm text-taupe max-w-md mx-auto">
                {item.text}
              </p>

              <div className="mt-8 flex justify-center">
                <div className="h-3 w-3 rounded-full bg-ink" />
              </div>

            </div>

          ))}

        </div>

      </section>

            {/* GALLERY */}

      {/* <section
        id="gallery"
        ref={gallery.ref}
        className="py-32 px-6 bg-sand"
      >

        <div className="max-w-5xl mx-auto text-center">

          <p className="text-xs uppercase tracking-[0.45em] text-taupe">
            Togetherness
          </p>

          <h2 className="mt-4 font-display text-5xl md:text-6xl italic">
            Moments we keep
          </h2>

        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">

          {GALLERY.map((img, i) => (

            <figure key={i} className={`group ${img.offset}`}>

              <Image
                src={img.src}
                alt={img.caption}
                className="h-[26rem] w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition"
              />

              <figcaption className="mt-4 text-center font-display italic text-taupe">
                {img.caption}
              </figcaption>

            </figure>

          ))}

        </div>

      </section> */}

      <section
  id="gallery"
  ref={gallery.ref}
  className="py-40 px-6 bg-gradient-to-b from-sand to-cream"
>
  <div className="max-w-6xl mx-auto text-center">
    <p className="text-xs uppercase tracking-[0.5em] text-taupe">
      Togetherness
    </p>

    <h2 className="mt-4 font-display text-5xl md:text-6xl italic">
      Moments we keep
    </h2>
  </div>

  {/* LUXURY GRID */}
  <div className="mt-20 grid md:grid-cols-3 gap-10">

    {GALLERY.map((item, i) => (

      <motion.div
        key={i}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.15 }}
        whileHover={{ y: -10, scale: 1.02 }}
        className="group relative"
      >

        {/* GLASS CARD BACKDROP */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-xl border border-beige/40 rounded-2xl shadow-[0_30px_80px_-40px_rgba(0,0,0,0.3)]" />

        {/* IMAGE */}
        <div className="relative p-3">

          <div className="overflow-hidden rounded-xl">

            <Image
              src={item.src}
              alt={item.caption}
              className="
                h-[30rem]
                w-full
                object-cover
                grayscale
                group-hover:grayscale-0
                group-hover:scale-110
                transition duration-700
              "
            />

          </div>

          {/* CAPTION */}
          <div className="mt-6 text-center">

            <p className="font-display text-lg italic text-ink">
              {item.caption}
            </p>

            <div className="mt-2 h-px w-10 bg-beige mx-auto" />

          </div>

        </div>

        {/* SOFT GLOW */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-t from-beige/10 to-transparent rounded-2xl" />

      </motion.div>

    ))}

  </div>
</section>

            {/* RSVP */}

      <section
        id="rsvp"
        ref={details.ref}
        className="py-32 px-6 bg-cream"
      >

        <div className="max-w-xl mx-auto text-center border border-beige bg-sand/40 p-10">

          <p className="font-display italic text-2xl">
            “Two souls with but a single thought,
            <br />
            two hearts that beat as one.”
          </p>

          <button className="mt-8 border border-ink px-10 py-4 uppercase tracking-[0.4em] text-xs hover:bg-ink hover:text-cream transition">
            Reply By Oct 1
          </button>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-beige py-12 text-center bg-cream">

        <div className="font-display text-2xl tracking-[0.4em]">
          A · E
        </div>

        <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-taupe">
          14 · 11 · 2026 · Tuscany, Italy
        </p>

      </footer>

    </div>
  );
}

