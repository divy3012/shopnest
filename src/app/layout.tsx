import InitUser from "@/InitUser";
import Provider from "@/Provider";
import StoreProvider from "@/redux/StoreProvider";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopNest",
  description:
    "ShopNest is a modern e-commerce platform where users can browse products, add items to their cart, and securely place orders online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Provider>
          <StoreProvider>
            <InitUser />
            {children}
          </StoreProvider>{" "}
        </Provider>
      </body>
    </html>
  );
}
