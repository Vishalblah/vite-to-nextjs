import { Clock, Camera, Cake, Music, Sparkles } from "lucide-react";


export default function Schedule(){
    const timeline = [
    {
      time: "3:30 PM",
      event: "Guest Arrival",
      description: "Guests arrive and are seated. Light refreshments available.",
      icon: Clock,
    },
    {
      time: "4:00 PM",
      event: "Ceremony Begins",
      description: "The wedding ceremony takes place in the garden.",
      icon: Sparkles,
    },
    {
      time: "4:30 PM",
      event: "Cocktail Hour",
      description: "Join us for cocktails and hors d'oeuvres while we take photos.",
      icon: Camera,
    },
    {
      time: "5:30 PM",
      event: "Reception & Dinner",
      description: "Dinner is served buffet-style in the grand ballroom.",
      icon: Cake,
    },
    {
      time: "7:00 PM",
      event: "First Dance & Toasts",
      description: "Special dances and heartfelt toasts from our loved ones.",
      icon: Music,
    },
    {
      time: "7:30 PM",
      event: "Dancing & Celebration",
      description: "Dance the night away with DJ entertainment.",
      icon: Music,
    },
    {
      time: "10:00 PM",
      event: "Grand Finale",
      description: "Sparkler send-off as we begin our journey together.",
      icon: Sparkles,
    },
  ];
    return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Schedule of Events</h1>
          <p className="text-gray-600 text-lg">Saturday, June 15, 2026</p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-rose-200 transform md:-translate-x-1/2"></div>

          {/* Timeline events */}
          <div className="space-y-10">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ${
                      isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                    } pl-20 md:pl-0`}
                  >
                    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                      <p className="text-rose-600 font-semibold mb-2">{item.time}</p>
                      <h3 className="text-xl font-serif text-gray-800 mb-2">{item.event}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-16 h-16 bg-rose-500 rounded-full flex items-center justify-center shadow-lg z-10">
                    <Icon className="text-white" size={28} />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1"></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-rose-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-4">Important Notes</h2>
          <div className="space-y-3 text-gray-600">
            <p>
              Please arrive by 3:45 PM to ensure you're seated before the ceremony begins.
            </p>
            <p>
              The venue will be accessible throughout the event, with indoor and outdoor spaces available.
            </p>
            <p>
              Bar service will be available from 4:30 PM to 10:00 PM with wine, beer, and signature cocktails.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}