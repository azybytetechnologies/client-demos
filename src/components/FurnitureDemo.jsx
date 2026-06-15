"use client"
import React, { useState, useEffect } from "react";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronRight,
  Star,
  Truck,
  ShieldCheck,
  Headphones,
  ArrowUp,
  MapPin,
} from "lucide-react";

const categories = [
  {
    name: "Sofas",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
  },
  {
    name: "Beds",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
  },
  {
    name: "Dining",
    image:
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500",
  },
  {
    name: "Wardrobes",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500",
  },
  {
    name: "Study",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
  },
  {
    name: "TV Units",
    image:
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500",
  },
  {
    name: "Recliners",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
  },
  {
    name: "Office",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500",
  },
];
const products = [
  {
    id: 1,
    name: "Luxury Fabric Sofa",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
    price: "₹34,999",
    oldPrice: "₹49,999",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Wooden Queen Bed",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    price: "₹28,999",
    oldPrice: "₹39,999",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Dining Set",
    image:
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800",
    price: "₹22,999",
    oldPrice: "₹31,999",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Office Chair",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800",
    price: "₹7,999",
    oldPrice: "₹11,999",
    rating: 4.6,
  },
  {
    id: 5,
    name: "Modern TV Unit",
    image:
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800",
    price: "₹12,999",
    oldPrice: "₹18,999",
    rating: 4.8,
  },
  {
    id: 6,
    name: "Premium Recliner",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
    price: "₹18,999",
    oldPrice: "₹25,999",
    rating: 4.9,
  },
];
const rooms = [
  {
    title: "Living Room",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
  },
  {
    title: "Bedroom",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800",
  },
  {
    title: "Dining Room",
    image:
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800",
  },
  {
    title: "Home Office",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
  },
];

export function FurnitureDemo() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#fafafa] min-h-screen">
    <div className="bg-[#ff7035] text-white text-center py-2 text-sm">
  Extra 20% OFF on Furniture | Free Delivery Across India
</div>

<header className="sticky top-0 z-50 bg-white shadow-sm">

  <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

    <h1 className="text-3xl font-bold text-[#ff7035]">
      FurniMart
    </h1>

    <div className="hidden md:flex flex-1 mx-10 relative">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2"
      />

      <input
        placeholder="Search furniture, decor, lighting..."
        className="w-full border rounded-full py-3 pl-12 pr-4"
      />
    </div>

    <div className="hidden md:flex items-center gap-6">

      <MapPin size={20} />

      <Heart size={22} />

      <User size={22} />

      <ShoppingCart size={22} />

    </div>

    <button
      className="md:hidden"
      onClick={() => setMobileMenu(!mobileMenu)}
    >
      {mobileMenu ? <X /> : <Menu />}
    </button>

  </div>
</header>

<div className="hidden lg:block border-b bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="flex gap-8 py-4 text-sm font-medium overflow-x-auto">

      {[
        "Furniture",
        "Sofas",
        "Beds",
        "Dining",
        "Storage",
        "Decor",
        "Lighting",
        "Office",
        "Outdoor",
      ].map((item) => (
        <button
          key={item}
          className="hover:text-[#ff7035]"
        >
          {item}
        </button>
      ))}

    </div>

  </div>

</div>

<section className="max-w-7xl mx-auto px-6 py-8">

  <div className="grid lg:grid-cols-3 gap-4">

    <div className="lg:col-span-2">

      <img
        src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600"
        alt=""
        className="rounded-xl h-[500px] w-full object-cover"
      />

    </div>

    <div className="space-y-4">

      <img
        src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800"
        alt=""
        className="rounded-xl h-[242px] w-full object-cover"
      />

      <img
        src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800"
        alt=""
        className="rounded-xl h-[242px] w-full object-cover"
      />

    </div>

  </div>

</section>


