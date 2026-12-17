import React, { useContext } from "react";
import { LanguageContext } from "../LanguageContext";
import HeroImage  from "../assets/JavaSpa9.png";

export default function ProductPage() {
    const { language } = useContext(LanguageContext);

    return (
        <>
        <div className="relative h-[800px]">
          <img src={HeroImage} className="w-full h-full object-cover" />
        
          {/* dark overlay + text */}
          <div className="absolute inset-0 bg-black/70">
            <div className="absolute top-[250px] left-8 w-full z-10">
              <h1 className="text-6xl translate-y-10 text-white text-center">
                {language === "id" ? "Produk Kami" : "Our Products"}
              </h1>
              <p className="text-lg translate-y-10 text-white text-center">
                {language === "id"
                  ? "Temukan JavaSpa: Dimana Impian Rambut Menjadi Kenyataan"
                  : "Discover JavaSpa: Where Hair Dreams Become Reality"}
              </p>
            </div>
          </div>
        
          {/* fade, on top of everything, pinned to the image's bottom edge */}
          <div className="absolute bottom-0 left-0 w-full h-90 bg-gradient-to-b from-transparent to-[#F5DEBF] pointer-events-none" />
        </div>
        
        <div className="flex flex-col relative mx-18 my-12 items-center justify-center">
          <h2 className="text-6xl mb-12">{language === "id" ? "Cerita Kami" : "Our Story"}</h2>
          <p className="mx-8 text-center">
            {language === "id"
              ? "Since 1998, Java U has been the leading hair extension specialist in the Tri-State area. Founded in the heart of NYC, we have built a reputation for unmatched quality and expertise. What began as a small salon has grown into a destination for hair transformation, now with locations in New York and New Jersey. Our passion for beautiful, natural-looking hair drives everything we do."
              : "Since 1998, Java U has been the leading hair extension specialist in the Tri-State area. Founded in the heart of NYC, we have built a reputation for unmatched quality and expertise. What began as a small salon has grown into a destination for hair transformation, now with locations in New York and New Jersey. Our passion for beautiful, natural-looking hair drives everything we do."}
          </p>
        </div> 
        
        <div className="h-auto">
            
        </div>
        
        </>
    );
}