import React from "react";
import logo from "../assets/logoJavaSpa.png"
import CustomButton from "./CustomButton";
import { useContext } from "react";
import { Link } from 'react-router-dom';
import { LanguageContext } from "../LanguageContext";
import { PathContext } from "../PathContext";
import {PhoneIcon} from "lucide-react";

export default function Navbar(){

    const {language, setLanguage} = useContext(LanguageContext);
    const {path, setPath} = useContext(PathContext);

    return (
        <div className="bg-[#F5DEBF] z-50 fixed top-4 left-1/2 -translate-x-1/2 px-6 py-5 rounded-2xl shadow-lg w-fit">
            <nav className="flex items-center justify-between">
                <Link to={"/"}><img src={logo} alt="Logo" className="mr-16 w-17 cursor-pointer" onClick={() => {setPath("/") }}/></Link>
                <ol className="flex items-center gap-12 mr-12">
                    <li className={`font-medium text-[#16341C] cursor-pointer ml-12 hover:underline hover:decoration-[#404A15] hover:decoration-2 transition-all `}>
                        <Link to={"/"} onClick={() => {setPath("/") }}>
                            {language === "id" ? "Beranda" : "Home"}
                        </Link>
                    </li>
                    <li className={`font-medium text-[#16341C] align-center cursor-pointer hover:underline hover:decoration-[#404A15] hover:decoration-2 transition-all `}>
                        <Link to={"/about"} onClick={() => {setPath("/about") }}>
                            {language === "id" ? "Tentang" : "About"}
                        </Link>
                    </li>
                    <li className={`font-medium text-[#16341C] cursor-pointer hover:underline hover:decoration-[#404A15] hover:decoration-2 transition-all `}>
                        <Link to={"/product"} onClick={() => {setPath("/product") }}>
                            {language === "id" ? "Produk" : "Products"}
                        </Link>
                    </li>
                    <li className={`font-medium text-[#16341C] cursor-pointer hover:underline hover:decoration-[#404A15] hover:decoration-2 transition-all `}>
                        <Link to={"/reviews"} onClick={() => {setPath("/reviews") }}>
                            {language === "id" ? "Ulasan" : "Reviews"}
                        </Link>
                    </li>
                </ol>
                <CustomButton icon={<PhoneIcon size={18}/>} title={language === "id" ? "Hubungi Kami" : "Contact Us"} className={`mr-4 cursor-pointer text-center ${language === "id" ? "w-60" : "w-58"}`} href={"https://wa.me/6287890747852"} target="_blank"/>
                <select value={language} name="Bahasa" id="" className="bg-transparent rounded-lg px-2 py-1 text-[#1A2417] font-medium" onChange={e => setLanguage(e.target.value)}>
                    <option value="id">ID</option>
                    <option value="en">EN</option>
                </select>
            </nav>
        </div>
    )
}