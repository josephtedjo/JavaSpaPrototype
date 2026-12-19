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

        try {
            await fetch(FORM, {
                method: "POST",
                body,
                mode: "no-cors",
            });
            setStatus("sent");
            setValue({ name: "", age: "", rate: "", testimony: "" });
            onNotify?.(text.sent);
        } catch {
            setStatus("error");
            onNotify?.(text.error);
        }
    }

    return (
        <div className="flex w-full justify-center px-4 md:px-8 lg:px-0 py-6 md:py-10 pb-24 md:pb-10">
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 md:gap-4 w-full max-w-md md:max-w-lg lg:max-w-xl px-4 md:px-8 lg:px-10"
            >
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="rate" className="font-semibold text-sm md:text-base text-[#14211A]">
                        {language === "id" ? "Penilaian" : "Rate"}
                    </label>
                    <StarRating rate={value.rate} onChange={(n) => setValue({ ...value, rate: n })} />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="font-semibold text-sm md:text-base text-[#14211A]">
                        {language === "id" ? "Nama" : "Name"}
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={value.name}
                        onChange={handleChange}
                        placeholder="Ageng Sudarma"
                        required
                        className="w-full rounded-lg border border-[#49301A]/30 px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base bg-white text-black"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="age" className="font-semibold text-sm md:text-base text-[#14211A]">
                        {language === "id" ? "Usia" : "Age"}
                    </label>
                    <input
                        type="text"
                        id="age"
                        name="age"
                        value={value.age}
                        onChange={handleChange}
                        placeholder="45"
                        required
                        className="w-full rounded-lg border border-[#49301A]/30 px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base bg-white text-black"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="testimony" className="font-semibold text-sm md:text-base text-[#14211A]">
                        {language === "id" ? "Testimoni" : "Testimony"}
                    </label>
                    <textarea
                        id="testimony"
                        name="testimony"
                        rows={4}
                        value={value.testimony}
                        onChange={handleChange}
                        placeholder={language === "id" ? "Bagaimana pengalaman anda dengan produk JavaSpa?" : "How was your experience with JavaSpa product?"}
                        required
                        className="w-full rounded-lg border border-[#49301A]/30 px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base bg-white text-black resize-y"
                    />
                </div>

                <CustomButton
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full mt-4 md:mt-6 rounded-lg bg-[#414D17] px-6 py-3 text-sm md:text-base font-semibold text-[#F5DEBF] disabled:opacity-60"
                    title={status === "sending" ? text.sending : language === "id" ? "Kirim" : "Submit"}
                />
            </form>
        </div>
    );
}