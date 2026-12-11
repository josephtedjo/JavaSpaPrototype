import React, { useState } from "react";
import HeroImage from "../assets/HeroBGImage.png"
import WhiteLogo from "../assets/JavaSpa Logo Putih.png"
import {review} from "../data/data.js"
import MockupCarousel from "../components/MockupCarousel.jsx";
import CustomButton from "../components/CustomButton.jsx";
import Stats from "../components/Stats.jsx";
import Counter from "../data/Counter.jsx";
import { LanguageContext } from "../App";
import massageoil from "../assets/MassageOil1.png"
import { useContext } from "react";
import VariantCarousel from "../components/VariantContainer.jsx";
import VariantContainer from "../components/VariantContainer.jsx";
import BGVariant from "../assets/ReviewBG.png";
import BGEnding from "../assets/EndingBG.png";
import CustomerReview from "../components/CustomerReview.jsx";
import CustomFooter from "../components/CustomFooter.jsx";
import { Target } from "lucide-react";

export default function LandingPage(){

      const {language, setLanguage} = useContext(LanguageContext);
  

    return (
      <>
      {/* Hero Section */}

      <div className="relative">
      <div className="flex">
        <img
          src={HeroImage}
          className="w-full h-[800px] object-cover"
        />
        <div className="absolute top-[250px] left-8 w-[450px] z-10">
            <img src={WhiteLogo} alt="JavaSpa Logo" className="w-full h-auto" />
            <p className="text-white pt-8 pl-4 text-lg">{language === "id" ? "Minyak pijat pertama di Indonesia dengan berbagai variant" : "Indonesia's first massage oil collection, rooted in Javanese tradition"}</p>
            <CustomButton title={language === "id" ? "Lihat Produk" : "See Products"} className="bg-[#0E441B] ml-4 mt-4" onClick={() => document.getElementById("products").scrollIntoView({ behavior: "smooth" })}/>
        </div>
      </div>
      {/* Gradient Overlay */}
      <div className="absolute top-[460px] left-0 w-full h-[800px] bg-[linear-gradient(to_bottom,transparent_12%,black_30%,black_45%,transparent_58%)] mb-12" />
      <MockupCarousel />
      <div className="text-black">
      </div>
    </div>

    {/* About Javaspa */}

      <div id="about" className="relative z-10 mt-32 top-36  items-center justify-center flex flex-col mb-24">
        <h1 className="text-6xl text-center text-black mb-36 text-[#49301A]">{language === "id" ? "Tentang JavaSpa" : "About JavaSpa"}</h1>
        <p className="text-2xl w-2/3 mr-14 text-center mb-20 text-[#49301A]"> {language === "id" ? "JavaSpa adalah brand perawatan tubuh Indonesia modern yang terinspirasi dari tradisi kecantikan Jawa. Dulu, merawat diri adalah ritual yang dinikmati pelan-pelan. Kami membawa semangat itu ke keseharianmu yang serba cepat, lewat massage oil  yang praktis, berkualitas, dan tetap ramah di kantong." : "JavaSpa is a modern Indonesian body care brand rooted in Javanese beauty traditions. Self-care was once a ritual, savored slowly. We bring that calm into your busy days with massage oils that are effortless to use, beautifully made, and priced for everyday luxury."}</p>
        <CustomButton title={language === "id" ? "Selengkapnya" : "Read More"} className={"items-center"}/>
      </div>

      {/* Stats */}

      <div className="relative mt-64 mx-30">
        <div className="bg-[#49301A] rounded-xl w-full">
          <div className="flex flex-row px-20 py-6 gap-16 items-center justify-center"> 
            <Stats end={100} duration={1000} suffix={"%"} label={language === "id" ? "Produk" : "Natural"} labelSpan={language === "id" ? "Alami" : "Product"}/>
            <Stats end={100} duration={1000} suffix={""} label={language === "id" ? "Ulasan" : "Customer"} labelSpan={language === "id" ? "Pelanggan" : "Reviews"}/>
            <Stats end={600} duration={1000} suffix={"+"} label={language === "id" ? "Botol" : "Bottles"} labelSpan={language === "id" ? "Terjual" : "Sold"}/>
          </div>
        </div>
      </div>

      {/* Variant  */}

      <div id="products" className="relative mt-48 mx-18 pb-20">
        <h1 className="text-6xl text-center text-[#49301A] mb-36">Massage Oil</h1>
        <div className="flex flex-row gap-12">
          <VariantContainer />
          <div className="flex flex-col self-center">
            <h4 className="text-4xl text-start text-[#49301A] mb-14 -mt-30">{language === "id" ? "Manjakan Diri dengan Sentuhan Jawa" : "Indulge in the Warmth of Javanese Rituals"}</h4>
            {language === "id" ?
                  (<p className="text-[#757575] text-start mb-20 text-xl text-md text-[#49301A]"> Terinspirasi dari tradisi perawatan tubuh Jawa, Javaspa Massage Oil menemani waktu me time-mu dengan cara yang praktis dan modern. Teksturnya membantu pijatan meluncur lancar di kulit, sementara aromanya membuat suasana 
            terasa lebih rileks. </p>) :
                          (<p className="text-[#757575] text-start mb-20 text-xl text-md text-[#49301A]"> Rooted in Javanese wellness traditions, JavaSpa Massage Oil makes unwinding effortless and modern. Designed to let every massage stroke glide smoothly over your skin, its calming scent brings instant relaxation to your space. </p>)
            }
            {
              language === "id" ? (
                <p className="text-[#757575] text-start mb-8 text-xl font-medium text-[#49301A]"> Gunakan setelah seharian beraktivitas, sebelum tidur, atau saat ingin menghadirkan suasana spa di rumah. Tersedia dalam 6 pilihan aroma, jadi kamu bisa memilih sesuai mood </p>
              ) : (
                <p className="text-[#757575] text-start mb-8 text-xl font-medium text-[#49301A]"> Perfect after a long day, before sleep, or whenever you crave an at-home spa moment. Available in 6 curated scents to match your mood. </p>
              )
            }
            <CustomButton title={language === "id" ? "Lihat Varian Aroma" : "See Variant Aroma"} className={"w-fit"}/>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div id="reviews" className="relative">
        <div className="flex">
          <img src={BGVariant} alt="" />
          <div className="absolute z-10 w-full">
            {
              language === "id" ? (
                <h1 className="text-6xl text-center text-white mt-30 mb-2 text-[#F5DEBF]">Apa Kata Mereka Tentang JavaSpa?</h1>
              ) : (
                <h1 className="text-6xl text-center text-white mt-30 mb-2 text-[#F5DEBF]">What They Say About JavaSpa?</h1>
              )
            }
            {language === "id" ? (
              <p className="text-white text-center text-xl mb-26"> Customer sudah mencoba produk kami dan sudah terbukti hasilnya. </p>
            ) : (
              <p className="text-white text-center text-xl mb-26"> Experienced by our community—loved for the results. </p>
            )}
            <CustomerReview  language={language}/>
          </div>
        </div>
      </div>

      {/* Ending */}
      <div className="relative">
        <div className="flex">
          <img src={BGEnding} alt="" />
          <div className="absolute z-10 inset-0 flex flex-col items-center justify center">
            {language === "id" ? (
              <h1 className="text-7xl text-center text-white mt-65 mb-4 text-[#F5DEBF]">Siap Merasakan <br /> Kenikmatan JavaSpa?</h1>
            ) : (
              <h1 className="text-7xl text-center text-white mt-65 mb-4 text-[#F5DEBF]">Ready to <br /> Experience JavaSpa?</h1>
            )}
            <CustomButton title={language === "id" ? "Belanja Sekarang" : "Shop Now"} className={"w-fit"} href={"https://s.shopee.co.id/9fN95dYp7s?share_channel_code=1" } Target="_blank"/>
          </div>
        </div>
      </div>

      {/* Footer */}
      <CustomFooter />
</>
    )
}