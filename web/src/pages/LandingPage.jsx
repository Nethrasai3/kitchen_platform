import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fff8f0] font-sans text-gray-900">
      {/* Hero Section with Parallax */}
      <section
        className="relative h-[100vh] bg-fixed bg-center bg-cover flex items-center justify-center text-center"
        style={{
          backgroundImage: "url('/images/landingpage/spices.jpg')",
        }}
      >
        {/* Overlay */}
        {/* <div className="absolute inset-0 bg-black bg-opacity-50"></div> */}

        {/* Changed to gray-900 with 5% opacity */}
        {/* Hero Content */}
        <div className="relative z-10 px-4 max-w-3xl top-24">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#FFD600] drop-shadow-lg">
            Bagara Box 220
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white drop-shadow-sm">
            Taste Telangana’s finest — Bagara Rice, Chicken Curry, Mutton Curry,
            and Chicken Fry with Pappucharu, served fresh in Alwal.
          </p>
          <Link
            to="/pos"
            className="mt-6 inline-block bg-[#E31837] text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-[#c9152f] transition"
          >
            Order Now
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 md:px-20 bg-[#fff8f0] text-center">
        <h2 className="text-3xl font-bold text-[#E31837] mb-6">Our Story</h2>
        <p className="text-gray-700 max-w-3xl mx-auto">
          Located on Hi-Tension Road, Alwal, Hyderabad — Bagara Box 220 is your
          go-to spot for authentic Telangana comfort food. We blend the warmth
          of home-cooked meals with the fast, fresh service of a modern kitchen.
          Whether it’s the rich aroma of mutton curry or the tang of pappucharu,
          every dish is made to satisfy both heart and hunger.
        </p>
      </section>

      {/* Signature Dishes */}
      <section className="py-16 px-6 md:px-12 bg-[#FFFAE6]">
        <h3 className="text-3xl font-bold text-center text-[#E31837] mb-10">
          Our Specialities
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Bagara Rice & Chicken Curry",
              img: "https://images.unsplash.com/photo-1604908177522-4322e045bd12?q=80&w=800&auto=format&fit=crop",
              desc: "Classic Telangana chicken curry served with aromatic bagara rice.",
            },
            {
              name: "Bagara Rice & Mutton Curry",
              img: "https://images.unsplash.com/photo-1633945274405-b6c7f2e9eeb5?q=80&w=800&auto=format&fit=crop",
              desc: "Tender mutton cooked in rich Telangana spices with fragrant bagara rice.",
            },
            {
              name: "Chicken Fry with Pappucharu",
              img: "https://images.unsplash.com/photo-1617196039397-6e1c5e80f703?q=80&w=800&auto=format&fit=crop",
              desc: "Crispy chicken fry paired with tangy, comforting pappucharu.",
            },
          ].map((dish, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:scale-105 transform transition"
            >
              <img
                src={dish.img}
                alt={dish.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h4 className="text-xl font-semibold text-[#E31837]">
                  {dish.name}
                </h4>
                <p className="mt-2 text-gray-600">{dish.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#E31837] text-white text-center py-6">
        <p>📍 Hi-Tension Road, Alwal, Hyderabad, Telangana</p>
        <p>☎ +91-XXXXXXXXXX</p>
        <p className="text-sm mt-2">
          © {new Date().getFullYear()} Bagara Box 220. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default LandingPage;
