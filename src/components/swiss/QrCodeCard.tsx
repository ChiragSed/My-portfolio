"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QrCodeCardProps {
  url: string;
  label: string;
}

export function QrCodeCard({ url, label }: QrCodeCardProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: "svg",
      margin: 1,
      width: 112,
      color: {
        dark: "#0D0D0D",
        light: "#EDE7DD",
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup("");
      });
    return () => {
      active = false;
    };
  }, [url]);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center gap-2.5"
    >
      <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[6px] bg-[#EDE7DD] p-2.5 border border-[#3A2420] group-hover:border-[#8C3B2B] transition-colors flex items-center justify-center shadow-lg">
        {svgMarkup ? (
          <div
            className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="w-full h-full bg-[#EDE7DD] animate-pulse" />
        )}
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9A9590] group-hover:text-[#EDE7DD] transition-colors">
        {label}
      </span>
    </a>
  );
}
