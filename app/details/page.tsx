"use client"
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { MapPin, Hotel, Gift, Music, Utensils, Car } from "lucide-react";

export default function Details() {
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Event Details</h1>
          <p className="text-gray-600 text-lg">Everything you need to know for our special day</p>
        </div>

        {/* Venue Image */}
        <div className="mb-12 rounded-lg overflow-hidden shadow-xl">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1578730169862-749bbdc763a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdmVudWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDIxMDEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Wedding venue"
            className="w-full h-[400px] object-cover"
          />
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Venue */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-rose-500" size={28} />
              <h2 className="text-2xl font-serif text-gray-800">Venue</h2>
            </div>
            <h3 className="text-xl text-gray-800 mb-2">The Grand Estate</h3>
            <p className="text-gray-600 mb-4">123 Garden Lane<br />Riverside, CA 92501</p>
            <p className="text-gray-600 text-sm mb-4">
              A beautiful outdoor venue surrounded by gardens and water features. The ceremony will take place in the gardens, followed by a reception in the grand ballroom.
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-600 hover:text-rose-700 underline text-sm"
            >
              Get Directions
            </a>
          </div>

          {/* Accommodations */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center gap-3 mb-4">
              <Hotel className="text-rose-500" size={28} />
              <h2 className="text-2xl font-serif text-gray-800">Accommodations</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg text-gray-800">Riverside Hotel</h3>
                <p className="text-gray-600 text-sm">456 Main Street</p>
                <p className="text-rose-600 text-sm">Code: ADITIVISHAL2026</p>
              </div>
              <div>
                <h3 className="text-lg text-gray-800">Garden Inn & Suites</h3>
                <p className="text-gray-600 text-sm">789 Oak Avenue</p>
                <p className="text-rose-600 text-sm">Code: WEDDING2026</p>
              </div>
              <p className="text-gray-500 text-sm italic">
                Special rates available until May 1, 2026
              </p>
            </div>
          </div>

          {/* Dress Code */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center gap-3 mb-4">
              <Music className="text-rose-500" size={28} />
              <h2 className="text-2xl font-serif text-gray-800">Dress Code</h2>
            </div>
            <p className="text-gray-800 mb-2">Semi-Formal / Cocktail Attire</p>
            <p className="text-gray-600 text-sm mb-4">
              We suggest cocktail dresses, nice jumpsuits, or dressy separates for women, and suits or dress shirts with slacks for men.
            </p>
            <p className="text-gray-600 text-sm">
              Colors: Feel free to wear any colors except white or ivory.
            </p>
          </div>

          {/* Registry */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center gap-3 mb-4">
              <Gift className="text-rose-500" size={28} />
              <h2 className="text-2xl font-serif text-gray-800">Registry</h2>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Your presence is the greatest gift of all! However, if you wish to honor us with a gift, we have registered at:
            </p>
            <div className="space-y-2">
              <a href="#" className="block text-rose-600 hover:text-rose-700 underline">
                Store Registry
              </a>
              <a href="#" className="block text-rose-600 hover:text-rose-700 underline">
                Online Registry
              </a>
            </div>
          </div>

          {/* Dining */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center gap-3 mb-4">
              <Utensils className="text-rose-500" size={28} />
              <h2 className="text-2xl font-serif text-gray-800">Dining</h2>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Dinner will be served buffet-style with a variety of options including:
            </p>
            <ul className="text-gray-600 text-sm space-y-1 list-disc list-inside">
              <li>Vegetarian options</li>
              <li>Chicken and fish entrees</li>
              <li>Gluten-free selections</li>
            </ul>
            <p className="text-gray-500 text-sm italic mt-4">
              Please let us know of any dietary restrictions when you RSVP
            </p>
          </div>

          {/* Parking */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center gap-3 mb-4">
              <Car className="text-rose-500" size={28} />
              <h2 className="text-2xl font-serif text-gray-800">Parking</h2>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Complimentary parking is available on-site at The Grand Estate.
            </p>
            <p className="text-gray-600 text-sm">
              Valet service will be available from 3:30 PM - 11:00 PM
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-rose-50 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-serif text-gray-800 mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-gray-800 mb-1">Can I bring a plus-one?</h3>
              <p className="text-gray-600 text-sm">
                Due to venue capacity, we can only accommodate those guests formally invited. If you have a plus-one, their name will appear on your invitation.
              </p>
            </div>
            <div>
              <h3 className="text-gray-800 mb-1">Will the ceremony be indoors or outdoors?</h3>
              <p className="text-gray-600 text-sm">
                The ceremony will be outdoors in the garden (weather permitting). The reception will be indoors in the ballroom.
              </p>
            </div>
            <div>
              <h3 className="text-gray-800 mb-1">Are children welcome?</h3>
              <p className="text-gray-600 text-sm">
                While we love your little ones, this will be an adults-only celebration. We hope this gives parents a night to relax and enjoy!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
