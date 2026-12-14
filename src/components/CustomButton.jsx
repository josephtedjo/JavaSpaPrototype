import React from "react";
import { Link, useNavigate } from 'react-router-dom';

export default function CustomButton({title, className = "", onClick, href, to, ...props}) {
  const styles = `inline-block px-4 py-2 rounded-xl shadow-lg transition duration-200 ease-out cursor-pointer bg-[#404A15] hover:bg-[#2E350F] text-[#F5DEBF] ${className}`;
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(href);
  };

  if (href) {
    return (
      <a href={href} className={styles} {...props}>
        {title}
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
          {title}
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
      {title}
    </button>
  );
}