<section className="max-w-7xl mx-auto px-6 py-14">

  <div className="flex items-center justify-between mb-8">
    <h2 className="text-3xl font-bold">
      Shop By Category
    </h2>

    <button className="text-[#ff7035] flex items-center gap-1">
      View All <ChevronRight size={18} />
    </button>
  </div>

  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">

    {categories.map((item) => (
      <div
        key={item.name}
        className="group cursor-pointer text-center"
      >
        <div className="overflow-hidden rounded-full">
          <img
            src={item.image}
            alt={item.name}
            className="w-32 h-32 mx-auto object-cover group-hover:scale-110 transition duration-500"
          />
        </div>

        <p className="mt-4 font-medium">
          {item.name}
        </p>
      </div>
    ))}

  </div>

</section>


<section className="bg-white py-16">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-3xl font-bold mb-10">
      Shop By Room
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      {rooms.map((room) => (
        <div
          key={room.title}
          className="relative rounded-xl overflow-hidden group cursor-pointer"
        >
          <img
            src={room.image}
            alt=""
            className="h-80 w-full object-cover group-hover:scale-110 transition duration-700"
          />

          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute bottom-5 left-5 text-white">
            <h3 className="text-xl font-bold">
              {room.title}
            </h3>
          </div>
        </div>
      ))}

    </div>

  </div>

</section>

<section className="max-w-7xl mx-auto px-6 py-16">

  <h2 className="text-3xl font-bold mb-10">
    Trending Collections
  </h2>

  <div className="grid lg:grid-cols-4 gap-6">

    {[
      {
        title: "Modern Minimal",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000",
      },
      {
        title: "Luxury Living",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1000",
      },
      {
        title: "Scandinavian",
        image:
          "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1000",
      },
      {
        title: "Industrial",
        image:
          "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1000",
      },
    ].map((item) => (
      <div
        key={item.title}
        className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition"
      >
        <img
          src={item.image}
          alt=""
          className="h-60 w-full object-cover"
        />

        <div className="p-5">
          <h3 className="font-semibold text-lg">
            {item.title}
          </h3>
        </div>
      </div>
    ))}

  </div>

</section>

<section className="bg-white py-16">

  <div className="max-w-7xl mx-auto px-6">

    <div className="flex items-center justify-between mb-10">

      <h2 className="text-3xl font-bold">
        Featured Products
      </h2>

      <button className="text-[#ff7035]">
        View All
      </button>

    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

      {[...products, ...products].slice(0, 8).map((product,index) => (
        <div
          key={`${product.id}-${index}`}
          className="bg-white rounded-xl overflow-hidden border hover:shadow-xl transition group"
        >
          <div className="overflow-hidden">

            <img
              src={product.image}
              alt=""
              className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
            />

          </div>

          <div className="p-4">

            <div className="flex items-center justify-between">

              <h3 className="font-medium">
                {product.name}
              </h3>

              <Heart
                size={18}
                className="cursor-pointer"
              />

            </div>

            <div className="flex items-center gap-2 mt-3">

              <span className="font-bold text-lg">
                {product.price}
              </span>

              <span className="line-through text-gray-400">
                {product.oldPrice}
              </span>

            </div>

            <div className="flex items-center gap-1 mt-2">

              <Star
                size={15}
                fill="#fbbf24"
                color="#fbbf24"
              />

              <span className="text-sm">
                {product.rating}
              </span>

            </div>

            <button className="w-full bg-[#ff7035] text-white mt-4 py-3 rounded-lg">
              Add To Cart
            </button>

          </div>
        </div>
      ))}

    </div>

  </div>

</section>

<section className="max-w-7xl mx-auto px-6 py-16">

  <h2 className="text-3xl font-bold mb-10">
    Best Sellers
  </h2>

  <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

    {[...products, ...products].slice(0, 4).map((product) => (
      <div
        key={`best-${product.id}`}
        className="bg-white rounded-xl shadow-sm overflow-hidden"
      >
        <img
          src={product.image}
          alt=""
          className="h-64 w-full object-cover"
        />

        <div className="p-5">

          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
            Bestseller
          </span>

          <h3 className="mt-3 font-semibold">
            {product.name}
          </h3>

          <p className="text-[#ff7035] font-bold mt-2">
            {product.price}
          </p>

        </div>
      </div>
    ))}

  </div>

