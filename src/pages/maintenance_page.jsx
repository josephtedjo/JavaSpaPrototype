import React, { useContext, useEffect } from "react";
import { LanguageContext } from "../LanguageContext";
import logo from "../assets/logoJavaSpa.png"


export default function MaintenancePage() {

    const {language} = useContext(LanguageContext);

    return (
        <div className="flex flex-col absolute mx-auto top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <img src={logo} alt="" className="relative opacity-40 w-60 self-center mb-4" />
            <h1 className="text-center text-3xl">{language === "en" ? "Under Maintenance" : "Dalam Perbaikan"}</h1>
            <p className="text-center font-light text-gray-500"> {language === "en" ? "We are preparing something special for you." : "Kami sedang menyiapkan sesuatu yang istimewa untuk Anda."} </p>
        </div>
    )
}