import profile1 from "../assets/profile1.png"
import profile2 from "../assets/profile2.jpeg"
import profile3 from "../assets/profile3.jpeg"
import profile4 from "../assets/profile4.jpeg"
import profile5 from "../assets/profile5.jpeg"
import profile6 from "../assets/profile6.jpeg"
import profile7 from "../assets/profile7.jpeg"

const modules = import.meta.glob("../assets/JavaSpa*.png", {
    eager: true,
    import: 'default',
})

export const mockup = Object.entries(modules)
  .filter(([path]) => /JavaSpa\d+\.png$/.test(path))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, img], index) => ({
    id: index + 1,
    img,
  }));


const varmodules = import.meta.glob("../assets/MassageOil*.png", {
  eager: true,
  import: 'default',
})

export const variant = Object.entries(varmodules)
  .filter(([path]) => /MassageOil\d+\.png$/.test(path))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, img], index) => ({
    id: index + 1,
    img,
  }));

export const review = [
  {
    img: profile1,
    name: "Alvaro Giovanni",
    review: "This oil is really amazing. The smell is very relaxing and the texture is very smooth. It also absorbs very well into the skin.",
    riviu: "Minyak ini sangat harum dan menenangkan. Teksturnya sangat halus dan menyerap dengan baik ke dalam kulit.",
  },
  {
    img: profile2,
    name: "Anjani Putrisoegandi",
    review: "I really like this product! It smells so good and feels great on my skin. Definitely a must-have!",
    riviu: "Saya sangat suka produk ini! Wanginya enak dan nyaman di kulit. Recommended!" 
  },
  {
    img: profile3,
    name: "Joseph Nathaniel",
    review: "I really love the variety of scents available. Using it before bed makes my sleep quality much better.",
    riviu: "Suka banget sama pilihan aromanya yang beragam. Dipakai sebelum tidur bikin kualitas istirahat jauh lebih nyenyak."
  },
  {
    img: profile4,
    name: "David Lim",
    review: "Practical bottle design and a genuinely soothing fragrance—you can tell the essential oil blend is thoughtfully crafted.",
    riviu: "Kemasannya praktis dan nggak gampang tumpah. Wangi rempah dan bunganya khas banget, benar-benar terasa nuansa perawatan Jawanya."
  },
  {
    img: profile5,
    name: "Lisa Kwon",
    review: "It's rare to find a massage oil whose fragrance lasts while staying subtle. JavaSpa lingers softly and makes the whole room feel cozy and calm.",
    riviu: "Biasanya susah nemu massage oil yang wanginya tahan lama tapi tetap kalem. JavaSpa ini aromanya nempel lembut dan bikin suasana kamar jadi super nyaman."
  },
  {
    img: profile6,
    name: "Jessica Ong",
    review: "IBought a bottle as a gift for my mom and she loves it—the scent is soothing rather than headache-inducing, and it leaves dry skin noticeably softer.",
    riviu: "Beli satu set buat kado ibu, ternyata beliau suka banget karena aromanya nggak bikin pusing dan kulit kering jadi terasa lebih halus."
  },
  {
    img: profile7,
    name: "Kevin Pramono",
    review: "Warms up gently on the skin during a massage, easing tight shoulders and back tension without feeling overpowering.",
    riviu: "Hangatnya pas di kulit saat dipijat, bikin otot bahu dan punggung yang kaku cepat lemas tanpa rasa panas berlebihan."
  },
]

export const Links = {
  Shopee: "https://s.shopee.co.id/9fN95dYp7s?share_channel_code=1",
  Instagram: "https://www.instagram.com/javaspa.official?gwpx=czJrcnZ4bDNhNzZ5",
  Whatsapp: "https://wa.me/6287890747852",
  Maps: "https://www.google.com/maps/place/dragon+prima+farma/data=!4m2!3m1!1s0x2e70f3210a148b45:0xf98eb98bf75f392b?sa=X&ved=1t:242&ictx=111",
  Mail: "mailto:info@javaspa.co.id"
}
 

