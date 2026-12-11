import React, { useRef, useState, useEffect } from "react";


export default function Counter({end, duration, suffix = ''}) {

 const [count, setCount] = useState(0);
 const ref = useRef(null);
 const [started, setStarted] = useState(false);


 useEffect(() => {
    const node = ref.current;
    if(!node) return;

    const observer = new IntersectionObserver(
        ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
 }, []);


 
 useEffect(() => {
    if (!started) return;

    let startTime = null;
    let frameId


    const animate = (timestamp) => {
        if(!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);

        //Ease-out
        const eased = 1 - Math.pow(1 - progress, 3)

        setCount(Math.floor(eased * end));

        if(progress < 1) {
            frameId = requestAnimationFrame(animate);
        }
    }   

    //start the animation
    frameId = requestAnimationFrame(animate);
    //cleanup if the component unmount mid-animation
    return () => cancelAnimationFrame(frameId);

 }, [started, end, duration]);   

 return (
    <span ref={ref}>{count}{suffix}</span>
 )
}