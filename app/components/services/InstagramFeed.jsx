"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

// Elfsight's live Instagram feed. Its script is heavy, so it is only
// fetched once the visitor scrolls to within 600px of the feed. The box
// keeps some height from the start, so less moves when the posts arrive.
const InstagramFeed = () => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="min-h-[320px]">
      {near && <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />}
      <div
        className="elfsight-app-55007c4f-6e67-4e86-b3c7-734e9d055faf"
        data-elfsight-app-lazy=""
      />
    </div>
  );
};

export default InstagramFeed;
