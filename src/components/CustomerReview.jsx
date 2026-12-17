import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import useTestimonies from "../data/useTestimonies.js";
import { Star } from "lucide-react";

const STARS = [1,2,3,4,5];

export default function CustomerReview({language}) {
    const { items, loading } = useTestimonies();

    const [emblaRef, emblaApi] = useEmblaCarousel(
            { align: "start",
              loop: true,
             },
                [AutoScroll({speed: 1, stopOnInteraction: false })]
    );
    

    if(loading) {
        return <p className="text-center text-white text-2xl">{language === "id" ? "Memuat" : "Loading"}...</p>
    }
    if (items.length === 0) return null;
    console.log(items);
    
    return (
<div ref={emblaRef} className="mx-6 overflow-hidden">
      <div className="flex">
        {items.map((item, index) => (
          <div
            key={index}
            className="mr-10 shrink-0 cursor-pointer"
            onClick={() => emblaApi?.scrollTo(index)}
          >
            <div className="h-60 w-96 overflow-hidden rounded-xl bg-[#49301A] p-6 shadow-md">
              <h3 className="text-xl font-semibold text-[#DBB98B]">{item.name}</h3>

              {item.rate > 0 && (
                <div className="mt-2 flex gap-0.5">
                  {STARS.map((n) => (
                    <Star
                      key={n}
                      size={16}
                      className={
                        n <= item.rate
                          ? "fill-[#DBB98B] text-[#DBB98B]"
                          : "text-[#DBB98B]/30"
                      }
                    />
                  ))}
                </div>
              )}

              <p className="mt-4 line-clamp-6 text-lg text-[#F5DEBF]">{item.testimony}</p>
            </div>
          </div>
        ))}
      </div>
    </div>    )
}