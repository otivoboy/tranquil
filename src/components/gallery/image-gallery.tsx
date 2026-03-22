"use client";

import { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const galleryImageIds = [
  "gallery-main-studio", "gallery-workshop", "gallery-retreat", "gallery-community",
  "gallery-morning", "gallery-meditation", "gallery-power", "gallery-props",
  "gallery-corner", "gallery-demonstration", "gallery-guidance"
];

const galleryImages = PlaceHolderImages.filter(img => galleryImageIds.includes(img.id));

export function ImageGallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null);

  const openLightbox = (image: (typeof galleryImages)[0]) => {
    setSelectedImage(image);
    setLightboxOpen(true);
  };

  const featuredImage = galleryImages.find(img => img.id === 'gallery-main-studio');
  const gridImages = galleryImages.filter(img => img.id !== 'gallery-main-studio').slice(0, 6);
  const moreImages = galleryImages.slice(7);

  return (
    <>
      <div className="w-full">
        {featuredImage && (
          <div className="mb-12 animate-fade-up">
            <div
              className="relative group cursor-pointer rounded-2xl overflow-hidden hover-lift"
              onClick={() => openLightbox(featuredImage)}
            >
              <Image
                src={featuredImage.imageUrl}
                alt={featuredImage.description}
                width={1200}
                height={600}
                data-ai-hint={featuredImage.imageHint}
                className="w-full h-96 object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-black/40 backdrop-blur-sm rounded-lg px-6 py-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-white font-bold text-xl mb-2">{featuredImage.description}</h3>
                  <p className="text-white/90 text-sm">Our beautiful main studio with natural lighting and premium yoga equipment</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridImages.map((image, index) => (
            <div
              key={image.id}
              className="relative group cursor-pointer rounded-xl overflow-hidden animate-scale-in hover-lift"
              style={{ animationDelay: `${index * 120}ms` }}
              onClick={() => openLightbox(image)}
            >
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={400}
                height={300}
                data-ai-hint={image.imageHint}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                 <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <p className="text-white font-semibold text-sm">{image.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
           {moreImages.map((image, index) => (
            <div
              key={image.id}
              className="relative group cursor-pointer rounded-xl overflow-hidden animate-scale-in hover-lift"
               style={{ animationDelay: `${(gridImages.length + index) * 120}ms` }}
              onClick={() => openLightbox(image)}
            >
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={400}
                height={300}
                data-ai-hint={image.imageHint}
                className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-2 left-2 right-2">
                    <div className="bg-black/50 backdrop-blur-sm rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-white font-semibold text-xs">{image.description}</p>
                    </div>
                </div>
            </div>
           ))}
        </div>
      </div>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] p-2 bg-transparent border-none">
          {selectedImage && (
            <Image
              src={selectedImage.imageUrl}
              alt={selectedImage.description}
              width={1200}
              height={800}
              data-ai-hint={selectedImage.imageHint}
              className="w-full h-full object-contain rounded-xl"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
