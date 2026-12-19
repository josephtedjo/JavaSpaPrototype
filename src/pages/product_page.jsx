import React, { useContext, useState } from "react";
import { LanguageContext } from "../LanguageContext";
import HeroImage from "../assets/Product Background.jpg";
import { variantProduct } from "../data/data";

export default function ProductPage() {
  const { language } = useContext(LanguageContext);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <img
        src={HeroImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-black/80" />

      <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-4 sm:px-6 md:px-10 lg:px-16 pt-24 pb-28 md:pt-28 md:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full max-w-6xl justify-items-center">
          {variantProduct.map((item, index) => (
            <div
              key={item.id ?? item.name ?? index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="w-full max-w-[320px] flex flex-col rounded-2xl overflow-hidden shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              {/* Top: Landscape Product Image */}
              <div className="bg-white aspect-[4/3] w-full flex items-center justify-center overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-contain object-center scale-[1.2] translate-y-2"
                />
              </div>

              {/* Bottom: Product Title */}
              <div
                className="px-4 py-4 md:py-5 text-center transition-colors duration-300"
                style={{
                  backgroundColor:
                    hoveredIndex === index ? item.hex : "#3b4717",
                }}
              >
                <h3 className="text-white text-base md:text-lg font-medium leading-tight">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}