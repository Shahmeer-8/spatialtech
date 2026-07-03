import "./globals.css";

export const metadata = {
  title: "SpatialTechSolutions — UI/UX & Motion Audit",
  description:
    "A UI/UX and motion design audit of SpatialTechSolutions: prioritized improvements, a cartographic identity concept, competitor benchmarks, and a 3-phase build roadmap.",
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "SpatialTechSolutions — UI/UX & Motion Audit",
    description:
      "Prioritized UI/UX + motion improvements, a cartographic identity concept, competitor benchmarks, and a 3-phase build roadmap.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0A1922",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* If JavaScript is unavailable, reveal all animated content up-front */}
        <noscript>
          <style>{`.rv{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
