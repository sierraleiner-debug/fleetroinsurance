import "./globals.css";
import { I18nProvider } from "@/lib/I18nProvider";

export const metadata = {
  title: "FLEETRO INSURANCE — Commercial Trucking Solutions",
  description: "Fleetro Insurance — commercial trucking solutions that help transportation businesses stay protected, compliant, and moving. Contact: info@fleetroinsurance.com",
};

const fontsLink =
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontsLink} />
      </head>
      <body>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
