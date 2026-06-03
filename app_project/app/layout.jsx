import "./globals.css";

export const metadata = {
  title: "Brand Voice Intake",
  description: "A conversation, not a form.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
