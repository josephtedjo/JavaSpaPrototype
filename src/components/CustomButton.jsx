import React from "react";
import { Link, useNavigate } from 'react-router-dom';
import { twMerge } from "tailwind-merge";

export default function CustomButton({title, className = "", icon, onClick, href, to, ...props}) {
const styles = twMerge(`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl shadow-lg transition duration-200 ease-out cursor-pointer bg-[#404A15] hover:bg-[#2E350F] text-[#F5DEBF] ${className}`);  
const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(href);
  };

  if (href) {
    return (
      <a href={href} className={styles} {...props}>
        {icon} {title}
      </a>
    );
  } else if(to){
    return (
      <Link to={to}>
        <button
          type="button"
          className={styles}
          onClick={onClick}
          {...props}
        >
          {icon} {title}
        </button>
      </Link>
    )
  }

  return (
    <button
      type="button"
      className={styles}
      onClick={onClick}
      {...props}
    >
      {icon} {title}
    </button>
  );
}