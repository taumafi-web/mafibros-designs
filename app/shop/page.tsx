export default function Shop() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">

        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-white/10 blur-[140px] rounded-full"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-32 text-center">

          <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm">
            MAFI BROS COLLECTION
          </p>

          <h1 className="mt-6 text-6xl md:text-8xl font-black tracking-tight leading-none">

            PREMIUM
            <br />
            STREETWEAR

          </h1>

          <p className="mt-8 max-w-2xl mx-auto text-zinc-400 text-lg leading-relaxed">

            Designed for bold identity, modern culture, and futuristic expression.

          </p>

        </div>

      </section>

      {/* FILTER BAR */}
      <section className="border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap gap-4 justify-center">

          <button className="px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition">
            All
          </button>

          <button className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/10 transition">
            Hoodies
          </button>

          <button className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/10 transition">
            Tees
          </button>

          <button className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/10 transition">
            Caps
          </button>

          <button className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/10 transition">
            Accessories
          </button>

        </div>

      </section>

      {/* PRODUCT GRID */}
      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* PRODUCT CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition duration-300">

              {/* IMAGE */}
              <div className="relative aspect-square overflow-hidden bg-zinc-800">

                <div className="absolute inset-0 bg-zinc-700 group-hover:scale-110 transition duration-700"></div>

                {/* TAG */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-white text-black text-xs font-bold rounded-full">
                  NEW
                </div>

              </div>

              {/* INFO */}
              <div className="p-6">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-2xl font-semibold">
                      Signature Hoodie
                    </h2>

                    <p className="mt-2 text-zinc-400">
                      Premium oversized fit
                    </p>

                  </div>

                  <p className="text-lg font-semibold">
                    $89
                  </p>

                </div>

                <button className="mt-6 w-full py-4 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition">
                  Add To Cart
                </button>

              </div>

            </div>

            {/* PRODUCT CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition duration-300">

              <div className="relative aspect-square overflow-hidden bg-zinc-800">

                <div className="absolute inset-0 bg-zinc-600 group-hover:scale-110 transition duration-700"></div>

              </div>

              <div className="p-6">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-2xl font-semibold">
                      Urban Tee
                    </h2>

                    <p className="mt-2 text-zinc-400">
                      Minimal street collection
                    </p>

                  </div>

                  <p className="text-lg font-semibold">
                    $49
                  </p>

                </div>

                <button className="mt-6 w-full py-4 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition">
                  Add To Cart
                </button>

              </div>

            </div>

            {/* PRODUCT CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition duration-300">

              <div className="relative aspect-square overflow-hidden bg-zinc-800">

                <div className="absolute inset-0 bg-zinc-500 group-hover:scale-110 transition duration-700"></div>

                <div className="absolute top-4 left-4 px-3 py-1 bg-zinc-900 border border-white/10 text-xs rounded-full">
                  LIMITED
                </div>

              </div>

              <div className="p-6">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-2xl font-semibold">
                      Street Cap
                    </h2>

                    <p className="mt-2 text-zinc-400">
                      Everyday premium wear
                    </p>

                  </div>

                  <p className="text-lg font-semibold">
                    $39
                  </p>

                </div>

                <button className="mt-6 w-full py-4 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition">
                  Add To Cart
                </button>

              </div>

            </div>

            {/* PRODUCT CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition duration-300">

              <div className="relative aspect-square overflow-hidden bg-zinc-800">

                <div className="absolute inset-0 bg-zinc-400 group-hover:scale-110 transition duration-700"></div>

              </div>

              <div className="p-6">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-2xl font-semibold">
                      Graphic Tee
                    </h2>

                    <p className="mt-2 text-zinc-400">
                      Modern creative design
                    </p>

                  </div>

                  <p className="text-lg font-semibold">
                    $55
                  </p>

                </div>

                <button className="mt-6 w-full py-4 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition">
                  Add To Cart
                </button>

              </div>

            </div>

            {/* PRODUCT CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition duration-300">

              <div className="relative aspect-square overflow-hidden bg-zinc-800">

                <div className="absolute inset-0 bg-zinc-300 group-hover:scale-110 transition duration-700"></div>

              </div>

              <div className="p-6">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-2xl font-semibold">
                      Heavyweight Hoodie
                    </h2>

                    <p className="mt-2 text-zinc-400">
                      Luxury comfort fit
                    </p>

                  </div>

                  <p className="text-lg font-semibold">
                    $99
                  </p>

                </div>

                <button className="mt-6 w-full py-4 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition">
                  Add To Cart
                </button>

              </div>

            </div>

            {/* PRODUCT CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition duration-300">

              <div className="relative aspect-square overflow-hidden bg-zinc-800">

                <div className="absolute inset-0 bg-zinc-200 group-hover:scale-110 transition duration-700"></div>

              </div>

              <div className="p-6">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-2xl font-semibold">
                      Essential Beanie
                    </h2>

                    <p className="mt-2 text-zinc-400">
                      Cold season collection
                    </p>

                  </div>

                  <p className="text-lg font-semibold">
                    $35
                  </p>

                </div>

                <button className="mt-6 w-full py-4 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition">
                  Add To Cart
                </button>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="border-t border-white/10 py-24">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm">
            MAFI BROS.
          </p>

          <h2 className="mt-6 text-5xl md:text-6xl font-black leading-tight">

            BUILT FOR
            <br />
            MODERN CULTURE

          </h2>

          <p className="mt-8 text-zinc-400 text-lg leading-relaxed">

            Premium streetwear inspired by confidence, identity, and futuristic design.

          </p>

          <button className="mt-10 px-10 py-5 bg-white text-black rounded-full font-semibold hover:scale-105 transition">

            Continue Shopping

          </button>

        </div>

      </section>

    </main>
  );
}