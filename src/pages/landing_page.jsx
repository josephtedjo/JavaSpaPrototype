import HeroImage from "../assets/[JavaSpa] Cover Landing Page.png"
import WhiteLogo from "../assets/JavaSpa Logo Putih.png"
import {Links} from "../data/data.js"
import MockupCarousel from "../components/MockupCarousel.jsx";
import CustomButton from "../components/CustomButton.jsx";
import Stats from "../components/Stats.jsx";
import { LanguageContext } from "../LanguageContext.jsx";
import { useContext } from "react";
import VariantContainer from "../components/VariantContainer.jsx";
import BGVariant from "../assets/ReviewBG.png";
import CustomerReview from "../components/CustomerReview.jsx";
import CustomFooter from "../components/CustomFooter.jsx";
import { SiShopee } from "@icons-pack/react-simple-icons";
import { mockup } from "../data/data.js";


export default function LandingPageCopy(){

      const {language} = useContext(LanguageContext);
  

    return (
      <>
      {/* Hero Section */}

      <div className="relative">
      <div className="relative flex h-[480px] md:h-[680px] lg:h-[800px]">
        <img
          src={HeroImage}
          alt="JavaSpa Hero"
          className="w-full h-full object-cover object-[70%_center] md:object-center"
        />
        <div className="absolute top-[150px] md:top-[250px] lg:top-[270px] left-4 md:left-8 w-[220px] sm:w-[260px] md:w-[360px] lg:w-[450px] z-10">
            <img src={WhiteLogo} alt="JavaSpa Logo" className="w-full h-auto" />
            <p className="text-white pt-2 pl-1 md:pl-4 text-xs sm:text-sm md:text-base lg:text-lg drop-shadow">{language === "id" ? "Ritual perawatan turun-temurun" : "Timeless care rituals, passed down through generations"}</p>
            <CustomButton title={language === "id" ? "Lihat Produk" : "See Products"} className="ml-1 md:ml-4 mt-3 md:mt-4 text-xs sm:text-sm md:text-base" to={"/product"}/>
        </div>
        {/* Left Gradient Overlay */}
        <div className="absolute inset-y-0 left-0 w-4/5 md:w-1/2 lg:w-1/4 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      </div>
      {/*Bottom Gradient Overlay */}  
      <div className="pointer-events-none absolute top-[300px] md:top-[600px] lg:top-[460px] left-0 w-full h-[460px] md:h-[300px] lg:h-[800px] bg-[linear-gradient(to_bottom,transparent_12%,black_30%,black_45%,transparent_58%)]" />
      <MockupCarousel />
      <div className="text-black">
      </div>
    </div>

    {/* About Javaspa */}

      <div id="about" className="relative z-10 mt-10 md:mt-14 lg:mt-16 top-20 md:top-28 lg:top-36 items-center justify-center flex flex-col mb-16 md:mb-20 lg:mb-24 px-4 md:px-8 lg:px-0">
        <h1 className="text-3xl md:text-5xl lg:text-6xl text-center mb-6 md:mb-10 lg:mb-15 text-[#49301A]">{language === "id" ? "Tentang JavaSpa" : "About JavaSpa"}</h1>
        <p className="text-base md:text-lg lg:text-xl w-full md:w-4/5 lg:w-2/3 mr-0 lg:mr-14 text-center mb-8 md:mb-10 lg:mb-12 text-[#49301A]"> {language === "id" ? "JavaSpa adalah body care modern Indonesia yang lahir dari warisan kecantikan Jawa. Kami percaya perawatan diri bukan sekadar rutinitas, melainkan ritual kecil yang menenangkan, dan sudah dijaga dari generasi ke generasi lewat sentuhan, aroma bunga, dan bahan alami." : "JavaSpa is a modern Indonesian body care brand born from timeless Javanese beauty traditions. We believe that self-care should never feel like a chore—it is a sacred, restorative ritual passed down through generations through healing touch, captivating floral aromas, and pure botanical ingredients."}</p>
        <CustomButton title={language === "id" ? "Selengkapnya" : "Read More"} className={"items-center"} to={"/about"}/>
      </div>

      {/* Stats */}

      <div className="relative mt-28 md:mt-48 lg:mt-64 mx-4 md:mx-12 lg:mx-30">
        <div className="bg-[#49301A] rounded-xl w-full">
          <div className="flex flex-col md:flex-row px-6 md:px-12 lg:px-20 py-6 md:py-6 lg:py-6 gap-8 md:gap-12 lg:gap-16 items-center justify-center"> 
            <Stats end={100} duration={1000} suffix={"%"} label={language === "id" ? "Produk" : "Natural"} labelSpan={language === "id" ? "Alami" : "Product"}/>
            <Stats end={100} duration={1000} suffix={""} label={language === "id" ? "Ulasan" : "Customer"} labelSpan={language === "id" ? "Pelanggan" : "Reviews"}/>
            <Stats end={600} duration={1000} suffix={"+"} label={language === "id" ? "Botol" : "Bottles"} labelSpan={language === "id" ? "Terjual" : "Sold"}/>
          </div>
        </div>
      </div>

      {/* Variant  */}

      <div id="products" className={"relative mt-8 md:mt-10 lg:mt-12 pt-8 md:pt-10 lg:pt-12 mx-4 md:mx-10 lg:mx-18 pb-12 md:pb-16 lg:pb-20"}>
        <h1 className="text-3xl md:text-5xl lg:text-6xl text-center text-[#49301A] mb-8 md:mb-12 lg:mb-15">Massage Oil</h1>
        <div className="flex flex-col lg:flex-row gap-8 md:gap-10 lg:gap-12 items-center lg:items-stretch">
          <div className="w-full md:w-3/4 lg:w-[650px] shrink-0">
            <VariantContainer />
          </div>
          <div className="flex flex-col self-center w-full">
            <h4 className={`text-2xl md:text-4xl lg:text-6xl text-center lg:text-start text-[#49301A] mb-6 md:mb-10 lg:mb-14 ${language === "id" ? "mt-0 lg:-mt-30" : "mt-0 lg:-mt-17"}`}>{language === "id" ? "Tersedia Untuk Berbagai Macam Varian Aroma" : "Available In Many Scents"}</h4>
            {language === "id" ?
                  (<p className="text-center lg:text-start mb-8 md:mb-12 lg:mb-20 text-base md:text-lg lg:text-xl text-[#49301A]"> JavaSpa Massage Oil adalah minyak pijat bernuansa alami yang terinspirasi dari warisan kecantikan Jawa. Teksturnya lembut dan mudah meluncur di kulit, cocok untuk memijat bahu, leher, lengan, atau seluruh tubuh. Setiap tetesnya dirancang untuk mengubah rutinitas harian menjadi ritual kecil yang menenangkan. </p>) :
                  (<p className="text-center lg:text-start mb-8 md:mb-12 lg:mb-20 text-base md:text-lg lg:text-xl text-[#49301A]"> Inspired by royal Javanese wellness traditions, JavaSpa Massage Oil is a botanical blend crafted to melt away tension on contact. Its silky, lightweight formula glides effortlessly across your skin—ideal for easing tight shoulders, neck, arms, or indulging in a full-body massage. Every drop is designed to turn an ordinary evening into a five-star spa escape at home. </p>)
            }
            {
              language === "id" ? (
                <p className="text-center lg:text-start mb-6 md:mb-7 lg:mb-8 text-base md:text-lg lg:text-xl font-medium text-[#49301A]"> Tersedia dalam 6 pilihan aroma, jadi kamu bisa memilih sesuai mood </p>
              ) : (
                <p className="text-center lg:text-start mb-6 md:mb-7 lg:mb-8 text-base md:text-lg lg:text-xl font-medium text-[#49301A]"> Available in 6 signature scents—curate your personal collection to match every mood, from deep sleep to an instant midday reset. </p>
              )
            }
            <div className="flex justify-center lg:justify-start w-full">
              <CustomButton title={language === "id" ? "Lihat Varian Aroma" : "See Variant Aroma"} className={"w-fit"} to={"/product"}/>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
<div id="reviews" className="relative overflow-hidden">
  {/* Background Image fills whatever height the content needs */}
  <img
    src={BGVariant}
    alt=""
    className="absolute inset-0 w-full h-full object-cover md:object-fill object-center"
  />

  {/* Content sits in normal flow and pushes the section height naturally */}
  <div className="relative z-10 w-full px-4 md:px-10 lg:px-16 py-12 md:py-16 lg:py-24">
    <h1 className="text-3xl md:text-5xl lg:text-6xl text-center text-[#F5DEBF] mb-2">
      {language === "id"
        ? "Apa Kata Mereka Tentang JavaSpa?"
        : "What They Say About JavaSpa?"}
    </h1>
    <p className="text-white text-center text-base md:text-lg lg:text-xl mb-10 md:mb-14 lg:mb-16">
      {language === "id"
        ? "Customer sudah mencoba produk kami dan sudah terbukti hasilnya."
        : "Experienced by our community—loved for the results."}
    </p>

    <CustomerReview language={language} />

    <div className="w-full flex items-center justify-center mt-8 md:mt-10">
      <CustomButton
        title={language === "id" ? "Cari kami disini" : "Find Us Here"}
        className="w-fit bg-[#EE4D2D] hover:scale-105 duration-200 hover:bg-[#f06f52]"
        icon={<SiShopee className="w-5 h-5 md:w-6 md:h-6" />}
        target="_blank"
        href={Links.Shopee}
      />
    </div>
  </div>
</div>
      {/* Ending */}
<div className="relative">
        <div className="flex">
          <img src={mockup[7].img} alt="" className="h-[380px] md:h-[460px] lg:h-[550px] w-full object-cover"/>
          <div className="absolute bg-black/50 z-10 inset-0"></div>
          <div className="absolute z-10 inset-0 flex flex-col items-center justify-center px-4 md:px-8 lg:px-0">
            {language === "id" ? (
              <h1 className="text-4xl md:text-5xl lg:text-7xl text-center mb-4 md:mb-5 lg:mb-4 text-[#F5DEBF]">Siap Merasakan <br /> Kenikmatan JavaSpa?</h1>
            ) : (
              <h1 className="text-4xl md:text-5xl lg:text-7xl text-center mb-4 md:mb-5 lg:mb-4 text-[#F5DEBF]">Ready to <br /> Experience JavaSpa?</h1>
            )}
            <CustomButton title={language === "id" ? "Belanja Sekarang" : "Shop Now"} className={"w-fit"} href={Links.Shopee} target="_blank"/>
          </div>
        </div>
      </div>
      
</>
    )
}