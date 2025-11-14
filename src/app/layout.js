import "./globals.css";

export const metadata = {
  title: "VyomGarud",
  description: "Advanced UAV & Autonomous Systems",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark"> 
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
