import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

// The title shown in the browser tab.
export const metadata: Metadata = {
  title: "IFRS 18 Ready – practice site",
  description:
    "A practice site to help a finance team prepare for the move from IAS 1 to IFRS 18.",
};

// This wraps every page: the header on top, the page in the middle, the footer at the bottom.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>
          <div className="container">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
