import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jay's Fitness | Jaden Acquaah – Elite Physique Coach",
  description: "Transform your physique with Jaden Acquaah. Specialized in fat loss, muscle building, and elite performance coaching. Discipline > Motivation.",
  keywords: ["personal trainer", "physique coach", "fitness transformation", "online coaching", "Jaden Acquaah", "Jay's Fitness"],
  openGraph: {
    title: "Jay's Fitness | Elite Physique Coaching",
    description: "Serious results for serious clients.",
    images: [{ url: '/og-image.jpg' }],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
