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


const varmodules = import.meta.glob("../assets/MassageOil*.jpeg", {
  eager: true,
  import: 'default',
})

export const variant = Object.entries(varmodules)
  .filter(([path]) => /MassageOil\d+\.jpeg$/.test(path))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, img], index) => ({
    id: index + 1,
    img,
  }));

  export const variantStr = [
    "Lemongrass",
    "Sakura",
    "Frangipant",
    "Greentea",
    "Jasmine",
    "Lavender"
  ]


export const variantProduct = variant.map((image ,i) => {
  return {
    ...image,
    name: variantStr[i],
  }
})


export const Links = {
  Shopee: "https://s.shopee.co.id/9fN95dYp7s?share_channel_code=1",
  Instagram: "https://www.instagram.com/javaspa.official?gwpx=czJrcnZ4bDNhNzZ5",
  Whatsapp: "https://wa.me/6287890747852",
  Maps: "https://www.google.com/maps/place/dragon+prima+farma/data=!4m2!3m1!1s0x2e70f3210a148b45:0xf98eb98bf75f392b?sa=X&ved=1t:242&ictx=111",
  Mail: "mailto:info@javaspa.co.id"
}
 

