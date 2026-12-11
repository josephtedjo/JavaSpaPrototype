import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { review } from "../data/data.js"


export default function CustomerReview({language}) {
    const [emblaRef, emblaApi] = useEmblaCarousel(
            { align: "start" },
            []
    );

    return (
        <div className="overflow-hidden">
            <div ref={emblaRef} className=" mx-12 max-w-4xl">
                <div  className="flex gap-10">
                    {review.map((item, index) => (
                        <div key={item.name} className="flex items-center">
                            <div className="w-96 h-72 rounded-xl bg-[#49301A] shadow-md" onClick={() => emblaApi?.scrollTo(index)}>
                                <div className="flex items-center gap-4">
                                    <img src={item.img} alt=""  className="w-20 h-20 bg-[#B0A8A1] rounded-full mt-6 ml-6 object-cover"/>
                                    <h3 className="text-xl mt-4 font-semibold text-[#DBB98B]">{item.name}</h3>
                                </div>
                                <p className="text-[#F5DEBF] p-6 text-lg">{language === "id" ? item.riviu : item.review}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}