</section>

<section className="bg-white py-16">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-6">

      <div className="relative rounded-xl overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1500"
          alt=""
          className="h-[350px] w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center">

          <div className="text-white p-10">

            <h2 className="text-4xl font-bold">
              Summer Sale
            </h2>

            <p className="mt-4">
              Up To 50% OFF
            </p>

            <button className="bg-[#ff7035] px-6 py-3 rounded mt-6">
              Shop Now
            </button>

          </div>

        </div>

      </div>

      <div className="relative rounded-xl overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1500"
          alt=""
          className="h-[350px] w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center">

          <div className="text-white p-10">

            <h2 className="text-4xl font-bold">
              New Arrivals
            </h2>

            <p className="mt-4">
              Premium Collection
            </p>
            <button className="bg-[#ff7035] px-6 py-3 rounded mt-6">
              Explore
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

</section>


<section className="max-w-7xl mx-auto px-6 py-16">
  <h2 className="text-3xl font-bold mb-10">
    Interior Inspiration
  </h2>

  <div className="grid md:grid-cols-3 gap-6">
    <img
      src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"
      className="rounded-xl h-[500px] object-cover w-full"
      alt=""
    />
    <div className="space-y-6">
      <img
        src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200"
        className="rounded-xl h-[235px] object-cover w-full"
        alt=""
      />

      <img
        src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200"
        className="rounded-xl h-[235px] object-cover w-full"
        alt=""
      />
    </div>
    <img
      src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200"
      className="rounded-xl h-[500px] object-cover w-full"
      alt=""
    />
  </div>
</section>

<section className="bg-white py-20">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-3xl font-bold text-center mb-14">
      Why Shop With Us
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition">
        <Truck
          size={42}
          className="mx-auto text-[#ff7035] mb-4"
        />
        <h3 className="font-semibold text-lg">
          Free Delivery
        </h3>
        <p className="text-gray-500 mt-2 text-sm">
          Fast delivery across India.
        </p>
      </div>

      <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition">
        <ShieldCheck
          size={42}
          className="mx-auto text-[#ff7035] mb-4"
        />
        <h3 className="font-semibold text-lg">
          Warranty
        </h3>
        <p className="text-gray-500 mt-2 text-sm">
          Extended protection plans.
        </p>
      </div>
      <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition">
        <Headphones
          size={42}
          className="mx-auto text-[#ff7035] mb-4"
        />
        <h3 className="font-semibold text-lg">
          Support
        </h3>
        <p className="text-gray-500 mt-2 text-sm">
          24×7 customer assistance.
        </p>
      </div>

      <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition">
        <Star
          size={42}
          className="mx-auto text-[#ff7035] mb-4"
        />
        <h3 className="font-semibold text-lg">
          Trusted Brand
        </h3>
        <p className="text-gray-500 mt-2 text-sm">
          Thousands of happy customers.
        </p>
      </div>
    </div>
  </div>
</section>

<section className="py-20">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center mb-14">
      Customer Reviews
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      {[1, 2, 3].map((item) => (

        <div
          key={item}
          className="bg-white p-8 rounded-xl shadow-sm"
        >

          <div className="flex gap-1 mb-4">

            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={18}
                fill="#fbbf24"
                color="#fbbf24"
              />
            ))}
          </div>

          <p className="text-gray-600 leading-relaxed">
            Excellent quality furniture and very smooth
            delivery experience. The product looked even
            better than the images.
          </p>
          <div className="mt-6">
            <h4 className="font-semibold">
              Customer {item}
            </h4>
            <p className="text-sm text-gray-400">
              Verified Buyer
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


