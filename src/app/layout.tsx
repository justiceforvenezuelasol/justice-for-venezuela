import "./globals.css";

export const metadata = {
  title: "Justice for Venezuela",
  description: "A community-driven memecoin movement spotlighting justice, transparency, and support.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
