import type { Metadata } from "next"
import HeroSection from '@/components/HeroSection'

export const metadata: Metadata = {
  title: "Stay at the Farm | Forevermore Farm | Lyles, TN",
  description: "Experience farm life in Lyles, Tennessee. Lodging and overnight stays at Forevermore Farm — 45 minutes from Nashville.",
  openGraph: {
    type: "website",
    title: "Stay at the Farm | Forevermore Farm | Lyles, TN",
    description: "Experience farm life in Lyles, Tennessee. Lodging and overnight stays at Forevermore Farm — 45 minutes from Nashville.",
    images: [
      {
        url: "/images/property/stage-reverse-valley-frost.jpg",
        width: 1200,
        height: 630,
        alt: "The stage at Forevermore Farm with a frost-covered valley in the background",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stay at the Farm | Forevermore Farm | Lyles, TN",
    description: "Experience farm life in Lyles, Tennessee. Lodging and overnight stays at Forevermore Farm — 45 minutes from Nashville.",
    images: ["/images/property/stage-reverse-valley-frost.jpg"],
  },
  alternates: {
    canonical: "/stay",
  },
}

import EmailCapture from '@/components/EmailCapture'

export default function Stay() {
  return (
    <>
      <HeroSection
        title="Stay at Forevermore"
        bgImage="/images/property/stage-reverse-valley-frost.jpg"
      />

      <section className="py-24 px-4 bg-farm-cream">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-medium tracking-widest text-farm-tan uppercase tracking-widest">Now Booking</span>
          <p className="font-serif text-2xl md:text-3xl text-farm-charcoal leading-relaxed mt-6">
            The Tiny Home is open.
          </p>
          <p className="text-farm-charcoal/60 leading-relaxed mt-6 text-lg">
            A place to unplug, wake up to roosters, walk the land, and leave slower than you arrived. Our Tiny Home farm stay is open, and reservations are made through Airbnb.
          </p>
          <a
            href="https://www.airbnb.com/rooms/1762376706751314284"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-farm-tan text-farm-charcoal px-8 py-3 rounded-sm text-sm font-medium tracking-widest uppercase hover:bg-farm-tan/90 transition-colors mt-8"
          >
            Book the Tiny Home on Airbnb
          </a>
        </div>
      </section>

      <EmailCapture
        headline="Stay in touch."
        subtitle="News from the farm, sent to our list first."
      />
    </>
  )
}
