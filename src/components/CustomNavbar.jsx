import React, { useContext } from "react";
import logo from "../assets/logoJavaSpa.png";
import CustomButton from "./CustomButton";
import { Link } from "react-router-dom";
import { LanguageContext } from "../LanguageContext";
import { PathContext } from "../PathContext";
import { Links } from "../data/data";
import { Home, Info, Droplets, MessageSquareQuote, PhoneIcon } from "lucide-react";

export default function Navbar() {
  const { language, setLanguage } = useContext(LanguageContext);
  const { currentPath } = useContext(PathContext);

  const navItems = [
    { to: "/", label: language === "id" ? "Beranda" : "Home", icon: Home },
    { to: "/about", label: language === "id" ? "Tentang" : "About", icon: Info },
    { to: "/product", label: language === "id" ? "Produk" : "Products", icon: Droplets },
    { to: "/reviews", label: language === "id" ? "Ulasan" : "Reviews", icon: MessageSquareQuote },
  ];

  return (
    <>
      {/* Top Navbar */}
      <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav className="pointer-events-auto bg-[#F5DEBF] rounded-2xl shadow-lg px-4 md:px-6 lg:px-8 py-2.5 md:py-3 flex items-center justify-between gap-4 md:gap-6 lg:gap-8 w-full md:w-auto lg:w-[900px] max-w-5xl">
          <Link to="/" className="shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="w-12 md:w-14 lg:w-16 cursor-pointer"
            />
          </Link>

          {/* Desktop / Tablet Links */}
          <ol className="hidden md:flex items-center gap-4 lg:gap-8">
            {navItems.map((item) => (
              <li
                key={item.to}
                className={`font-medium text-[#16341C] text-sm lg:text-base cursor-pointer whitespace-nowrap hover:underline hover:decoration-[#404A15] hover:decoration-2 transition-all ${
                  currentPath?.toLowerCase() === item.to ? "underline decoration-[#404A15] decoration-2" : ""
                }`}
              >
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ol>

          <div className="flex items-center gap-2 shrink-0">
            <CustomButton
              icon={<PhoneIcon size={16} className="shrink-0" />}
              title={language === "id" ? "Hubungi Kami" : "Contact Us"}
              className="whitespace-nowrap text-xs md:text-sm lg:text-base px-3 md:px-4 py-1.5 md:py-2"
              href={Links.Whatsapp}
              target="_blank"
            />

            <select
              value={language}
              name="Bahasa"
              aria-label="Select language"
              className="bg-transparent rounded-lg px-1 py-1 text-xs md:text-sm lg:text-base text-[#1A2417] font-medium cursor-pointer shrink-0"
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="id">ID</option>
              <option value="en">EN</option>
            </select>
          </div>
        </nav>
      </div>

      {/* Mobile Bottom Navbar */}
      <nav className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-md z-50 bg-[#F5DEBF] rounded-2xl shadow-lg border border-[#49301A]/10 px-2 py-2">
        <ol className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath?.toLowerCase() === item.to;

            return (
              <li key={item.to} className="flex-1">
                <Link
                  to={item.to}
                  className={`flex flex-col items-center gap-1 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? "text-[#16341C] bg-[#49301A]/10"
                      : "text-[#16341C]/70 hover:text-[#16341C]"
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}