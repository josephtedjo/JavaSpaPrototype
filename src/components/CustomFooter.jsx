import React from "react";
import logo from "../assets/logoJavaSpa.png"
import { Phone, Mail, MapPin} from "lucide-react"
import { SiInstagram, SiShopee } from "@icons-pack/react-simple-icons";
import { Links } from "../data/data.js";

function ContactInfo({ icon, text, href, ...props }) {
    return (
        <div className="flex flex-row w-2/3" {...props}>
            <a href={href} className="hover:text-[#404A15] cursor-pointer ">{icon}</a>
            <a href={href} className="hover:text-[#404A15] cursor-pointer text-[#49301A] transition-colors">{text}</a>
        </div>
    )
}

export default function CustomFooter() {
    return (
 <div className="flex flex-col lg:flex-row items-center py-6 md:py-8 lg:py-6 px-4 md:px-8 lg:px-0 justify-center gap-8 md:gap-10 lg:gap-8">
            <img src={logo} alt="" className="w-40 md:w-52 lg:w-64 mb-2 md:mb-4 lg:mb-16 mt-2 md:mt-4 lg:mt-8 ml-0 lg:ml-4"/>
            <div className="flex flex-col gap-3 md:gap-4 lg:gap-4 items-center justify-center w-full lg:w-auto max-w-md lg:max-w-none">
                <ContactInfo 
                    icon={<Phone className="h-4 w-4 md:h-5 md:w-5 text-gray-600 mr-3 md:mr-4 shrink-0" />}
                    text="+62 878-9074-7852"
                    href={Links.Whatsapp}
                    target="_blank"
                    />
                <ContactInfo 
                    icon={<Mail className="h-4 w-4 md:h-5 md:w-5 text-gray-600 mr-3 md:mr-4 shrink-0" />}
                    text="info@javaspa.co.id"
                    href={Links.Mail}
                    target="_blank"
                    />
                <ContactInfo
                    icon={<MapPin className="h-4 w-4 md:h-5 md:w-5 text-gray-600 mr-3 md:mr-4 shrink-0" />}
                    text={`Jalan Raya Kaligawe KM 3 No 93, Muktiharjo Lor, Genuk, Kota Semarang, Jawa Tengah, 50111`}
                    href={Links.Maps}
                    />
            </div>
            <div className="flex flex-col items-center lg:items-start pt-2 md:pt-4 lg:pt-4 pb-4">
                <p className="text-[#4930A1] font-semibold text-sm md:text-base lg:text-base">Find us at</p>
                <div className="flex flex-row mb-6 md:mb-8 lg:mb-8 mt-4 md:mt-6 lg:mt-6">
                    <div className="flex items-center gap-6 md:gap-7 lg:gap-7">
                        <a
                          href={Links.Instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="JavaSpa Instagram"
                          className="text-gray-600 transition-colors hover:text-[#404A15]"
                        >
                        <SiInstagram className="h-6 w-6 md:h-7 md:w-7 lg:h-7 lg:w-7" />
                        </a>
                        <a
                          href={Links.Shopee}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="JavaSpa Shopee"
                          className="text-gray-600 transition-colors hover:text-[#404A15]"
                        >
                        <SiShopee className="h-5 w-5 md:h-6 md:w-6 lg:h-6 lg:w-6" />
                        </a>
                    </div>
                </div>
                <p className="text-center lg:text-left text-gray-600 text-sm md:text-base lg:text-base">
                    © {new Date().getFullYear()} JavaSpa. All rights reserved.
                </p>
                <p className="text-xs text-gray-500 text-center lg:text-left mt-1">
                    Designed & built by{" "}
                        <a
                            href="https://www.linkedin.com/in/josephtedjo/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline-offset-4 hover:text-[#404A15] hover:underline"
                        >
                            Joseph Tedjo
                        </a>
                </p>
            </div>
        </div>
    );
}

