import React, { useState } from "react";
import { galleryImages, featuredVideo } from "../data/content";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import { Play, X } from "lucide-react";

const categories = ["All", ...new Set(galleryImages.map((g) => g.category))];

export default function MediaPage() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const filtered =
    filter === "All" ? galleryImages : galleryImages.filter((g) => g.category === filter);

  return (
    <>
      <PageHero title="Media & Content" subtitle="Moments, memories, and stories from Inspiring Corner." />

      {/* Featured Video */}
      <section className="section-padding bg-charcoal">
        <div className="container-max">
          <SectionHeader
            label="Featured"
            title={<span className="text-white">{featuredVideo.title}</span>}
          />
          <div
            className="relative rounded-2xl overflow-hidden cursor-pointer group max-w-3xl mx-auto"
            onClick={() => setVideoOpen(true)}
          >
            <img
              src={featuredVideo.thumbnail}
              alt="Video thumbnail"
              className="w-full h-64 md:h-96 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-charcoal/50 flex items-center justify-center">
              <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <Play size={32} className="text-charcoal ml-1" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute -top-10 right-0 text-white hover:text-yellow-400 transition-colors"
            >
              <X size={28} />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube.com/embed/${featuredVideo.youtubeId}?autoplay=1`}
                title="Featured Video"
                className="w-full h-full rounded-xl"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Gallery */}
      <section className="section-padding bg-offwhite">
        <div className="container-max">
          <SectionHeader label="Gallery" title="Photo Memories" />

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  filter === cat
                    ? "bg-yellow-500 text-charcoal"
                    : "bg-white text-gray-600 hover:bg-yellow-50 border border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filtered.map((img, i) => (
              <div
                key={i}
                className="relative group overflow-hidden rounded-xl cursor-pointer aspect-square"
                onClick={() => setLightbox(img)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors flex items-end p-3">
                  <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    {img.alt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-10 right-0 text-white hover:text-yellow-400 transition-colors"
            >
              <X size={28} />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <p className="text-white/60 text-center mt-3 text-sm">{lightbox.alt}</p>
          </div>
        </div>
      )}
    </>
  );
}
