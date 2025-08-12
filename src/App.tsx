import React, { useState } from "react";
import {
  Beer,
  Users,
  Clock,
  Trophy,
  Star,
  MapPin,
  Calendar,
  ChevronRight,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";
import Sponser from "./HeroWithSponsors";

interface JudgingScores {
  [key: string]: {
    appearance: number;
    aroma: number;
    flavor: number;
    mouthfeel: number;
    overall: number;
    notes: string;
  };
}

const beers = [
  { id: 1, name: "Hazy IPA", brewery: "TBD" },
  { id: 2, name: "Hazy IPA", brewery: "TBD" },
  { id: 3, name: "Speciality IPA", brewery: "TBD" },
  { id: 4, name: "Weizenbock", brewery: "TBD" },
  { id: 5, name: "New England IPA", brewery: "TBD" },
  { id: 6, name: "American IPA", brewery: "TBD" },
  { id: 7, name: "Blonde Ale", brewery: "TBD" },
  { id: 8, name: "American Pale Ale", brewery: "TBD" },
  { id: 9, name: "Brut IPA", brewery: "TBD" },
  { id: 10, name: "American Stout", brewery: "TBD" },
  { id: 11, name: "Specialty IPA", brewery: "TBD" },
];

const breweries = [
  {
    name: "Sak Pub",
    image: "src/img/sak-logo-black.png",
    description:
      "SAK PUB Craft Beer & Bites opened its taproom and kitchen in October 2021, serving handcrafted in small batch craft beer from taps and giving people a place to savor delicious craft beers in an enjoyable and welcoming atmosphere.",
  },
  {
    name: "Project Brews",
    image: "src/img/Project brews.png",

    description:
      "Projekt brews is a small microbrewery based in Kampot since 2020 making modern hoppy beers.",
  },
  {
    name: "Black Bamboo",
    image: "src/img/Blackbamboo (2).png",

    description:
      "Blackbamboo is the first island craft brewery in Cambodia. Located near the Capital City on Silk island, a great place to enjoy a few craft beers with a great river view.",
  },
  {
    name: "Botanico Brewing Company",
    image: "src/img/BotanicoBC_Logo_wbox-01 (2) (2).png",

    description:
      "Located in the heart of Phnom Penh, Botanico is one of the oldest craft breweries in the country, creating a big range of different beers, often using locally grown ingredients. The moto is: Real Cambodian Craft Beer!",
  },
  {
    name: "Riel Brewing and Distilling",
    image: "src/img/riel_logo1 (1).png",

    description:
      "Riel Brewing is a pioneering craft brewery located right here in Phnom Penh, celebrated for helping to establish the local craft beer scene. They are known for their creative and high-quality beers that often incorporate unique Cambodian ingredients.",
  },
  {
    name: "Fuzzy Logic",
    image: "src/img/Fuzzy Logic (1).png",

    description:
      "Established in 2014, Fuzzy Logic Brewing Co. is one of the pioneers in introducing craft beer to Cambodia and South East Asia. Our brewery has earned a reputation for dedicating itself to consistent, balanced beers. Well known for its Thunderslap IPA and John Lemon Hard Lemonade.",
  },
  {
    name: "Chug Lab",
    image: "src/img/Chug Lab (2) (1).png",

    description:
      'Chug Brew is a very small nano brewery located in Phnom Penh with the focus on high quality modern craft beers. We also have a heavy metal themed Tap House "Chug Lab" in Bkk3.',
  },
  {
    name: "Brew Khnear",
    image: "src/img/Brew Khnear Circular logo.png",

    description:
      "At Brew Khnear, (loosely translated as 'Brew Together,') our focus is on getting that work/life balance right. With solid and creative beers made from the finest ingredients using traditional brewing techniques.",
  },
  {
    name: "Funghi Art",
    image: "src/img/Funghi Art.png",

    description:
      "Create new value for Cambodian rice through fermentation technology. We produce 3 kinds of beer, craft sake, sweet potato and rice Shochu and Gin. All made from Cambodian Rice.",
  },
  {
    name: "Jaya-Vara Meadery",
    image: "src/img/Jaya-vara (2).png",

    description:
      "Jaya-Vara Meadery has been crafting unique meads and beers in Cambodia for the past 3 years. Started as a passion for traditional honey wine has evolved into a full-fledged brewery experimenting with bold flavors and local ingredients.",
  },
  {
    name: "Krama Craft Brewery",
    image: "src/img/Krama Craft Brewery.png",

    description:
      "Krama Craft Brewery is a cozy craft brewery located in Siem Reap, founded by two partners — one French, one Cambodian. Just minutes from the city center, it offers creative, locally inspired beers like the Triple Khmer and Black IPA.",
  },
];

const timeline = [
  { time: "2:00 PM", event: "Event begins" },
  { time: "3:15 PM", event: "Introduction by the MC" },
  { time: "3:30 PM - 6:30 PM", event: "DJ Wha-Wah" },
  { time: "6:40 PM", event: "Blind tasting live session" },
  { time: "7:30 PM", event: "Start award ceremony" },
  { time: "8:30 PM - 11:00 PM", event: "Live music by The Broken Cymbal" },
  { time: "11:30 PM", event: "Event ends" },
];

function App() {
  const [currentView, setCurrentView] = useState("home");
  const [currentBeerIndex, setCurrentBeerIndex] = useState(0);
  const [judgingScores, setJudgingScores] = useState<JudgingScores>({});
  const [completedBeers, setCompletedBeers] = useState<Set<number>>(new Set());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const handleScoreChange = (category: string, value: number) => {
    const beerId = beers[currentBeerIndex].id.toString();
    setJudgingScores((prev) => ({
      ...prev,
      [beerId]: {
        ...prev[beerId],
        [category]: value,
        appearance: prev[beerId]?.appearance || 0,
        aroma: prev[beerId]?.aroma || 0,
        flavor: prev[beerId]?.flavor || 0,
        mouthfeel: prev[beerId]?.mouthfeel || 0,
        overall: prev[beerId]?.overall || 0,
        notes: prev[beerId]?.notes || "",
      },
    }));
  };

  const handleNotesChange = (notes: string) => {
    const beerId = beers[currentBeerIndex].id.toString();
    setJudgingScores((prev) => ({
      ...prev,
      [beerId]: {
        ...prev[beerId],
        notes,
        appearance: prev[beerId]?.appearance || 0,
        aroma: prev[beerId]?.aroma || 0,
        flavor: prev[beerId]?.flavor || 0,
        mouthfeel: prev[beerId]?.mouthfeel || 0,
        overall: prev[beerId]?.overall || 0,
      },
    }));
  };

  const submitBeerScore = () => {
    const beerId = beers[currentBeerIndex].id;
    setCompletedBeers((prev) => new Set([...prev, beerId]));

    if (currentBeerIndex < beers.length - 1) {
      setCurrentBeerIndex(currentBeerIndex + 1);
    } else {
      alert("Thank you for judging all beers! Your scores have been recorded.");
      setCurrentView("home");
      setCurrentBeerIndex(0);
    }
  };

  const getCurrentBeerScore = () => {
    const beerId = beers[currentBeerIndex].id.toString();
    return (
      judgingScores[beerId] || {
        appearance: 0,
        aroma: 0,
        flavor: 0,
        mouthfeel: 0,
        overall: 0,
        notes: "",
      }
    );
  };

  const canSubmitScore = () => {
    const score = getCurrentBeerScore();
    return (
      score.appearance > 0 &&
      score.aroma > 0 &&
      score.flavor > 0 &&
      score.mouthfeel > 0 &&
      score.overall > 0
    );
  };

  if (currentView === "judge") {
    const currentBeer = beers[currentBeerIndex];
    const currentScore = getCurrentBeerScore();

    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
        {/* Mobile-First Header */}
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white sticky top-0 z-50 shadow-xl">
          <div className="px-4 py-4">
            <div className="flex justify-between items-center">
              <button
                onClick={() => setCurrentView("home")}
                className="flex items-center space-x-2 hover:text-amber-200 transition-colors"
              >
                <Beer size={28} />
                <span className="font-bold text-lg">CBC Crown 2025</span>
              </button>
              <div className="text-right">
                <div className="text-sm font-medium">
                  Beer {currentBeerIndex + 1} of {beers.length}
                </div>
                <div className="text-xs text-amber-200">
                  {completedBeers.size} completed
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <div className="max-w-lg mx-auto">
            {/* Beer Info Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-amber-100">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Beer className="text-white" size={32} />
                </div>
                <h1 className="text-2xl font-bold text-amber-800 mb-2">
                  Beer #{currentBeer.id}
                </h1>
                <h2 className="text-xl text-gray-700 font-medium">
                  {currentBeer.name}
                </h2>
              </div>

              {/* Progress Dots */}
              <div className="flex justify-center space-x-2 mb-6">
                {beers.map((beer, index) => (
                  <div
                    key={beer.id}
                    className={`w-3 h-3 rounded-full transition-all ${
                      completedBeers.has(beer.id)
                        ? "bg-green-500"
                        : index === currentBeerIndex
                        ? "bg-amber-500 scale-125"
                        : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Rating Cards */}
            <div className="space-y-4">
              {[
                {
                  key: "appearance",
                  label: "Appearance",
                  desc: "Color, clarity, foam",
                  icon: "👁️",
                },
                {
                  key: "aroma",
                  label: "Aroma",
                  desc: "Scent and bouquet",
                  icon: "👃",
                },
                {
                  key: "flavor",
                  label: "Flavor",
                  desc: "Taste and balance",
                  icon: "👅",
                },
                {
                  key: "mouthfeel",
                  label: "Mouthfeel",
                  desc: "Body and carbonation",
                  icon: "🫧",
                },
                {
                  key: "overall",
                  label: "Overall",
                  desc: "General impression",
                  icon: "⭐",
                },
              ].map(({ key, label, desc, icon }) => (
                <div
                  key={key}
                  className="bg-white rounded-2xl shadow-lg p-6 border border-amber-100"
                >
                  <div className="flex items-center mb-4">
                    <span className="text-2xl mr-3">{icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        {label}
                      </h3>
                      <p className="text-sm text-gray-600">{desc}</p>
                    </div>
                  </div>
                  <div className="flex justify-between space-x-2">
                    {[1, 2, 3, 4, 5].map((score) => (
                      <button
                        key={score}
                        onClick={() => handleScoreChange(key, score)}
                        className={`flex-1 h-14 rounded-xl font-bold text-lg transition-all ${
                          currentScore[key as keyof typeof currentScore] ===
                          score
                            ? "bg-amber-500 text-white scale-105 shadow-lg"
                            : "bg-gray-100 text-gray-600 hover:bg-amber-100 active:scale-95"
                        }`}
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              {/* Notes Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-amber-100">
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">📝</span>
                  <h3 className="text-lg font-bold text-gray-800">
                    Notes (optional)
                  </h3>
                </div>
                <textarea
                  value={currentScore.notes}
                  onChange={(e) => handleNotesChange(e.target.value)}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                  rows={3}
                  placeholder="Add any additional comments..."
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  onClick={submitBeerScore}
                  disabled={!canSubmitScore()}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all ${
                    canSubmitScore()
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-lg active:scale-95"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {currentBeerIndex === beers.length - 1
                    ? "🏆 Submit Final Score"
                    : `➡️ Next Beer (${currentBeerIndex + 2}/${beers.length})`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Mobile-First Navigation */}
      <nav className="bg-gradient-to-r from-amber-600 to-orange-600 text-white sticky top-0 z-50 shadow-xl">
        <div className="px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Beer size={32} className="text-amber-200" />
              <div>
                <div className="text-xl font-bold">CBC Crown 2025</div>
                <div className="text-xs text-amber-200">
                  Craft Beer Competition
                </div>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="hidden md:flex space-x-6">
              <button
                onClick={() => scrollToSection("home")}
                className="hover:text-amber-200 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("breweries")}
                className="hover:text-amber-200 transition-colors"
              >
                Breweries
              </button>
              <button
                onClick={() => scrollToSection("schedule")}
                className="hover:text-amber-200 transition-colors"
              >
                Schedule
              </button>
              <button
                onClick={() => scrollToSection("awards")}
                className="hover:text-amber-200 transition-colors"
              >
                Awards
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="mt-4 pb-4 border-t border-white/20 md:hidden">
              <div className="flex flex-col space-y-3 pt-4">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-left hover:text-amber-200 transition-colors"
                >
                  🏠 Home
                </button>
                <button
                  onClick={() => scrollToSection("breweries")}
                  className="text-left hover:text-amber-200 transition-colors"
                >
                  🍺 Breweries
                </button>
                <button
                  onClick={() => scrollToSection("schedule")}
                  className="text-left hover:text-amber-200 transition-colors"
                >
                  ⏰ Schedule
                </button>
                <button
                  onClick={() => scrollToSection("awards")}
                  className="text-left hover:text-amber-200 transition-colors"
                >
                  🏆 Award
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Mobile Optimized */}
      <section id="home" className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://media.istockphoto.com/id/1287217096/photo/tasty-craft-beer-on-bar-table.jpg?s=612x612&w=0&k=20&c=O6IKxnR2RPuIiPgQAlR9BAE9lRQmd4YvGwjaMeZZdls="
            alt="Craft beer background"
            className="w-full h-full object-fill"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-amber-900/70 to-orange-900/80"></div>
        </div>

        <div className="relative z-10 px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl leading-tight">
            Cambodian Craft Beer Crown
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-amber-300 mb-8 drop-shadow-xl">
            2025
          </h2>

          {/* Event Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <Calendar className="text-amber-300 mx-auto mb-2" size={24} />
              <div className="text-white font-semibold">August 16th, 2025</div>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <Clock className="text-amber-300 mx-auto mb-2" size={24} />
              <div className="text-white font-semibold">2:00 PM - 11:30 PM</div>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <MapPin className="text-amber-300 mx-auto mb-2" size={24} />
              <div className="text-white font-semibold text-sm">
                Botanico Beer Garden
              </div>
            </div>
          </div>

          {/* Main CTA */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 mb-8 border border-white/20 max-w-2xl mx-auto">
            <p className="text-xl text-white mb-6 leading-relaxed">
              🍺 Judge 11 amazing craft beers from Cambodia's finest breweries
              and help choose the People's Choice Award winner!
            </p>

            <button
              onClick={() => setCurrentView("judge")}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-5 rounded-2xl text-xl font-bold hover:from-amber-400 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 shadow-2xl active:scale-95"
            >
              <div className="flex items-center justify-center space-x-3">
                <Star size={28} />
                <span>Start Judging Beers</span>
                <ChevronRight size={28} />
              </div>
            </button>

            <p className="text-amber-200 mt-4 text-lg">
              ⭐ Rate all 11 beers • 📱 Mobile optimized • 🏆 People's Choice
              Award
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/20">
              <div className="text-4xl mb-4">🍺</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                11 Amazing Beers
              </h3>
              <p className="text-gray-600">
                From IPAs to Stouts, taste Cambodia's finest craft beers
              </p>
            </div>
            <div className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/20">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                11 Local Breweries
              </h3>
              <p className="text-gray-600">
                Supporting Cambodia's thriving craft beer community
              </p>
            </div>
            <div className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/20">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                3 Award Categories
              </h3>
              <p className="text-gray-600">
                Expert judges, public choice, and brewer's favorite
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 bg-gradient-to-br from-amber-50 to-orange-50 border-t border-amber-100 w-full">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-amber-800 mb-4">
              🍻 Our Proud Sponsors
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Full-width Sponsor Row */}
        <div className="w-full">
          <Sponser />
        </div>
      </section>

      {/* Breweries Section */}
      <section id="breweries" className="py-12 md:py-20 bg-white">
        <div className="px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-amber-800 mb-4">
              🍺 Meet Our Breweries
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {breweries.map((brewery, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-amber-100"
              >
                {/* Brewery Image */}
                {brewery.image && (
                  <img
                    src={brewery.image}
                    alt={brewery.name}
                    className="w-full h-48 object-fit rounded-xl mb-4 shadow-md"
                  />
                )}

                {/* Brewery Info */}
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4">
                    <Beer className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-amber-800">
                    {brewery.name}
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {brewery.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section
        id="schedule"
        className="py-12 md:py-20 bg-gradient-to-br from-amber-600 to-orange-600 relative overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
            alt="Beer tasting background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-xl">
              ⏰ Event Schedule
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-300 to-orange-300 mx-auto rounded-full"></div>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`p-6 hover:bg-amber-50/50 transition-colors ${
                    index !== timeline.length - 1
                      ? "border-b border-gray-100"
                      : ""
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-6">
                    <div className="flex-shrink-0">
                      <div className="inline-flex items-center bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full">
                        <Clock size={16} className="mr-2" />
                        <span className="font-bold">{item.time}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <span className="text-gray-800 font-medium">
                        {item.event}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section
        id="awards"
        className="py-12 md:py-20 bg-gradient-to-br from-slate-50 to-white"
      >
        <div className="px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-amber-800 mb-4">
              🏆 Award Categories
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-yellow-50 to-amber-100 p-8 rounded-2xl shadow-xl border-2 border-yellow-200">
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">🥇</div>
                <h3 className="text-2xl font-bold text-amber-800 mb-2">
                  Main Award
                </h3>
                <div className="inline-flex items-center bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Gold, Silver & Bronze
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Judged by six international experts using BJCP score sheets in
                blind tasting mode. Some judges are BJCP certified.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl shadow-xl border-2 border-blue-200">
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">👥</div>
                <h3 className="text-2xl font-bold text-amber-800 mb-2">
                  People's Choice
                </h3>
                <div className="inline-flex items-center bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Your favorite beer
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                This is the award judged by you – all our guests! Use the
                judging form on this website and submit one rating per beer.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-2xl shadow-xl border-2 border-green-200">
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">👨‍🍳</div>
                <h3 className="text-2xl font-bold text-amber-800 mb-2">
                  Brewer's Choice
                </h3>
                <div className="inline-flex items-center bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Peer recognition
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                All participating brewers judge each beer as well. This award
                recognizes the craft and skill appreciated by fellow brewers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Judge Button - Mobile Optimized */}
      <div className="fixed bottom-6 right-4 z-50">
        <button
          onClick={() => setCurrentView("judge")}
          className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-110 active:scale-95 border-2 border-white/20"
        >
          <div className="flex items-center space-x-2">
            <Star size={24} />
            <span className="font-bold">Judge</span>
          </div>
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-800 to-orange-800 text-white py-12">
        <div className="px-4 text-center">
          <div className="mb-6">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Beer size={32} className="text-amber-300" />
              <h3 className="text-2xl font-bold">CBC Crown 2025</h3>
            </div>
            <p className="text-xl font-semibold mb-2">Organized by CBAC</p>
            <p className="text-lg">Cambodian Craft Beer Association</p>
            <p className="text-amber-200 mt-2">
              Botanico Craft Beer Garden, Street 29, Phnom Penh
            </p>
          </div>

          <div className="border-t border-white/20 pt-6">
            <p className="text-amber-200">
              © 2025 Cambodian Craft Beer Association. Celebrating Cambodia's
              finest craft beers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
