"use client";

const sponsors = [
  { src: "src/img/Krama Craft Brewery.png", alt: "Krama Craft Brewery" },
  { src: "src/sponser/BertiePNH logo-3.png", alt: "BertiePNH" },
  { src: "src/sponser/BotanicoCBG_Logo_wbox-01.png", alt: "BotanicoCBG" },
  { src: "src/sponser/CBAC LOGO fa-color.png", alt: "CBAC" },
  { src: "src/sponser/Funghi Art.png", alt: "Funghi" },
  { src: "src/sponser/Logo ThaiTan(eng) (1).png", alt: "ThaiTan" },
];

export default function HeroWithSponsors() {
  return (
    <section className="bg-gradient-to-br from-amber-50 to-orange-50 py-8 overflow-hidden w-full">
         <div className="relative w-full">
        <div className="flex items-center space-x-12 animate-marquee whitespace-nowrap">
          {[...sponsors, ...sponsors].map((sponsor, index) => (
            <div
              key={index}
              className="flex flex-col  items-center justify-center bg-white rounded-xl shadow-sm border border-gray-200 p-4 min-w-[150px] hover:shadow-md transition-all duration-300"
            >
              <img
                src={sponsor.src}
                alt={sponsor.alt}
                className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"
              />
              <p className="mt-2 text-sm font-medium text-gray-700 text-center">
                {sponsor.alt}
              </p>
            </div>
          ))}
        </div>
      </div>


  </section>
    
  );
}
