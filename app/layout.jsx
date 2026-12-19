import "./globals.css";

export const metadata = {
  title: "Night Shift Demo Shop",
  description: "A small coffee-gear shop that the Night Shift crew keeps patched overnight."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