<section className="bg-white py-20">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid lg:grid-cols-2 gap-12">
      <div>
        <h2 className="text-3xl font-bold mb-6">
          Contact Us
        </h2>
        <p className="text-gray-500 mb-8">
          We'd love to hear from you. Reach out for product
          enquiries, support or partnership opportunities.
        </p>
        <div className="space-y-5">
          <div className="flex gap-4 items-center">
            <MapPin className="text-[#ff7035]" />
            <span>Ahmedabad, Gujarat, India</span>
          </div>
          <div className="flex gap-4 items-center">
            📞
            <span>+91 9876543210</span>
          </div>
          <div className="flex gap-4 items-center">
            ✉️
            <span>support@furnimart.com</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-8">
        <div className="space-y-4">
          <input
            placeholder="Name"
            className="w-full border rounded-lg px-4 py-3"
          />
          <input
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-3"
          />
          <textarea
            rows="5"
            placeholder="Message"
            className="w-full border rounded-lg px-4 py-3"
          />
          <button className="bg-[#ff7035] text-white px-8 py-3 rounded-lg">
            Send Message
          </button>
        </div>
      </div>
    </div>
  </div>

</section>

<footer className="bg-[#222] text-white">

  <div className="max-w-7xl mx-auto px-6 py-16">

    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">

      <div>

        <h2 className="text-3xl font-bold text-[#ff7035]">
          FurniMart
        </h2>

        <p className="mt-4 text-gray-400 text-sm">
          Premium furniture marketplace inspired by modern living.
        </p>

      </div>

      <div>

        <h3 className="font-semibold mb-4">
          Furniture
        </h3>

        <ul className="space-y-2 text-gray-400 text-sm">
          <li>Sofas</li>
          <li>Beds</li>
          <li>Dining</li>
          <li>Storage</li>
        </ul>

      </div>

      <div>

        <h3 className="font-semibold mb-4">
          Home Decor
        </h3>

        <ul className="space-y-2 text-gray-400 text-sm">
          <li>Wall Art</li>
          <li>Lighting</li>
          <li>Mirrors</li>
          <li>Rugs</li>
        </ul>

      </div>

      <div>

        <h3 className="font-semibold mb-4">
          Support
        </h3>

        <ul className="space-y-2 text-gray-400 text-sm">
          <li>Contact</li>
          <li>Returns</li>
          <li>Warranty</li>
          <li>Help Center</li>
        </ul>

      </div>

      <div>

        <h3 className="font-semibold mb-4">
          Follow Us
        </h3>

        <ul className="space-y-2 text-gray-400 text-sm">
          <li>Instagram</li>
          <li>Facebook</li>
          <li>Pinterest</li>
          <li>Youtube</li>
        </ul>

      </div>

    </div>

    <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-500">
      © 2026 FurniMart. All Rights Reserved.
    </div>

  </div>

</footer>

{
  mobileMenu && (
    <div className="fixed inset-0 z-50 bg-black/40 lg:hidden">

      <div className="bg-white w-[280px] h-full p-6">

        <button
          onClick={() => setMobileMenu(false)}
          className="mb-8"
        >
          <X />
        </button>

        <div className="space-y-5">

          {[
            "Furniture",
            "Sofas",
            "Beds",
            "Dining",
            "Storage",
            "Decor",
            "Lighting",
            "Office",
          ].map((item) => (
            <div
              key={item}
              className="font-medium"
            >
              {item}
            </div>
          ))}

        </div>

      </div>

    </div>
  )
}

<a
  href="#"
  className="fixed bottom-6 left-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl text-2xl z-50"
>
  💬
</a>

{
  showTop && (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="fixed bottom-6 right-6 bg-[#ff7035] text-white p-4 rounded-full shadow-xl z-50"
    >
      <ArrowUp size={20} />
    </button>
  )
}

    </div>
  );
}