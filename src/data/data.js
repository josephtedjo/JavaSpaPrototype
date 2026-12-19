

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

  const promodules = import.meta.glob("../assets/Post*.png", {
  eager: true,
  import: 'default',
})


export const products = Object.entries(promodules)
  .filter(([path]) => /Post\d+\.png$/.test(path))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, img], index) => ({
    id: index + 1,
    img,
  }));


  export const variantStr = [
    "Lemongrass",
    "Sakura",
    "Frangipani",
    "Greentea",
    "Jasmine",
    "Lavender"
  ]

    export const variantHex = [
    "#5C6B29",
    "#9E5566",
    "#B57C34",
    "#3E634D",
    "#8A6F52",
    "#6A5A82"
  ]



export const variantProduct = products.map((image ,i) => {
  return {
    ...image,
    name: variantStr[i],
    hex: variantHex[i],
  }
})


export const Links = {
  Shopee: "https://s.shopee.co.id/9fN95dYp7s?share_channel_code=1",
  Instagram: "https://www.instagram.com/javaspa.official?gwpx=czJrcnZ4bDNhNzZ5",
  Whatsapp: "https://wa.me/6287890747852",
  Maps: "https://www.google.com/maps/place/dragon+prima+farma/data=!4m2!3m1!1s0x2e70f3210a148b45:0xf98eb98bf75f392b?sa=X&ved=1t:242&ictx=111",
  Mail: "mailto:info@javaspa.co.id"
}
 

