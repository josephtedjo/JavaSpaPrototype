import React from "react";
import Counter from "../data/Counter";

export default function Stats({end, duration, suffix, label, labelSpan,  className = null}) {
    return (
<section>
            <div className="flex flex-row items-center py-[clamp(1rem,2vw,2rem)]">
                <h3 className="text-[clamp(2.5rem,6vw,6rem)] font-bold text-[#F4E3D0]">
                    <Counter end={end} duration={duration} />
            </h3>
                <h3 className={`font-['Adobe_Garamond_Pro', serif] font-bold ${suffix === "+" ? "relative -top-[clamp(0.75rem,1.5vw,1.5rem)] text-[clamp(1.5rem,3vw,3rem)] text-[#DBB98B]" : "text-[clamp(2.5rem,6vw,6rem)] text-[#F4E3D0]"}`}>
                    {suffix}
                </h3>
                <div className="flex flex-col ml-2">
                    <h5 className={`text-[clamp(0.875rem,1.5vw,1.5rem)] font-medium text-[#F4E3D0] ${className}`}>{label}</h5>
                    <h5 className={`text-[clamp(0.875rem,1.5vw,1.5rem)] font-medium text-[#F4E3D0] ${className}`}>{labelSpan}</h5>
                </div>
            </div>
        </section>    );
};

