"use client"
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Heart } from "lucide-react";

export default function Gallery() {
  const photos = [
    {
      url: "https://images.unsplash.com/photo-1753559319967-8f959ad78b2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZmxvd2VycyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0MTU0MzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Wedding flowers",
    },
    {
      url: "https://images.unsplash.com/photo-1677677402907-05f2883e3f66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3NDI1NTAxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Wedding ceremony decoration",
    },
    {
      url: "https://images.unsplash.com/photo-1645856052472-95fe99103c11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0MjU1MDE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Indian wedding celebration",
    },
    {
      url: "https://images.unsplash.com/photo-1578730169862-749bbdc763a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdmVudWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDIxMDEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Wedding venue outdoor",
    },
  ];

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Our Story</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A collection of memories leading up to our special day
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-12">
          <div className="flex justify-center mb-6">
            <Heart className="text-rose-400" size={40} fill="currentColor" />
          </div>
          <h2 className="text-3xl font-serif text-gray-800 text-center mb-6">How We Met</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-gray-600">
            <p>
              Our story began on a crisp autumn evening in 2019, at a mutual friend's dinner party. 
              Aditi was telling a story that had everyone laughing, and Sumit couldn't help but be 
              drawn to her infectious energy and warm smile.
            </p>
            <p>
              What started as a conversation about travel and architecture turned into hours of 
              discussion over coffee the next day. We discovered a shared love for hiking, cooking 
              experiments that don't always go as planned, and old Bollywood movies.
            </p>
            <p>
              Three years of adventures later, on a hiking trail where we'd shared our first 
              adventure together, Sumit got down on one knee. With tears in her eyes and joy in 
              her heart, Aditi said yes.
            </p>
            <p className="text-center italic text-rose-600 pt-4">
              Now we're ready to start our greatest adventure yet - together, forever.
            </p>
          </div>
        </div>

        {/* Photo Gallery */}
        <div>
          <h2 className="text-3xl font-serif text-gray-800 text-center mb-8">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {photos.map((photo, index) => (
              <div
                key={index}
                className="rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <ImageWithFallback
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-16 bg-rose-50 rounded-lg p-8 md:p-12">
          <h2 className="text-3xl font-serif text-gray-800 text-center mb-8">Our Journey</h2>
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex gap-4">
              <div className="text-rose-600 font-semibold min-w-[100px]">Fall 2019</div>
              <div className="text-gray-600">First met at a dinner party</div>
            </div>
            <div className="flex gap-4">
              <div className="text-rose-600 font-semibold min-w-[100px]">Winter 2020</div>
              <div className="text-gray-600">Our first trip together to the mountains</div>
            </div>
            <div className="flex gap-4">
              <div className="text-rose-600 font-semibold min-w-[100px]">Spring 2021</div>
              <div className="text-gray-600">Moved in together</div>
            </div>
            <div className="flex gap-4">
              <div className="text-rose-600 font-semibold min-w-[100px]">Fall 2022</div>
              <div className="text-gray-600">Sumit proposed on our favorite hiking trail</div>
            </div>
            <div className="flex gap-4">
              <div className="text-rose-600 font-semibold min-w-[100px]">June 2026</div>
              <div className="text-gray-600 font-semibold">Getting married! 💕</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
