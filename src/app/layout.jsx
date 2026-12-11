import "./globals.css";

export const metadata = {
  title: "Anish Manandhar — Portfolio",
  description:
    "Portfolio of Anish Manandhar, Teller Operator at Satkar Saving & Credit Co-operative, Kathmandu. Management graduate pursuing an MBS at Shanker Dev Campus.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0e0e0e] text-[#f2efe9] font-sans antialiased selection:bg-[#e8b83a] selection:text-black">
        {children}
      </body>
    </html>
  );
}
