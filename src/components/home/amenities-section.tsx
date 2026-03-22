
import { Wind, ShowerHead, ShoppingBag, Lock, Sparkles, Droplets } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const amenities = [
    { icon: <Wind className="w-6 h-6 text-primary" />, text: "State-of-the-art air purification systems" },
    { icon: <ShowerHead className="w-6 h-6 text-primary" />, text: "Changing rooms with showers & organic toiletries" },
    { icon: <ShoppingBag className="w-6 h-6 text-primary" />, text: "Retail space with ethically sourced yoga wear" },
    { icon: <Sparkles className="w-6 h-6 text-primary" />, text: "Rigorous cleaning protocols & contactless check-in" },
    { icon: <Droplets className="w-6 h-6 text-primary" />, text: "Herbal tea lounge for post-class connection" },
    { icon: <Lock className="w-6 h-6 text-primary" />, text: "Secure lockers for your personal belongings" },
]

export function AmenitiesSection() {
    const amenitiesImage = PlaceHolderImages.find(p => p.id === 'tranquil-studio-interior');
    
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 bg-secondary">
      <div className="w-full">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Studio Amenities & Safety
                </h2>
                <p className="text-muted-foreground mb-8">
                    Our 2,500 square foot studio at TRM Mall is designed for your comfort, safety, and tranquility. We provide a premium, clean, and inspiring environment for your practice.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {amenities.map((item, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg mt-1">
                                {item.icon}
                            </div>
                            <p className="text-muted-foreground">{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="animate-scale-in" style={{animationDelay: '300ms'}}>
                {amenitiesImage && (
                    <Image 
                        src={amenitiesImage.imageUrl}
                        alt="Tranquil studio interior with natural light and calming decor"
                        width={600}
                        height={600}
                        data-ai-hint={amenitiesImage.imageHint}
                        className="rounded-2xl shadow-lg object-cover w-full h-auto aspect-square"
                    />
                )}
            </div>
         </div>
      </div>
    </section>
  );
}
