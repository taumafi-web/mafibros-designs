export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50">

      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          MAFIBROS. DESIGNS
        </h1>

        <div className="flex gap-4 text-sm">
          <button className="text-gray-500 hover:text-black">Projects</button>
          <button className="text-gray-500 hover:text-black">Settings</button>
          <button className="text-gray-500 hover:text-black">Logout</button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto py-10 px-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Your Projects</h2>

          <button className="bg-black text-white px-5 py-2 rounded-xl hover:scale-105 transition">
            + New Design
          </button>
        </div>

        <div className="bg-white rounded-2xl border p-12 text-center">
          <p className="text-gray-500 mb-4">
            You haven’t created any designs yet
          </p>

          <button className="bg-black text-white px-6 py-3 rounded-xl hover:scale-105 transition">
            Create Your First Design 🚀
          </button>
        </div>
      </section>

    </main>
  );
}