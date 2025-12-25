import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Selsipads - Multichain Launchpad",
    description: "Multichain launchpad platform for token presales and fairlaunches",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
