"use client"
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Heart, MapPin, Calendar, Clock } from "lucide-react";
import Link from "next/link";

export default function Home(){
  return (
    <div>
      {/* Hero Section with Image */}
      <div className="relative h-[60vh] overflow-hidden inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1753559319967-8f959ad78b2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZmxvd2VycyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0MTU0MzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Wedding flowers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-white"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-6 -mt-32 relative z-10">
        {/* Invitation Card */}
        <div className="bg-white rounded-lg shadow-2xl p-12 md:p-16">
          {/* Header Decoration */}
          <div className="flex justify-center mb-8">
            <Heart
              className="text-rose-400"
              size={48}
              fill="currentColor"
            />
          </div>

          {/* Pre-title */}
          <p className="text-center text-gray-600 tracking-[0.3em] uppercase mb-6">
            Together with their families
          </p>

          {/* Couple Names */}
          <h1 className="text-center text-5xl md:text-6xl mb-4 text-gray-800 font-serif">
            Kajal & Sumit
          </h1>

          {/* Subtitle */}
          <p className="text-center text-xl text-gray-600 mb-12">
            Request the pleasure of your company at their
            wedding
          </p>

          {/* Divider */}
          <div className="w-24 h-px bg-rose-300 mx-auto mb-12"></div>

          {/* Event Details */}
          <div className="space-y-8 mb-12">
            {/* Date */}
            <div className="flex items-start gap-4">
              <Calendar
                className="text-rose-400 mt-1 flex-shrink-0"
                size={24}
              />
              <div>
                <p className="text-gray-600 uppercase tracking-wide text-sm mb-1">
                  Date
                </p>
                <p className="text-gray-800 text-lg">
                  Saturday, the fifteenth of June
                </p>
                <p className="text-gray-800 text-lg">
                  Two thousand twenty-six
                </p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-4">
              <Clock
                className="text-rose-400 mt-1 flex-shrink-0"
                size={24}
              />
              <div>
                <p className="text-gray-600 uppercase tracking-wide text-sm mb-1">
                  Time
                </p>
                <p className="text-gray-800 text-lg">
                  Four o'clock in the afternoon
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <MapPin
                className="text-rose-400 mt-1 flex-shrink-0"
                size={24}
              />
              <div>
                <p className="text-gray-600 uppercase tracking-wide text-sm mb-1">
                  Location
                </p>
                <p className="text-gray-800 text-lg">
                  The Grand Estate
                </p>
                <p className="text-gray-600">
                  123 Garden Lane, Riverside, CA 92501
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-24 h-px bg-rose-300 mx-auto mb-12"></div>

          {/* Reception Info */}
          <div className="text-center mb-12">
            <p className="text-gray-600 mb-2">
              Reception to follow
            </p>
            <p className="text-gray-800 text-lg">
              Dinner & Dancing
            </p>
          </div>

          {/* RSVP Section */}
          <div className="bg-rose-50 rounded-lg p-8 text-center">
            <p className="text-gray-600 uppercase tracking-wide text-sm mb-3">
              Kindly respond by May 15, 2026
            </p>
            <Link
              href="/rsvp"
              className="inline-block bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full transition-colors duration-200"
            >
              RSVP Now
            </Link>
          </div>

          {/* Footer Message */}
          <p className="text-center text-gray-500 italic mt-8">
            We can't wait to celebrate with you!
          </p>
        </div>

        {/* Bottom Spacing */}
        <div className="h-16"></div>
      </div>
    </div>
  );
}