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

      const {language} = useContext(LanguageContext);
  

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

      <div id="about" className="relative z-10 mt-16 top-36  items-center justify-center flex flex-col mb-24">
        <h1 className="text-6xl text-center text-black mb-36 text-[#49301A]">{language === "id" ? "Tentang JavaSpa" : "About JavaSpa"}</h1>
        <p className="text-2xl w-2/3 mr-14 text-center mb-20 text-[#49301A]"> {language === "id" ? "JavaSpa adalah body care modern Indonesia yang lahir dari warisan kecantikan Jawa. Kami percaya perawatan diri bukan sekadar rutinitas, melainkan ritual kecil yang menenangkan, dan sudah dijaga dari generasi ke generasi lewat sentuhan, aroma bunga, dan bahan alami." : "JavaSpa is a modern Indonesian body care brand born from timeless Javanese beauty traditions. We believe that self-care should never feel like a chore—it is a sacred, restorative ritual passed down through generations through healing touch, captivating floral aromas, and pure botanical ingredients."}</p>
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

      <div id="products" className={"relative mt-12 pt-12 mx-18 pb-20 "}>
        <h1 className="text-6xl text-center text-[#49301A] mb-36">Massage Oil</h1>
        <div className="flex flex-row gap-12">
          <div className="w-[430px] shrink-0">
            <VariantContainer />
          </div>
          <div className="flex flex-col self-center">
            <h4 className={`text-4xl text-start text-[#49301A] mb-14 ${language === "id" ? "-mt-30" : "-mt-17"}`}>{language === "id" ? "Manjakan Diri dengan Sentuhan Jawa" : "Indulge in the Warmth of Javanese Rituals"}</h4>
            {language === "id" ?
                  (<p className="text-[#757575] text-start mb-20 text-xl text-md text-[#49301A]"> JavaSpa Massage Oil adalah minyak pijat bernuansa alami yang terinspirasi dari warisan kecantikan Jawa. Teksturnya lembut dan mudah meluncur di kulit, cocok untuk memijat bahu, leher, lengan, atau seluruh tubuh. Setiap tetesnya dirancang untuk mengubah rutinitas harian menjadi ritual kecil yang menenangkan. </p>) :
                  (<p className="text-[#757575] text-start mb-20 text-xl text-md text-[#49301A]"> Inspired by royal Javanese wellness traditions, JavaSpa Massage Oil is a botanical blend crafted to melt away tension on contact. Its silky, lightweight formula glides effortlessly across your skin—ideal for easing tight shoulders, neck, arms, or indulging in a full-body massage. Every drop is designed to turn an ordinary evening into a five-star spa escape at home. </p>)
            }
            {
              language === "id" ? (
                <p className="text-[#757575] text-start mb-8 text-xl font-medium text-[#49301A]"> Tersedia dalam 6 pilihan aroma, jadi kamu bisa memilih sesuai mood </p>
              ) : (
                <p className="text-[#757575] text-start mb-8 text-xl font-medium text-[#49301A]"> Available in 6 signature scents—curate your personal collection to match every mood, from deep sleep to an instant midday reset. </p>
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