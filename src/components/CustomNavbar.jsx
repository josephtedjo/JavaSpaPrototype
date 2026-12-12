import React from "react";
import logo from "../assets/logoJavaSpa.png"
import CustomButton from "./CustomButton";
import { useContext } from "react";
import { LanguageContext } from "../App";

export default function Navbar(){

    const {language, setLanguage} = useContext(LanguageContext);

    return (
        <div className="bg-[#F5DEBF] z-50 fixed top-4 left-1/2 -translate-x-1/2 px-6 py-5 rounded-2xl shadow-lg w-fit">
            <nav className="flex items-center justify-between">
                <img src={logo} alt="Logo" className="mr-16 w-17" />
                <ol className="flex items-center gap-12 mr-12">
                    <li className="font-medium text-[#16341C] cursor-pointer" onClick={()=> document.getElementById("about").scrollIntoView({behavior: "smooth"})}>{language === "id" ? "Tentang" : "About"}</li>
                    <li className="font-medium text-[#16341C] cursor-p" onClick={()=> document.getElementById("products").scrollIntoView({behavior: "smooth"})}>{language === "id" ? "Produk" : "Products"}</li>
                    <li className="font-medium text-[#16341C]" onClick={()=> document.getElementById("reviews").scrollIntoView({behavior: "smooth"})}>{language === "id" ? "Ulasan" : "Reviews"}</li>
                </ol>
                <CustomButton title={language === "id" ? "Hubungi Kami" : "Contact Us"} className={"mr-4 cursor-pointer"} href={"https://wa.me/6287890747852"} Target="_blank"/>
                <select value={language} name="Bahasa" id="" className="bg-transparent rounded-lg px-2 py-1 text-[#1A2417] font-medium" onChange={e => setLanguage(e.target.value)}>
                    <option value="id">ID</option>
                    <option value="en">EN</option>
                </select>
            </nav>
        </div>
    )
}