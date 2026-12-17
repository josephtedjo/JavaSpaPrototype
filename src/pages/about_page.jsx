import React, { useContext } from "react";
import { LanguageContext } from "../LanguageContext";
import HeroImage from "../assets/JavaSpa6.png";
import CustomButton from "../components/CustomButton";
import { mockup } from "../data/data";

export default function AboutPage() {

    const { language } = useContext(LanguageContext);
    return (
        <>
<div className="relative h-[800px]">
  <img src={mockup[4].img} className="w-full h-[700px] object-cover" />

  {/* dark overlay + text */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-transparent ">
    <div className="absolute top-[250px] left-8 w-full z-10">
      <h1 className="text-7xl translate-y-10 text-white text-center">
        {language === "id" ? "Cerita kami" : "The Story"}
      </h1>
      <p className="text-lg translate-y-10 text-white text-center">
        {language === "id"
          ? "Temukan JavaSpa: Dimana Impian Rambut Menjadi Kenyataan"
          : "Discover JavaSpa: Where Hair Dreams Become Reality"}
      </p>
    </div>
  </div>

  {/* fade, on top of everything, pinned to the image's bottom edge */}
  <div className="absolute top-[460px] left-0 w-full h-[500px] bg-[linear-gradient(to_bottom,transparent_12%,black_30%,black_45%,transparent_58%)] mb-12" />
</div>

<div className="flex flex-col relative mx-18 my-12 items-center justify-center">
  <h2 className="text-6xl mb-12 pt-24">{language === "id" ? "Cerita Kami" : "Our Story"}</h2>
  <p className="mx-8 text-center mb-8">
    {language === "id"
      ? "JavaSpa adalah body care modern Indonesia yang lahir dari warisan kecantikan Jawa. Kami percaya perawatan diri bukan sekadar rutinitas, melainkan ritual kecil yang menenangkan, dan sudah dijaga dari generasi ke generasi lewat sentuhan, aroma bunga, dan bahan alami."
      : "Born from Javanese beauty heritage, JavaSpa brings modern Indonesian body care into your daily life. We believe self-care isn't just another routine—it’s a calming ritual handed down through generations, crafted with gentle touch, floral aromatics, and natural ingredients."}
  </p>
    <p className="mx-8 text-center mb-8">
    {language === "id"
      ? "Sejak dulu, perempuan Jawa merawat tubuh dengan sabar lewat pijat, ramuan alami, dan wangi bunga. Bukan untuk tampil sempurna, tapi untuk merasa utuh. Tradisi itulah yang kami bawa ke gaya hidup hari ini: lebih praktis, lebih terjangkau, dan nyaman dinikmati di rumah."
      : "Through the ages, Javanese women nurtured themselves with unhurried care—blending traditional massage, natural ingredients, and floral aromas. Not to achieve perfection, but to feel truly whole. We bring that timeless ritual into today's lifestyle: practical, accessible, and made to be savored at home."}
  </p>
  <p className="mx-8 text-center mb-8">
    {language === "id"
      ? "sentuhan, aroma bunga, dan bahan alami.Semua produk JavaSpa berupa massage oil dengan enam pilihan aroma. Setiap aromanya dibuat untuk menemani momen yang berbeda, entah untuk menutup hari yang panjang, mengendurkan bahu yang tegang, atau sekadar memberi dirimu waktu untuk bernapas lebih dalam."
      : "...through gentle touch, floral aromatics, and natural ingredients. Every JavaSpa product is a massage oil offered in six unique scents. Each aroma is curated for a different moment—whether to unwind at the end of a long day, release tense shoulders, or simply give yourself a moment to breathe deeper."}
  </p>

</div> 

<div className="h-auto">

</div>
</>
    );
};  

