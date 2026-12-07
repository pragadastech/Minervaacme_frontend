"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "up",
  id,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const offsetClass =
    variant === "left"
      ? "-translate-x-6"
      : variant === "right"
        ? "translate-x-6"
        : variant === "scale"
          ? "scale-[0.98]"
          : "translate-y-6";

  return (
    <div
      id={id}
      ref={ref}
      className={`${className} transform-gpu transition duration-700 ease-out ${
        visible ? "translate-x-0 translate-y-0 scale-100 opacity-100" : `opacity-0 ${offsetClass}`
      }`}
      style={{ transitionDelay: visible ? `${Math.round(delay * 1000)}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
