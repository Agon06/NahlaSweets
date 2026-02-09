import Image from "next/image";

const localImages = [
  "/Screenshot 2026-02-01 232324.jpg",
  "/Screenshot 2026-02-01 232432.jpg",
  "/Screenshot 2026-02-01 232454.jpg",
  "/Screenshot 2026-02-01 232518.jpg",
  "/Screenshot 2026-02-09 100744.jpg",
  "/Screenshot 2026-02-09 100807.jpg",
  "/Screenshot 2026-02-09 100906.jpg",
  "/ttt.jpg",
];

const uniqueImages = Array.from(new Set(localImages));

export default function CakeGallery() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-3xl font-semibold tracking-tight">Tortat Tona</h3>
        <span className="rounded-full bg-[#f0ddd3] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#7a4b39]">
          Artizanale
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {uniqueImages.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className="group overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_15px_40px_rgba(35,18,9,0.08)]"
          >
            <div className="aspect-[4/3] w-full">
              <Image
                src={src}
                alt="Torte"
                width={640}
                height={480}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
