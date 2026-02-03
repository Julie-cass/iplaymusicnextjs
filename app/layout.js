import "./globals.css";


export const metadata = {
  title:{
    template:"%s | iplaymusic",
    default: "iplaymusic"
  },
  description: "iplaymusic on here"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
