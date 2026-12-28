"use client";

import { useState, useEffect } from "react";
import { ShowCase_articles } from "./ShowCase_articles";

export function NewsRotator({ news }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (news.length <= 1) return;

        const interval = setInterval(() => {
            setIndex(previous => (previous + 1) % news.length);
        }, 6000);

        return () => clearInterval(interval);
    }, [news.length]);

    if (news.length === 0) return null;

    return <ShowCase_articles news={news[index]} />;
}