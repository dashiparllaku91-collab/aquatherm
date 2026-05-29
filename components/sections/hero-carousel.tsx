"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/assets/01-04c909f1c6.jpg",
    alt: "Aquatherm green pipe systems",
    frameClassName: "h-[41%]",
    imageClassName: "object-cover object-top",
  },
  {
    src: "/assets/02-4fa84839d5.jpg",
    alt: "Aquatherm single pipe detail",
    frameClassName: "h-[41%]",
    imageClassName: "object-cover object-top",
  },
  {
    src: "/assets/03-2950dc42ef.png",
    alt: "Aquatherm pipe technology evolution",
    frameClassName: "h-[68%]",
    imageClassName: "object-contain object-top",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 via-white to-emerald-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-emerald-950/20">
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[index].src}
          className={`absolute inset-x-0 top-0 overflow-hidden ${slides[index].frameClassName}`}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <Image
            src={slides[index].src}
            alt={slides[index].alt}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className={slides[index].imageClassName}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-zinc-950/36 via-zinc-950/8 to-transparent" />
      <div className="absolute bottom-4 right-4 flex gap-2">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show hero image ${slideIndex + 1}`}
            onClick={() => setIndex(slideIndex)}
            className={`h-1.5 rounded-full transition-all ${
              slideIndex === index ? "w-8 bg-white" : "w-2 bg-white/45"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
