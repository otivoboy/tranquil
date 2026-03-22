import { Metadata } from "next";
import Link from "next/link";
import { ImageGallery } from "@/components/gallery/image-gallery";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Gallery — Tranquil Yoga Kenya",
  description:
    "Explore our beautiful studio spaces, community workshops, retreats, and class moments.",
};

export default function GalleryPage() {
  return (
    <div className="animate-fade-up">
      <section className="page-header px-4">
        <h1 className="page-title">Gallery</h1>
        <p className="page-subtitle">
          Explore our beautiful studio spaces, community workshops, retreats,
          and class moments. Real photos from our vibrant yoga community.
        </p>
      </section>

      <section className="py-16 px-4">
        <ImageGallery />
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Ready to be part of our yoga community? Join us for a class today.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/classes">Explore Classes</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/schedule">View Schedule</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
