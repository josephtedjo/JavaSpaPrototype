import React from "react";

export default function CustomButton({
  title,
  className = "",
  onClick,
  href,
  ...props
}) {
  const styles = `inline-block px-4 py-2 rounded-xl shadow-lg transition duration-200 ease-out cursor-pointer bg-[#404A15] hover:bg-[#2E350F] text-[#F5DEBF] ${className}`;

  if (href) {
    return (
      <a href={href} className={styles} {...props}>
        {title}
      </a>
    );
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