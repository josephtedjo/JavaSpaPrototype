import React from "react";
import Counter from "../data/Counter";

export default function Stats({end, duration, suffix, label, labelSpan,  className = null}) {
    return (
        <section>
            <div className="flex flex-row items-center py-8">
                <h3 className="text-8xl font-bold text-[#F4E3D0]"><Counter end={end} duration={duration} /></h3>
                <h3 className={(`font-bold ${suffix === "+" ? "relative -top-6 text-5xl text-[#DBB98B]" : "text-8xl text-[#F4E3D0]"}`)}>{suffix}</h3>
                    <div className="flex flex-col ml-2">
                        <h5 className={(`text-2xl font-medium text-[#F4E3D0] ${className}`)}>{label}</h5>
                        <h5 className={(`text-2xl font-medium text-[#F4E3D0] ${className}`)}>{labelSpan}</h5>
                    </div>
            </div>
        </section>
    );
};

