import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from bg-gray-50 to bg-gray-100 flex items-center justify-center">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl text-gray-900 font-bold mb-6">Inventory Management</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">Streamline your inventory.</p>
          <div className="flex gap-4 justify-center">
            <Link href="/sign-in" className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors">Sign In</Link>
            <Link href="#" className="bg-white text-black-600 px-8 py-3 rounded-lg font-semibold border-2 border-black hover:bg-black hover:text-white">Learn More</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
