import { ATTRACTIONS } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function Explore() {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-5 md:px-10 pb-14 sm:pb-20">
        <div className="max-w-3xl space-y-4 mb-10 sm:mb-14">
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Explore Poondi & Kodaikanal
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] text-[#183D2B]">
            Lakes, Shola Forests & Ridge Views
          </h1>
          <p className="text-base text-[#244B35]/90 leading-relaxed">
            Mystree Falls places you right in the heart of Poondi&apos;s scenic
            highlands, with effortless access to Kodaikanal&apos;s quieter
            natural landmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-16">
          {ATTRACTIONS.map((place) => (
            <div
              key={place.name}
              className="bg-white rounded-3xl overflow-hidden border border-[#D8C9AD]/50 shadow-sm"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-2">
                <span className="text-xs tracking-[0.18em] uppercase text-[#244B35] font-semibold">
                  {place.distance} drive
                </span>
                <h2 className="font-serif text-3xl text-[#183D2B]">
                  {place.name}
                </h2>
                <p className="text-sm text-[#244B35]/90 leading-relaxed">
                  {place.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

