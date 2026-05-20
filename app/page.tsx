export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div className="text-xl font-black tracking-[0.2em]">
            MAFI BROS.
          </div>

          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-zinc-300">

            <a href="/" className="hover:text-white transition">
              Home
            </a>

            <a href="/shop" className="hover:text-white transition">
              Shop
            </a>

            <a href="/studio" className="hover:text-white transition">
              Studio
            </a>

            <a href="/about" className="hover:text-white transition">
              About
            </a>

            <a href="/contact" className="hover:text-white transition">
              Contact
            </a>

          </div>

        </div>

      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6">

        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-black to-black"></div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-white/10 blur-[140px] rounded-full"></div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl">

          <p className="uppercase tracking-[0.4em] text-zinc-400 text-sm">
            Streetwear • Design Studio • Creative Brand
          </p>

          <h1 className="mt-6 text-6xl md:text-8xl font-black leading-none tracking-tight">

            DESIGNING
            <br />
            DIGITAL POWER

          </h1>

          <p className="mt-8 text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">

            Premium streetwear, futuristic visuals, and modern digital design
            crafted for brands that want to stand out.

          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

            <a
              href="/shop"
              className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-105 transition"
            >
              Shop Collection
            </a>

            <a
              href="/studio"
              className="px-8 py-4 border border-white/20 rounded-full hover:bg-white/10 transition"
            >
              View Portfolio
            </a>

          </div>

        </div>

      </section>

      {/* FEATURE GRID */}
      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="aspect-square rounded-3xl bg-zinc-900 border border-white/10"></div>

            <div className="aspect-square rounded-3xl bg-zinc-800 border border-white/10"></div>

            <div className="aspect-square rounded-3xl bg-zinc-700 border border-white/10"></div>

          </div>

        </div>

      </section>

      {/* BRAND STATEMENT */}
      <section className="py-32 border-t border-white/10">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm">
            MAFI BROS.
          </p>

          <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight">

            Built For Bold
            <br />
            Expression

          </h2>

          <p className="mt-8 text-zinc-400 text-lg leading-relaxed">

            MAFI BROS DESIGNS blends modern street culture with cinematic digital
            aesthetics — creating visuals, apparel, and experiences that feel
            futuristic, confident, and premium.

          </p>

        </div>

      </section>

      {/* FEATURED COLLECTION */}
      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex items-center justify-between">

            <h2 className="text-4xl font-black">
              Featured Collection
            </h2>

            <a
              href="/shop"
              className="text-zinc-400 hover:text-white transition"
            >
              View All →
            </a>

          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition">

              <div className="aspect-square bg-zinc-800 overflow-hidden">

                <div className="w-full h-full bg-zinc-700 group-hover:scale-110 transition duration-500"></div>

              </div>

              <div className="p-6">

                <p className="text-xl font-semibold">
                  Signature Hoodie
                </p>

                <p className="mt-2 text-zinc-400">
                  Premium Streetwear
                </p>

              </div>

            </div>

            {/* CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition">

              <div className="aspect-square bg-zinc-800 overflow-hidden">

                <div className="w-full h-full bg-zinc-600 group-hover:scale-110 transition duration-500"></div>

              </div>

              <div className="p-6">

                <p className="text-xl font-semibold">
                  Urban Tee
                </p>

                <p className="mt-2 text-zinc-400">
                  Minimal Collection
                </p>

              </div>

            </div>

            {/* CARD */}
            <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition">

              <div className="aspect-square bg-zinc-800 overflow-hidden">

                <div className="w-full h-full bg-zinc-500 group-hover:scale-110 transition duration-500"></div>

              </div>

              <div className="p-6">

                <p className="text-xl font-semibold">
                  Street Cap
                </p>

                <p className="mt-2 text-zinc-400">
                  Everyday Wear
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            <div>

              <h3 className="text-2xl font-black tracking-wide">
                MAFI BROS.
              </h3>

              <p className="mt-4 text-zinc-500 leading-relaxed">

                Premium streetwear and futuristic digital design experiences.

              </p>

            </div>

            <div>

              <h4 className="font-semibold uppercase tracking-widest text-sm">
                Navigation
              </h4>

              <div className="mt-6 flex flex-col gap-3 text-zinc-400">

                <a href="/">Home</a>
                <a href="/shop">Shop</a>
                <a href="/studio">Studio</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>

              </div>

            </div>

            <div>

              <h4 className="font-semibold uppercase tracking-widest text-sm">
                Socials
              </h4>

              <div className="mt-6 flex flex-col gap-3 text-zinc-400">

                <a href="#">Instagram</a>
                <a href="#">TikTok</a>
                <a href="#">Facebook</a>

              </div>

            </div>

          </div>

          <div className="mt-16 text-sm text-zinc-600">

            © {new Date().getFullYear()} MAFI BROS DESIGNS.
            All rights reserved.

          </div>

        </div>

      </footer>

    </main>
  );
}