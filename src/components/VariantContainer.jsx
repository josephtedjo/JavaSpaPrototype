import React, { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { variant } from "../data/data"

function VariantCarousel({selectedIndex, onSelect}) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "start",
        skipSnaps: false,
        loop: "true",
    });
    
    return (
        <>
        <div className="overflow-hidden" ref={emblaRef}>
           <div className="flex gap-3 ml-2">
                {variant.map((item, index) => (
                    <div key={index} className="relative shrink-0 cursor-pointer" onClick={() => {
                        onSelect(index);
                        emblaApi?.scrollTo(index)
                    } }>
                        <img src={item.img} alt="" className={`rounded-lg transition duration-500 w-18 h-18 object-cover ${
                index === selectedIndex ? "" : "opacity-50"
              }`} />
                    </div>
                ))}
            </div>
            <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full p-2 shadow"
        aria-label="Previous"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 shadow"
        aria-label="Next"
      >
        <ChevronRight size={20} />
      </button>
        </div>
        </>
    );
}

export default function VariantContainer() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [origin, setOrigin] = useState("50% 50%");

    const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

    return (
        <div className="max-w-7xl items-center">
            <div onMouseMove={handleMove} className="group mx-auto mb-4 w-fit cursor-pointer overflow-hidden rounded-xl">
                <img 
                    src={variant[selectedIndex].img} 
                    alt="" 
                    style={{ transformOrigin: origin }}
                    className="block transition-transform duration-200 ease-out group-hover:scale-150 shadow-2xl" 
                    />
            </div>
        <VariantCarousel selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
        </div>
    );
}

