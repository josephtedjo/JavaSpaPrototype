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
        <div className="flex flex-row items-center py-6 justify-center gap-8">
            <img src={logo} alt="" className="w-64 mb-16 mt-8 ml-4"/>
            <div className="flex flex-col gap-4 items-center justify-center">
                <ContactInfo 
                    icon={<Phone className="h-5 w-5 text-gray-600 mr-4" />}
                    text="+62 878-9074-7852"
                    href={Links.Whatsapp}
                    target="_blank"
                    />
                <ContactInfo 
                    icon={<Mail className="h-5 w-5 text-gray-600 mr-4" />}
                    text="info@javaspa.co.id"
                    href={Links.Mail}
                    target="_blank"
                    />
                <ContactInfo
                    icon={<MapPin className="h-5 w-5 text-gray-600 mr-4" />}
                    text={`Jalan Raya Kaligawe KM 3 No 93, Muktiharjo Lor, Genuk, Kota Semarang, Jawa Tengah, 50111`}
                    href={Links.Maps}
                    />
            </div>
            <div className="flex flex-col pt-4 pb-4">
                <p className="text-[#4930A1] font-semibold">Find us at</p>
                <div className="flex flex-row mb-8 mt-6">
                    <div className="flex items-center gap-7">
                        <a
                          href={Links.Instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="JavaSpa Instagram"
                          className="text-gray-600 transition-colors hover:text-[#404A15]"
                        >
                        <SiInstagram className="h-7 w-7" />
                        </a>
                        <a
                          href={Links.Shopee}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="JavaSpa Shopee"
                          className="text-gray-600 transition-colors hover:text-[#404A15]"
                        >
                        <SiShopee className="h-6 w-6" />
                        </a>
  </div>                </div>
                <p className="text-center text-gray-600">
                    © {new Date().getFullYear()} JavaSpa. All rights reserved.
                </p>
                <p className="text-xs text-gray-500">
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

