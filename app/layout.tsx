import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/ui/states/auth.state";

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
            <body>
                <AuthProvider>{children}</AuthProvider>
            </body>
        </html>
    );
}
