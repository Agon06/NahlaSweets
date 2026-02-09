"use client";

import { useEffect, useMemo, useState } from "react";

const pins = [
  {
    title: "Torte 1",
    imageUrl:
      "https://i.pinimg.com/1200x/4a/37/9f/4a379fe4d33b4a593396f37ae960d133.jpg",
    link: "https://i.pinimg.com/1200x/4a/37/9f/4a379fe4d33b4a593396f37ae960d133.jpg",
  },
  {
    title: "Torte 2",
    imageUrl:
      "https://i.pinimg.com/1200x/10/aa/22/10aa2278b8d7a8c2f69f3439106fc320.jpg",
    link: "https://i.pinimg.com/1200x/10/aa/22/10aa2278b8d7a8c2f69f3439106fc320.jpg",
  },
  {
    title: "Torte 3",
    imageUrl:
      "https://i.pinimg.com/1200x/0b/11/f8/0b11f88eb73f9dfe067e0474bb4b92d1.jpg",
    link: "https://i.pinimg.com/1200x/0b/11/f8/0b11f88eb73f9dfe067e0474bb4b92d1.jpg",
  },
  {
    title: "Torte 4",
    imageUrl:
      "https://i.pinimg.com/736x/9d/25/93/9d2593780fe22eba7acf1ea6e9e57110.jpg",
    link: "https://i.pinimg.com/736x/9d/25/93/9d2593780fe22eba7acf1ea6e9e57110.jpg",
  },
  {
    title: "Torte 5",
    imageUrl:
      "https://i.pinimg.com/736x/b7/be/df/b7bedf7896e1e72df1c8acdc2a4e1aaf.jpg",
    link: "https://i.pinimg.com/736x/b7/be/df/b7bedf7896e1e72df1c8acdc2a4e1aaf.jpg",
  },
  {
    title: "Torte 6",
    imageUrl:
      "https://i.pinimg.com/736x/56/aa/cd/56aacdbb728f6a673429a7bd4c210da8.jpg",
    link: "https://i.pinimg.com/736x/56/aa/cd/56aacdbb728f6a673429a7bd4c210da8.jpg",
  },
];

export default function PinterestGrid() {
  const [startIndex, setStartIndex] = useState(0);

  const filtered = useMemo(() => pins, []);

  useEffect(() => {
    if (filtered.length <= 4) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 2) % filtered.length);
    }, 15000);
    return () => clearInterval(timer);
  }, [filtered.length]);

  const visiblePins = useMemo(() => {
    if (filtered.length <= 6) {
      if (filtered.length <= 4) return filtered;
      const fixed = filtered.slice(0, 4);
      const pool = filtered.slice(4);
      if (pool.length <= 2) {
        return fixed.concat(pool);
      }
      const rotating = pool.slice(startIndex, startIndex + 2);
      if (rotating.length < 2) {
        return fixed.concat(rotating, pool.slice(0, 2 - rotating.length));
      }
      return fixed.concat(rotating);
    }

    const fixed = filtered.slice(0, 4);
    const pool = filtered.slice(4);
    const rotating = pool.slice(startIndex, startIndex + 2);
    if (rotating.length < 2) {
      return fixed.concat(rotating, pool.slice(0, 2 - rotating.length));
    }
    return fixed.concat(rotating);
  }, [filtered, startIndex]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePins.map((pin) => (
          <a
            key={pin.title}
            href={pin.link}
            target="_blank"
            rel="noreferrer"
            className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/60"
          >
            <div className="aspect-[4/5] w-full bg-[#f5e8e0]">
              <img
                src={pin.imageUrl}
                alt={pin.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 via-black/10 to-transparent p-4 text-white opacity-0 transition group-hover:opacity-100">
              <span className="text-sm font-semibold">{pin.title}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
