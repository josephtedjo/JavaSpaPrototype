import { useEffect, useState } from "react";
import Papa from "papaparse";

const CSV_URL = import.meta.env.VITE_TESTIMONY_CSV;

export default function useTestimonies() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        if(!CSV_URL) {
            console.error("Missing VITE_TESTIMONY_CSV ");
            setLoading(false);
            return;
        }
        let ignore = false;

        fetch(CSV_URL)
        .then((res) => {
            if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
            return res.text();
            }
        )
        .then((text) => {
            const { data } = Papa.parse(text, {
                header: true, 
                skipEmptyLines: true,
                transformHeader:(h) => h.trim().toLowerCase(),
            });

            const approved = data.filter((row) => String(row.approved).toUpperCase() === "TRUE")
            .map((item) => ({
            name: item.nama,
            age: item.usia,
            testimony: item.testimoni,
            rate: Number(item.rating ?? item.rate ?? item.penilaian) || 0,}));
            if(!ignore) {
                setItems(approved);
                setLoading(false);
            }     
            
        })
        .catch((err) => {console.error("Testimoni fetch failed: ", err)})
        .finally(() => !ignore && setLoading(false));

        return () => { ignore = true; }
    }, [])

    return {items, loading};
}