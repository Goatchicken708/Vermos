import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vermos — Developer Tools Directory",
  description: "Discover the best developer tools, libraries, and resources. Curated and searchable directory for modern developers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Polidario Liquid Glass SVG Filter */}
        <svg style={{ display: 'none' }} aria-hidden="true">
          <defs>
            <filter id="liquidGlassFilter">
              <feTurbulence
                type="turbulence"
                baseFrequency="0.015"
                numOctaves="3"
                result="turbulence"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="turbulence"
                scale="12"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        {/* Kimi grain texture overlay */}
        <div className="grain-overlay" />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
