"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import aquathermBlue from "@/src/app/aquathermblue.jpg";
import redPipe from "@/src/app/red-pipe.jpg";

type Slide = {
  id: string;
  src: string | StaticImageData;
  alt: string;
  frameClassName: string;
  imageClassName: string;
};

const slides: Slide[] = [
  {
    id: "green-pipe-systems",
    src: "/assets/01-04c909f1c6.jpg",
    alt: "Aquatherm green pipe systems",
    frameClassName: "h-full",
    imageClassName: "object-contain object-center",
  },
  {
    id: "red-pipe",
    src: redPipe,
    alt: "Aquatherm red pipe system",
    frameClassName: "h-full",
    imageClassName: "object-contain object-center",
  },
  {
    id: "aquatherm-blue",
    src: aquathermBlue,
    alt: "Aquatherm blue pipe systems",
    frameClassName: "h-full",
    imageClassName: "object-contain object-center",
  },
  {
    id: "pipe-technology-evolution",
    src: "/assets/03-2950dc42ef.png",
    alt: "Aquatherm pipe technology evolution",
    frameClassName: "h-full",
    imageClassName: "object-contain object-center",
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
          key={slides[index].id}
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
            sizes="(min-width: 1280px) 1152px, (min-width: 1024px) 90vw, 100vw"
            className={slides[index].imageClassName}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-zinc-950/24 via-zinc-950/6 to-transparent" />
      <div className="absolute bottom-4 right-4 flex gap-2">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.id}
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
