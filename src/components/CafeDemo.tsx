"use client";
import React from "react";
import {
  Menu,
  X,
  Star,
  Coffee,
  Pizza,
  UtensilsCrossed,
  ChevronRight,
  Clock,
  MapPin,
} from "lucide-react";

export function CafeDemo() {
  const [mobileMenu, setMobileMenu] = React.useState(false);

  const menuItems = [
    {
      name: "Italian Pizza",
      category: "Pizza",
      price: "$18",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200",
    },
    {
      name: "Classic Burger",
      category: "Burger",
      price: "$14",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200",
    },
    {
      name: "Creamy Pasta",
      category: "Pasta",
      price: "$16",
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200",
    },
    {
      name: "Cold Coffee",
      category: "Drinks",
      price: "$8",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200",
    },
    {
      name: "Chocolate Dessert",
      category: "Dessert",
      price: "$10",
      image:
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1200",
    },
    {
      name: "Club Sandwich",
      category: "Snack",
      price: "$12",
      image:
        "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=1200",
    },
  ];

  return (
    <div className="bg-[#0B0B0B] text-white overflow-x-hidden">

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="h-20 flex items-center justify-between">

            <h1 className="text-3xl font-bold">
              Urban<span className="text-amber-400">Bite</span>
            </h1>

            <nav className="hidden lg:flex gap-8 text-sm text-gray-300">
              <a href="#about" className="hover:text-amber-400 transition">
                About
              </a>

              <a href="#menu" className="hover:text-amber-400 transition">
                Menu
              </a>

              <a href="#gallery" className="hover:text-amber-400 transition">
                Gallery
              </a>

              <a href="#reviews" className="hover:text-amber-400 transition">
                Reviews
              </a>

              <a href="#contact" className="hover:text-amber-400 transition">
                Contact
              </a>
            </nav>

            <button className="hidden lg:block bg-amber-500 hover:bg-amber-400 transition px-6 py-3 rounded-full font-medium text-black">
              Reserve Table
            </button>

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden"
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>

          {mobileMenu && (
            <div className="lg:hidden pb-6 flex flex-col gap-4">
              <a href="#about">About</a>
              <a href="#menu">Menu</a>
              <a href="#gallery">Gallery</a>
              <a href="#reviews">Reviews</a>
              <a href="#contact">Contact</a>
            </div>
          )}
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552566626-52f8b828add9?w=2000')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">

          <div className="max-w-3xl">

            <span className="bg-amber-500/20 border border-amber-500/30 text-amber-400 px-5 py-2 rounded-full text-sm">
              Premium Restaurant & Café
            </span>

            <h1 className="mt-8 text-5xl md:text-7xl font-bold leading-tight">
              Fresh Food,
              <br />
              Great Coffee &
              <br />
              Memorable Moments
            </h1>

            <p className="text-gray-300 text-lg mt-8 max-w-xl">
              Enjoy handcrafted pizzas, juicy burgers, artisan coffee,
              delicious desserts and an unforgettable dining experience.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-amber-500 text-black px-8 py-4 rounded-full font-semibold hover:bg-amber-400 transition">
                Explore Menu
              </button>

              <button className="border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 transition">
                Book Table
              </button>
            </div>

            {/* Floating Stats */}

            <div className="grid grid-cols-3 gap-4 mt-14 max-w-xl">

              <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl">
                <h3 className="text-2xl font-bold text-amber-400">5000+</h3>
                <p className="text-sm text-gray-300">Happy Customers</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl">
                <h3 className="text-2xl font-bold text-amber-400">4.9★</h3>
                <p className="text-sm text-gray-300">Google Rating</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl">
                <h3 className="text-2xl font-bold text-amber-400">25+</h3>
                <p className="text-sm text-gray-300">Food Items</p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-28 px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"
            alt=""
            className="rounded-3xl w-full h-[600px] object-cover"
          />

          <div>

            <span className="text-amber-400 uppercase tracking-widest">
              About Us
            </span>

            <h2 className="text-5xl font-bold mt-4">
              More Than Just A Restaurant
            </h2>

            <p className="text-gray-400 mt-8 leading-8 text-lg">
              Urban Bite brings together gourmet dining, premium coffee,
              handcrafted recipes and a warm atmosphere where every visit
              becomes a memorable experience.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="bg-[#151515] p-6 rounded-3xl">
                <Pizza className="text-amber-400 mb-4" />
                <h3 className="font-semibold text-xl">
                  Fresh Ingredients
                </h3>
                <p className="text-gray-400 mt-2">
                  Daily sourced ingredients and authentic recipes.
                </p>
              </div>

              <div className="bg-[#151515] p-6 rounded-3xl">
                <Coffee className="text-amber-400 mb-4" />
                <h3 className="font-semibold text-xl">
                  Premium Coffee
                </h3>
                <p className="text-gray-400 mt-2">
                  Freshly brewed artisan coffee every day.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FEATURED MENU */}
      <section
        id="menu"
        className="py-28 bg-[#111111]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">
            <span className="text-amber-400 uppercase tracking-widest">
              Featured Menu
            </span>

            <h2 className="text-5xl font-bold mt-4">
              Most Loved Dishes
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {menuItems.map((item, index) => (
              <div
                key={index}
                className="bg-[#181818] rounded-3xl overflow-hidden border border-white/10 hover:border-amber-400/40 transition group"
              >

                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6">

                  <span className="text-xs bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full">
                    {item.category}
                  </span>

                  <h3 className="text-2xl font-semibold mt-4">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 mt-3">
                    Deliciously prepared by our expert chefs using
                    premium ingredients.
                  </p>

                  <div className="flex justify-between items-center mt-6">

                    <span className="text-2xl font-bold text-amber-400">
                      {item.price}
                    </span>

                    <button className="flex items-center gap-2 text-amber-400">
                      Order
                      <ChevronRight size={18} />
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

            {/* CHEF SPECIAL */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1400"
                alt="Chef Special Pizza"
                className="rounded-[40px] w-full h-[600px] object-cover"
              />

              <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/10">
                <p className="text-gray-400 text-sm">Starting From</p>
                <h3 className="text-3xl font-bold text-amber-400">
                  $24.99
                </h3>
              </div>
            </div>

            <div>

              <span className="text-amber-400 uppercase tracking-widest">
                Chef Recommendation
              </span>

              <h2 className="text-5xl font-bold mt-4 leading-tight">
                Truffle Supreme
                <br />
                Wood Fired Pizza
              </h2>

              <p className="text-gray-400 mt-8 text-lg leading-8">
                Crafted with imported mozzarella, truffle oil,
                roasted mushrooms and fresh basil leaves. Our
                signature pizza is baked in a traditional stone
                oven for the perfect crispy crust.
              </p>

              <div className="grid grid-cols-2 gap-5 mt-10">

                <div className="bg-[#151515] p-5 rounded-2xl">
                  <h4 className="text-amber-400 text-xl font-bold">
                    100%
                  </h4>
                  <p className="text-gray-400">
                    Fresh Ingredients
                  </p>
                </div>

                <div className="bg-[#151515] p-5 rounded-2xl">
                  <h4 className="text-amber-400 text-xl font-bold">
                    20 Min
                  </h4>
                  <p className="text-gray-400">
                    Average Serving Time
                  </p>
                </div>

              </div>

              <button className="mt-10 bg-amber-500 hover:bg-amber-400 transition text-black px-8 py-4 rounded-full font-semibold">
                Order Special Dish
              </button>

            </div>

          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-28 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">

            <span className="text-amber-400 uppercase tracking-widest">
              Why Choose Us
            </span>

            <h2 className="text-5xl font-bold mt-4">
              Crafted For Food Lovers
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-[#181818] p-8 rounded-3xl border border-white/10 hover:border-amber-400/30 transition">
              <Pizza className="text-amber-400 mb-5" size={40} />

              <h3 className="text-xl font-semibold mb-3">
                Fresh Recipes
              </h3>

              <p className="text-gray-400">
                Every dish prepared fresh using premium quality ingredients.
              </p>
            </div>

            <div className="bg-[#181818] p-8 rounded-3xl border border-white/10 hover:border-amber-400/30 transition">
              <Coffee className="text-amber-400 mb-5" size={40} />

              <h3 className="text-xl font-semibold mb-3">
                Premium Drinks
              </h3>

              <p className="text-gray-400">
                Artisan coffees, mocktails and refreshing beverages.
              </p>
            </div>

            <div className="bg-[#181818] p-8 rounded-3xl border border-white/10 hover:border-amber-400/30 transition">
              <UtensilsCrossed
                className="text-amber-400 mb-5"
                size={40}
              />

              <h3 className="text-xl font-semibold mb-3">
                Expert Chefs
              </h3>

              <p className="text-gray-400">
                Passionate culinary experts creating unforgettable flavors.
              </p>
            </div>

            <div className="bg-[#181818] p-8 rounded-3xl border border-white/10 hover:border-amber-400/30 transition">
              <Star className="text-amber-400 mb-5" size={40} />

              <h3 className="text-xl font-semibold mb-3">
                Top Rated
              </h3>

              <p className="text-gray-400">
                Loved by thousands of customers with excellent reviews.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* FOOD GALLERY */}
      <section
        id="gallery"
        className="py-28 px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <span className="text-amber-400 uppercase tracking-widest">
              Gallery
            </span>

            <h2 className="text-5xl font-bold mt-4">
              Delicious Moments
            </h2>

          </div>

          <div className="grid md:grid-cols-4 gap-5">

            <div className="space-y-5">

              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200"
                alt=""
                className="rounded-3xl object-cover h-72 w-full hover:scale-[1.03] transition"
              />

              <img
                src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200"
                alt=""
                className="rounded-3xl object-cover h-96 w-full hover:scale-[1.03] transition"
              />

            </div>

            <div className="space-y-5">

              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200"
                alt=""
                className="rounded-3xl object-cover h-96 w-full hover:scale-[1.03] transition"
              />

              <img
                src="https://images.unsplash.com/photo-1559847844-5315695dadae?w=1200"
                alt=""
                className="rounded-3xl object-cover h-72 w-full hover:scale-[1.03] transition"
              />

            </div>

            <div className="space-y-5">

              <img
                src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200"
                alt=""
                className="rounded-3xl object-cover h-72 w-full hover:scale-[1.03] transition"
              />

              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200"
                alt=""
                className="rounded-3xl object-cover h-96 w-full hover:scale-[1.03] transition"
              />

            </div>

            <div className="space-y-5">

              <img
                src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1200"
                alt=""
                className="rounded-3xl object-cover h-96 w-full hover:scale-[1.03] transition"
              />

              <img
                src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1200"
                alt=""
                className="rounded-3xl object-cover h-72 w-full hover:scale-[1.03] transition"
              />

            </div>

          </div>

        </div>
      </section>

      {/* INSTAGRAM FEED */}
      <section className="py-28 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">

            <span className="text-amber-400 uppercase tracking-widest">
              Instagram
            </span>

            <h2 className="text-5xl font-bold mt-4">
              Follow Our Food Journey
            </h2>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200"
              alt=""
              className="rounded-3xl h-72 object-cover w-full"
            />

            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200"
              alt=""
              className="rounded-3xl h-72 object-cover w-full"
            />

            <img
              src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1200"
              alt=""
              className="rounded-3xl h-72 object-cover w-full"
            />

            <img
              src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200"
              alt=""
              className="rounded-3xl h-72 object-cover w-full"
            />

          </div>

        </div>
      </section>

            {/* TESTIMONIALS */}
      <section
        id="reviews"
        className="py-28 px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <span className="text-amber-400 uppercase tracking-widest">
              Testimonials
            </span>

            <h2 className="text-5xl font-bold mt-4">
              What Our Customers Say
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              {
                name: "Sarah Johnson",
                review:
                  "Amazing food, beautiful ambience and fantastic service. The pizzas were absolutely delicious.",
              },
              {
                name: "Michael Carter",
                review:
                  "One of the best restaurant experiences I've had. Highly recommend the burgers and desserts.",
              },
              {
                name: "Emma Wilson",
                review:
                  "Stylish interiors, great coffee and wonderful staff. Perfect place for family dinners.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#151515] p-8 rounded-3xl border border-white/10 hover:border-amber-400/30 transition"
              >
                <div className="flex gap-1 text-amber-400 mb-5">
                  ★★★★★
                </div>

                <p className="text-gray-400 leading-7">
                  "{item.review}"
                </p>

                <div className="flex items-center gap-4 mt-8">

                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center text-black font-bold">
                    {item.name.charAt(0)}
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      {item.name}
                    </h4>

                    <p className="text-sm text-gray-500">
                      Verified Customer
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* RESERVATION CTA */}
      <section
        id="contact"
        className="py-28 px-6 lg:px-10"
      >
        <div className="max-w-6xl mx-auto">

          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-[40px] p-12 lg:p-20 text-center">

            <span className="uppercase tracking-widest text-black font-semibold">
              Reservation
            </span>

            <h2 className="text-4xl md:text-6xl font-bold text-black mt-6">
              Reserve Your Table
              <br />
              Today
            </h2>

            <p className="text-black/80 max-w-2xl mx-auto mt-6 text-lg">
              Experience exceptional food, premium drinks and unforgettable
              moments with your friends and family.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-10">

              <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-neutral-900 transition">
                Book A Table
              </button>

              <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-neutral-200 transition">
                View Menu
              </button>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#080808] border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

            {/* Brand */}
            <div>

              <h2 className="text-3xl font-bold">
                Urban<span className="text-amber-400">Bite</span>
              </h2>

              <p className="text-gray-400 mt-5 leading-7">
                A premium restaurant & café offering gourmet food,
                handcrafted beverages and memorable dining experiences.
              </p>

            </div>

            {/* Quick Links */}
            <div>

              <h3 className="font-semibold text-lg mb-5">
                Quick Links
              </h3>

              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#about" className="hover:text-amber-400">
                    About
                  </a>
                </li>

                <li>
                  <a href="#menu" className="hover:text-amber-400">
                    Menu
                  </a>
                </li>

                <li>
                  <a href="#gallery" className="hover:text-amber-400">
                    Gallery
                  </a>
                </li>

                <li>
                  <a href="#reviews" className="hover:text-amber-400">
                    Reviews
                  </a>
                </li>
              </ul>

            </div>

            {/* Contact */}
            <div>

              <h3 className="font-semibold text-lg mb-5">
                Contact
              </h3>

              <div className="space-y-4 text-gray-400">

                <div className="flex gap-3 items-center">
                  <MapPin size={18} />
                  <span>Downtown City Center</span>
                </div>

                <div className="flex gap-3 items-center">
                  <Clock size={18} />
                  <span>9:00 AM - 11:00 PM</span>
                </div>

              </div>

            </div>

            {/* Newsletter */}
            <div>

              <h3 className="font-semibold text-lg mb-5">
                Newsletter
              </h3>

              <p className="text-gray-400 mb-4">
                Subscribe for offers and updates.
              </p>

              <div className="flex flex-col gap-3">

                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-[#151515] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-amber-400"
                />

                <button className="bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-xl py-3 transition">
                  Subscribe
                </button>

              </div>

            </div>

          </div>

          {/* Bottom Footer */}

          <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between gap-4">

            <p className="text-gray-500">
              © 2026 Urban Bite (AzyByte Technologies). All rights reserved.
            </p>

            <p className="text-gray-500">
              Designed with ❤️ for Demo by AzyByte Technologies.
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
}