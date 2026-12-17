import React, { use, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../LanguageContext";
import TestimonyForm from "../data/TestimonyForm";
import BG from "../assets/EndingBG.png";

const seconds = 3;

export default function ReviewPage() {
    const dialogRef = useRef(null);
    const intervalRef = useRef(null);
    const [timeLeft, setTimeLeft] = useState(seconds);
    const { language } = use(LanguageContext);

    const stopTimer = () => {
        clearInterval(intervalRef.current);
    };

    const closeModal = () => {
        stopTimer();
        dialogRef.current?.close();
    };

    const openModal = () => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (!dialog.open) dialog.showModal();

        stopTimer();
        setTimeLeft(seconds);
        intervalRef.current = setInterval(() => {
            setTimeLeft((t) => t - 1);
        }, 1000);
    };

    useEffect(() => {
        if (timeLeft <= 0) {
            closeModal();
        }
    }, [timeLeft]);

    useEffect(() => {
        return () => stopTimer();
    }, []);

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center px-4 md:px-8 pt-24 pb-28 md:pt-28 md:pb-12">
            <img
                src={BG}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="relative z-10 w-full max-w-md md:max-w-lg lg:max-w-xl rounded-2xl bg-[#F5DEBF] shadow-xl pt-6 pb-2 md:pt-8 md:pb-4">
                <TestimonyForm onNotify={openModal} />
            </div>

            <dialog
                ref={dialogRef}
                onClick={(i) => {
                    if (i.target === dialogRef.current) {
                        closeModal();
                    }
                }}
                className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-[#F5DEBF] p-0 text-[#14211A] shadow-2xl backdrop:bg-black/60"
            >
                <div className="flex flex-col">
                    <h2 className="bg-[#F9D2A2] px-4 py-3 md:px-6 md:py-4 text-lg md:text-xl font-bold text-center">
                        {language === "en"
                            ? "Thank you for your testimony!"
                            : "Terima kasih atas testimoninya!"}
                    </h2>
                    <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-md bg-white border-2 border-[#14211A] px-4 py-2 m-3 md:m-4 text-sm md:text-base font-semibold cursor-pointer hover:bg-[#14211A]/5 transition-colors"
                    >
                        {language === "id" ? "Tutup" : "Close"} ({timeLeft})
                    </button>
                </div>
            </dialog>
        </div>
    );
}