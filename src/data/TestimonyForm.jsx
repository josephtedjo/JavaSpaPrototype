import React, { useState, useContext } from "react";
import { LanguageContext } from "../LanguageContext";
import CustomButton from "../components/CustomButton";
import StarRating from "./StarRating";

const FORM = import.meta.env.VITE_FORM_URL;

const ENTRY = {
    name: import.meta.env.VITE_ENTRY_NAME,
    age: import.meta.env.VITE_ENTRY_AGE,
    rate: import.meta.env.VITE_ENTRY_RATE,
    testimony: import.meta.env.VITE_ENTRY_TESTIMONY,
}

export default function TestimonyForm({ onNotify }) {
    const [value, setValue] = useState({ name: "", age: "", rate: "", testimony: "" });
    const [status, setStatus] = useState("idle");
    const { language } = useContext(LanguageContext);


    const handleChange = (e) => {
        setValue({ ...value, [e.target.name]: e.target.value });
    }
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        const body = new FormData();
        body.append(ENTRY.name, value.name);
        body.append(ENTRY.age, value.age);
        body.append(ENTRY.rate, value.rate);
        body.append(ENTRY.testimony, value.testimony);

        try{
            await fetch(FORM, {
                method: "POST",
                body,
                mode: "no-cors",
            });
            setStatus('sent');
            setValue({ name: "", age: "",rate: "", testimony: "" });
            onNotify?.(message.sent);
        }
        catch {
            setStatus("error");
        }
    }

    const message = {
    id: {
        sending: "Mengirim...",
        sent: "Terima kasih! Testimoni kamu sudah terkirim.",
        error: "Terjadi kesalahan. Coba lagi.",
        },
    en: {
        sending: "Sending...",
        sent: "Thank you! Your testimonial was sent.",
        error: "Something went wrong. Please try again.",
        },
    };

    const text = message[language];


    return (
        <div className="flex min-h-screen w-full justify-center">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full px-10">
                <label htmlFor="rate" className="font-semibold text-[#14211A]">{language === "id" ? "Penilaian" : "Rate"}</label>
                <StarRating rate={value.rate} onChange={(n) => setValue({ ...value, rate: n })}/>

                <label htmlFor="name" className="font-semibold text-[#14211A]">{language === "id" ? "Nama" : "Name"}</label>
                <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={value.name} 
                    onChange={handleChange}
                    placeholder="Ageng Sudarma"
                    required
                    className="rounded-lg border border-[#49301A]/30 bg-transparent px-4 py-3 bg-white text-black"
                />

                <label htmlFor="age" className="font-semibold text-[#14211A]">{language === "id" ? "Usia" : "Age"}</label>
                <input 
                    type="text" 
                    id="age" 
                    name="age" 
                    value={value.age} 
                    onChange={handleChange}
                    placeholder="45"
                    required
                    className="rounded-lg border border-[#49301A]/30 bg-transparent px-4 py-3 bg-white text-black"
                />
                <label htmlFor="testimony" className="font-semibold text-[#14211A]">{language === "id" ? "Testimoni" : "Testimony"}</label>
                <textarea 
                    id="testimony" 
                    name="testimony" 
                    value={value.testimony} 
                    onChange={handleChange}
                    placeholder="Apa yang ada di pikiran anda?"
                    required
                    className="rounded-lg border border-[#49301A]/30 bg-transparent px-4 py-3 mb-10 bg-white text-black"
                />
            <CustomButton type="submit" disabled={ status === "Sending"} className="rounded-lg bg-[#414D17] px-6 py-3 font-semibold text-[#F5DEBF]" title={language === "id" ? "Kirim" : "Submit"}/>
            </form>
 
        </div>
   )
}