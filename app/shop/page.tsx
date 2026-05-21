export default function Shop() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="py-24 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          MAFI BROS SHOP
        </h1>

        <p className="mt-6 text-zinc-400 max-w-2xl mx-auto">
          Premium streetwear collections designed for bold identity,
          modern culture, and futuristic fashion.
        </p>
      </section>

      {/* PRODUCT GRID */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* HOODIE */}
          <div className="bg-zinc-900 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300">

            <img
              src="/products/hoodies/black-hoodie.png"
              alt="Black Hoodie"
              className="w-full aspect-square object-cover"
            />

            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Signature Hoodie
              </h2>

              <p className="mt-2 text-zinc-400">
                Premium heavyweight streetwear hoodie.
              </p>

              <p className="mt-4 text-lg font-semibold">
                $89 NZD
              </p>

              <button className="mt-6 w-full bg-white text-black py-3 rounded-xl font-medium hover:bg-zinc-200 transition">
                View Product
              </button>
            </div>
          </div>

          {/* SWEATSHIRT */}
          <div className="bg-zinc-900 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300">

            <img
             src="/products/sweatshirts/570375252_1138103878040926_4317697155350400515_n.jpg"
              alt="Sweatshirt"
              className="w-full aspect-square object-cover"
            />

            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Designed Sweatshirt
              </h2>

              <p className="mt-2 text-zinc-400">
                Clean urban styling with premium comfort.
              </p>

              <p className="mt-4 text-lg font-semibold">
                $79 NZD
              </p>

              <button className="mt-6 w-full bg-white text-black py-3 rounded-xl font-medium hover:bg-zinc-200 transition">
                View Product
              </button>
            </div>
          </div>

          {/* TSHIRT */}
          <div className="bg-zinc-900 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300">

            <img
              src="/products/tshirts/567745892_616592984782626_8962103299778400472_n.jpg"
              alt="Tshirt"
              className="w-full aspect-square object-cover"
            />

            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Logo Tshirt
              </h2>

              <p className="mt-2 text-zinc-400">
                Minimal modern streetwear essential.
              </p>

              <p className="mt-4 text-lg font-semibold">
                $59 NZD
              </p>

              <button className="mt-6 w-full bg-white text-black py-3 rounded-xl font-medium hover:bg-zinc-200 transition">
                View Product
              </button>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}