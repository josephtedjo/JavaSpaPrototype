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
    
    return <div ref={emblaRef} className="mx-4 md:mx-3 lg:mx-18 overflow-hidden">
      <div className="flex">
        {items.map((item, index) => (
          <div
            key={index}
            className="mr-4 md:mr-6 lg:mr-10 shrink-0 cursor-pointer"
            onClick={() => emblaApi?.scrollTo(index)}
          >
            <div className="h-52 md:h-56 lg:h-60 w-[85vw] sm:w-80 md:w-88 lg:w-96 overflow-hidden rounded-xl bg-[#49301A] p-4 md:p-5 lg:p-6 shadow-md">
              <h3 className="text-lg md:text-xl lg:text-xl font-semibold text-[#DBB98B]">{item.name}</h3>

              {item.rate > 0 && (
                <div className="mt-1.5 md:mt-2 lg:mt-2 flex gap-0.5">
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

              <p className="mt-3 md:mt-4 lg:mt-4 line-clamp-5 md:line-clamp-6 lg:line-clamp-6 text-sm md:text-base lg:text-lg text-[#F5DEBF]">{item.testimony}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
}