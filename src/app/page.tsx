import Link from "next/link";
import { demoRegistry } from "@/lib/demoRegistry";

export default function Home() {
  return (
    <div className="p-10 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-2">
        🚀 Client Demo Hub
      </h1>

      <p className="text-gray-500 mb-8">
        Select a demo to preview landing pages
      </p>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6">

        {Object.entries(demoRegistry).map(([slug, demo]) => (

          /* ✅ REPLACED CARD WITH DIV */
          <div
            key={slug}
            className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition duration-300"
          >

            {/* TITLE */}
            <h2 className="text-xl font-semibold text-gray-900">
              {demo.title}
            </h2>

            {/* DESCRIPTION */}
            <p className="text-gray-500 mt-2 text-sm">
              {demo.description}
            </p>

            {/* BUTTON */}
            <Link
              href={`/demos/${slug}`}
              className="inline-block mt-5 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              View Demo →
            </Link>

          </div>
        ))}

      </div>
    </div>
  );
}