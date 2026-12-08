import type { Metadata } from "next";
import "./globals.css";
import Header from "./widgets/Header/Header";

export const metadata: Metadata = {
  title: "02. Динамическая карточка и состояния маршрута"
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
    >
      <body className="min-h-full flex flex-col">
        <div className="flex flex-col flex-1 px-8">
          <Header />
          <main className="flex-1 w-full max-w-3xl">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
