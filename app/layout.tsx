import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Trading Minds",
  description:
    "Market basics, chart reading ಮತ್ತು risk management. Beginners ಗಾಗಿ simple ಆಗಿ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
