import localFont from "next/font/local";

export const karla = localFont({
  src: [
    { path: "./karla/karla-300.woff2", weight: "300", style: "normal" },
    { path: "./karla/karla-400.woff2", weight: "400", style: "normal" },
    { path: "./karla/karla-600.woff2", weight: "600", style: "normal" },
    { path: "./karla/karla-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

export const cormorant = localFont({
  src: [
    { path: "./cormorant/cormorant-300.woff2", weight: "300", style: "normal" },
    { path: "./cormorant/cormorant-400.woff2", weight: "400", style: "normal" },
    { path: "./cormorant/cormorant-600.woff2", weight: "600", style: "normal" },
    { path: "./cormorant/cormorant-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

export const poppins = localFont({
  src: [
    { path: "./poppins/poppins-100.woff2", weight: "100", style: "normal" },
    { path: "./poppins/poppins-200.woff2", weight: "200", style: "normal" },
    { path: "./poppins/poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./poppins/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./poppins/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./poppins/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./poppins/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "./poppins/poppins-800.woff2", weight: "800", style: "normal" },
    { path: "./poppins/poppins-900.woff2", weight: "900", style: "normal" },
  ],
  display: "swap",
});
