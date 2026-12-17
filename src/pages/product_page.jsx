import React, { useContext } from "react";
import { LanguageContext } from "../LanguageContext";
import HeroImage from "../assets/Product Background.jpg";
import { variantProduct } from "../data/data";

export default function ProductPage() {
  const { language } = useContext(LanguageContext);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <img
        src={HeroImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-black/80" />

      <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-4 md:px-10 lg:px-18 pt-24 pb-28 md:pt-28 md:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full max-w-6xl">
          {variantProduct.map((item) => (
            <div key={item.id} className="flex flex-col items-center gap-2 md:gap-3">
              <img
                src={item.img}
                alt={item.name}
                className="w-full aspect-[7/5] object-cover rounded-lg shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
              />
              <p className="text-center text-lg md:text-xl lg:text-2xl text-white font-medium drop-shadow">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}