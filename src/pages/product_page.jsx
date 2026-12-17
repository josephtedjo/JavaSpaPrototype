import React, { useContext } from "react";
import { LanguageContext } from "../LanguageContext";
import HeroImage  from "../assets/Product Background.jpg";  
import VariantContainer from "../components/VariantContainer";
import { variantProduct } from "../data/data";

export default function ProductPage() {
    const { language } = useContext(LanguageContext);

    console.log(variantProduct)
    

    return (
        <>
        <div className="relative h-screen">
          <img src={HeroImage} className="absolute w-full h-screen object-cover" />
          <div className="absolute w-full h-screen bg-gradient-to-r from-black/80 via-transparent to-black/80" />
          <div className="absolute inset-0 flex text-white items-center flex-row mx-18 gap-4">
            {variantProduct.map((item) => {
              return <div key={item.id} className="flex flex-col">
                <img src={item.img} className="rounded-lg w-[350px] h-[250px] hover:scale-105 transition-all duration-300 ease-in-out"/>
                <p className="text-center text-2xl">{item.name}</p>
              </div>
            })}
          </div>
        </div>
                
        </>
    );
}