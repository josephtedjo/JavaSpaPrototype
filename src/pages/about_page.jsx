import React, { useContext } from "react";
import { LanguageContext } from "../LanguageContext";
import HeroImage from "../assets/JavaSpa6.png";
import CustomButton from "../components/CustomButton";
import { mockup } from "../data/data";

export default function AboutPage() {
  const { language } = useContext(LanguageContext);

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[420px] sm:h-[500px] lg:h-[580px] w-full overflow-hidden">
        {/* Centered image, nudged upward */}
        <img
          src={mockup[4].img}
          alt={language === "id" ? "Tentang JavaSpa" : "About JavaSpa"}
          className="w-full h-[320px] sm:h-[380px] lg:h-[420px] object-cover object-center -mt-6 lg:-mt-12"
        />

        {/* Dark overlay + text */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-transparent flex items-center justify-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white text-center font-medium translate-y-2 sm:translate-y-6 lg:translate-y-10 z-10">
            {language === "id" ? "Tentang JavaSpa" : "About JavaSpa"}
          </h1>
        </div>

        {/* Bottom Gradient Overlay - stays aligned with the bottom edge */}
        <div className="absolute top-[200px] sm:top-[240px] lg:top-[280px] left-0 w-full h-[220px] sm:h-[250px] lg:h-[270px] bg-[linear-gradient(to_bottom,transparent_5%,black_38%,transparent_85%)] pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="flex flex-col relative z-10 -mt-4 sm:-mt-6 lg:-mt-8 px-6 sm:px-10 md:px-14 lg:px-20 my-10 md:my-12 items-center justify-center">
        {/* Intro Paragraph */}
        <p className="max-w-4xl text-center mb-16 md:mb-24 lg:mb-28 text-lg sm:text-xl lg:text-2xl leading-relaxed mt-20">
          {language === "id"
            ? "JavaSpa adalah body care modern Indonesia yang lahir dari warisan kecantikan Jawa. Kami percaya perawatan diri bukan sekadar rutinitas, melainkan ritual kecil yang menenangkan, dan sudah dijaga dari generasi ke generasi lewat sentuhan, aroma bunga, dan bahan alami."
            : "Born from Javanese beauty heritage, JavaSpa brings modern Indonesian body care into your daily life. We believe self-care isn't just another routine—it’s a calming ritual handed down through generations, crafted with gentle touch, floral aromatics, and natural ingredients."}
        </p>

{/* Section 1: Text + Image */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-12 mb-16 md:mb-24 w-full max-w-6xl">
          <div className="w-full lg:w-[45%] flex justify-center items-center">
            <p className="text-base sm:text-lg lg:text-2xl leading-relaxed text-center lg:text-left">
              {language === "id"
                ? "Sejak dulu, perempuan Jawa merawat tubuh dengan sabar lewat pijat, ramuan alami, dan wangi bunga. Bukan untuk tampil sempurna, tapi untuk merasa utuh. Tradisi itulah yang kami bawa ke gaya hidup hari ini: lebih praktis, lebih terjangkau, dan nyaman dinikmati di rumah."
                : "Through the ages, Javanese women nurtured themselves with unhurried care—blending traditional massage, natural ingredients, and floral aromas. Not to achieve perfection, but to feel truly whole. We bring that timeless ritual into today's lifestyle: practical, accessible, and made to be savored at home."}
            </p>
          </div>
          <div className="w-full lg:w-[55%]">
            <img
              className="rounded-[20px] w-full h-auto object-cover"
              src={mockup[0].img}
              alt={language === "id" ? "Tradisi Jawa" : "Javanese heritage"}
            />
          </div>
        </div>

        {/* Section 2: Image + Text + CTA */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-16 md:mb-24 w-full max-w-6xl">
          <div className="w-full lg:w-[55%]">
            <img
              className="rounded-[20px] w-full h-auto object-cover"
              src={mockup[5].img}
              alt={language === "id" ? "Produk Massage Oil JavaSpa" : "JavaSpa Massage Oil"}
            />
          </div>

          <div className="w-full lg:w-[45%] flex flex-col items-center lg:items-start text-center lg:text-left">
            <h4 className="text-3xl sm:text-5xl mb-4 md:mb-8 leading-snug">
              {language === "id"
                ? "Sentuhan, aroma bunga, dan bahan alami."
                : "Through gentle touch, floral aromatics, and natural ingredients."}
            </h4>
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed mb-8 z-10">
              {language === "id"
                ? "Semua produk JavaSpa berupa massage oil dengan enam pilihan aroma. Setiap aromanya dibuat untuk menemani momen yang berbeda, entah untuk menutup hari yang panjang, mengendurkan bahu yang tegang, atau sekadar memberi dirimu waktu untuk bernapas lebih dalam."
                : "Every JavaSpa product is a massage oil offered in six unique scents. Each aroma is curated for a different moment—whether to unwind at the end of a long day, release tense shoulders, or simply give yourself a moment to breathe deeper."}
            </p>
            <div>
              <CustomButton
                title={language === "id" ? "Lihat Produk" : "See Products"}
                to={"/product"}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="h-auto" />
    </>
  );
}