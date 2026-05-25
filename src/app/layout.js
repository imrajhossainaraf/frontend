import "./globals.css";


export const metadata = {
  title: "Gchat",
  description: "A Realtime group chat application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
