export const metadata = {
  title: "BuildVR Landing Pages",
  description: "Country specific landing pages",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://www.w3schools.com/w3css/4/w3.css"
        />
      </head>
      <body className="w3-dark-gray">
        {children}
      </body>
    </html>
  );
}
