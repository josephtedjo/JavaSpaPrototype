import React, { use, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../LanguageContext";
import TestimonyForm from "../data/TestimonyForm";
import BG from "../assets/EndingBG.png"

const seconds = 3;


export default function ReviewPage() {
    const dialogRef = useRef(null);
    const intervalRef = useRef(null);
    const [timeLeft, setTimeLeft] = useState(seconds);
    const {language} = use(LanguageContext);

    const closeModal = () => {
        dialogRef.current?.close();
    }

    const stopTimer = () => { clearInterval(intervalRef.current)}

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
        if(timeLeft <=0) {
            closeModal();
        }
        stopTimer
    }, [timeLeft]);


    
    return (
        <div className="relative flex h-screen items-center justify-center overflow-hidden">
            <img src={BG} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
            <div className="relative z-10 h-[65vh] w-[60vh] rounded-2xl bg-[#F5DEBF] pt-6">
                <TestimonyForm onNotify={openModal}/>
            </div>

            <dialog ref={dialogRef} onClick={(i) => {
                if(i.target === dialogRef.current) {
                    dialogRef.current?.close();
                }
            }}
            className="m-auto rounded-2xl bg-[#F5DEBF] p-0 text-[#14211A] shadow-2xl backdrop:bg-black/60"
            > 
            <div className="flex flex-col">
                <h2 className="bg-[#F9D2A2] p-4 text-xl font-bold">{language === "en" ? "Thank you for your testimony!" : "Terima kasih atas testimoninya!"}</h2>
                <button onClick={() => {dialogRef.current?.close();}} className="rounded-md bg-white border-2 border-[#14211A] p-2 m-3 text-sm font-semibold">{language === "id" ? "Tutup" : "Close"} ({timeLeft})</button>
            </div>
            </dialog>
        </div>
    );
}