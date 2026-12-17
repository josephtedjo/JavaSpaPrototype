import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { mockup } from "../data/data";

export default function MockupCarousel() {

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [AutoScroll({speed: 1, stopOnInteraction: false })]
  );


  return (
    <div
      ref={emblaRef}
      className="overflow-hidden absolute -bottom-10 md:-bottom-16 lg:-bottom-20 left-0 right-0 px-4 md:px-6 lg:px-8"
    >
      <div className="flex -ml-2 md:-ml-4 lg:-ml-8">
        {mockup.map((item, index) => (
          <div
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className="flex-[0_0_50%] md:flex-[0_0_33.333%] lg:flex-[0_0_25%] min-w-0 pl-2 cursor-pointer"
          >
            <img
              src={item.img}
              alt={item.title}
              className={`w-full h-auto shadow-lg rounded-lg border-2 border-transparent`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}