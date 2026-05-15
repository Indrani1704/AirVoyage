import { Metadata } from "next";
import "./globals.css";

import { Playfair_Display, Poppins } from "next/font/google";

import { Toaster } from "react-hot-toast";

const heading = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-heading",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});



export const metadata: Metadata = {
  title: "AirVoyage | Airline Reservation System",

  description:
    "AirVoyage is a full-stack MERN based airline reservation platform featuring flight reservations, hotel bookings, car rentals, and real-time chat support with Socket.IO integration.",

  keywords: [
    "MERN Stack Project",
    "Airline Reservation System",
    "Flight Booking",
    "Hotel Booking",
    "Car Rental System",
    "Socket.IO Chat",
    "Next.js Project",
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "Travel Booking Platform",
    "Full Stack Project",
  ],

  authors: [
    {
      name: "Indrani Mukhopadhyay",
    },
  ],

  creator: "Indrani Mukhopadhyay",

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  openGraph: {
    title: "AirVoyage",

    description:
      "A modern MERN Stack Airline Reservation System with flights, hotels, car bookings, and real-time customer chat support.",

    url: "https://your-domain.com",

    siteName: "AirVoyage",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "AirVoyage Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "AirVoyage",

    description:
      "MERN Stack based Airline Reservation System with hotel booking, cab booking, and real-time chat integration.",

    images: ["/logo.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`
        ${heading.variable}
        ${body.variable}
      `}
    >
      <body>
        {children}

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,

            style: {
              background: "#111827",
              color: "#fff",
              borderRadius: "14px",
              padding: "14px 18px",
              fontSize: "14px",
              border: "1px solid rgba(255,255,255,0.08)",
            },

            success: {
              iconTheme: {
                primary: "#22c55e",
                secondary: "#fff",
              },
            },

            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#fff",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
