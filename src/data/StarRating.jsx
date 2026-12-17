import { useState } from "react";
import { Star } from "lucide-react";

const stars = [1,2,3,4,5];

export default function StarRating({ rate, onChange }) {
    const [hover, setHover] = useState(0);

    function handleClick(value) {
        if (onChange) {
            onChange(value);
        }
    }

    function handleMouseEnter(value) {
        setHover(value);
    }

    function handleMouseLeave() {
        setHover(0);
    }

    return (
        <div className="flex gap-1 justify-center" role="radiogroup" aria-label="Star Rating">
            {stars.map((i) => (
                <button
          key={i}
          type="button"
          role="radio"
          aria-checked={rate === i}
          aria-label={`${i} star`}
          onClick={() => onChange?.(i)}
          onMouseEnter={() => handleMouseEnter(i)}
          onMouseLeave={() => handleMouseLeave()}
          className="border-0 bg-transparent p-0"
        >
          <Star
            className={`h-8 w-8 cursor-pointer ${
              (hover || rate) >= i 
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-400 text-gray-400"
            }`}
          />
        </button>
            ))}
        </div>
    );
}