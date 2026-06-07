export function PropertyDemo() {
  const properties = [
    {
      title: "Luxury Sky Villa",
      location: "Mumbai",
      price: "₹8.5 Cr",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
      title: "Modern Penthouse",
      location: "Bangalore",
      price: "₹5.2 Cr",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
    },
    {
      title: "Beachfront Villa",
      location: "Goa",
      price: "₹12 Cr",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    },
    {
      title: "Luxury Apartment",
      location: "Delhi",
      price: "₹3.8 Cr",
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
    },
    {
      title: "Green Valley Home",
      location: "Pune",
      price: "₹2.5 Cr",
      image:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
    },
    {
      title: "Urban Loft",
      location: "Hyderabad",
      price: "₹4.1 Cr",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    },
  ];

  return (
    <div className="bg-white text-gray-900">

      {/* HERO */}
      <section className="relative h-[92vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative text-center text-white max-w-5xl px-6">

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Find & Invest in Luxury Properties
          </h1>

          <p className="mt-5 text-lg text-gray-200">
            Buy premium villas, apartments & commercial spaces
          </p>

          {/* SEARCH BAR */}
          <div className="mt-10 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-4 flex flex-col md:flex-row gap-3">

            <input
              className="flex-1 px-4 py-3 rounded-xl text-black outline-none"
              placeholder="Search city, locality..."
            />

            <select className="px-4 py-3 rounded-xl text-black outline-none">
              <option>Property Type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Office</option>
              <option>Plot</option>
            </select>

            <select className="px-4 py-3 rounded-xl text-black outline-none">
              <option>Budget</option>
              <option>Under 1 Cr</option>
              <option>1–5 Cr</option>
              <option>5 Cr+</option>
            </select>

            <button className="bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition">
              Search
            </button>

          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-10 bg-gray-50 text-center">
        <div className="grid md:grid-cols-4 max-w-6xl mx-auto text-gray-600 font-medium">
          <p>🏡 25,000+ Listings</p>
          <p>🏢 6,000+ Agents</p>
          <p>⭐ 4.9 Rating</p>
          <p>🌍 120+ Cities</p>
        </div>
      </section>

      {/* PROPERTY LISTINGS */}
      <section className="py-20 px-6 max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center mb-12">
          Featured Properties for Sale
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {properties.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden shadow hover:shadow-2xl transition bg-white group"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">

                <h3 className="font-semibold text-lg">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.location}
                </p>

                <p className="mt-3 font-bold text-lg">
                  {item.price}
                </p>

                <button className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition">
                  View Details
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* LOCATIONS */}
      <section className="bg-gray-50 py-20 text-center">

        <h2 className="text-3xl font-bold mb-10">
          Popular Locations
        </h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">

          {["Mumbai", "Delhi", "Bangalore", "Goa", "Pune", "Hyderabad", "Chennai", "Dubai"].map(
            (city, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer"
              >
                {city}
              </div>
            )
          )}

        </div>
      </section>

      {/* WHY INVEST */}
      <section className="py-20 text-center px-6 max-w-5xl mx-auto">

        <h2 className="text-3xl font-bold mb-10">
          Why Invest With Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-gray-600">

          <div>
            <h3 className="font-semibold text-black">Verified Listings</h3>
            <p className="mt-2">100% genuine properties</p>
          </div>

          <div>
            <h3 className="font-semibold text-black">Best Market Price</h3>
            <p className="mt-2">Direct owner deals</p>
          </div>

          <div>
            <h3 className="font-semibold text-black">Legal Assistance</h3>
            <p className="mt-2">Complete documentation support</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-24 text-center">

        <h2 className="text-4xl font-bold">
          Start Your Property Journey Today
        </h2>

        <p className="text-gray-300 mt-3">
          Explore premium listings & connect with agents
        </p>

        <button className="mt-8 bg-white text-black px-8 py-3 rounded-xl hover:scale-105 transition">
          Browse Properties
        </button>

      </section>

    </div>
  );
}