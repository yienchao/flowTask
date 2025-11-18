import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlowTask - Eisenhower Matrix Task Manager",
  description: "Manage your tasks with the Eisenhower Matrix - prioritize what matters most",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
