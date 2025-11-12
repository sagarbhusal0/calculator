import Calculator from "@/components/Calculator";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-black">
      <main className="flex min-h-screen flex-col items-center justify-center px-4 py-6 sm:p-6 pb-32 safe-area-padding">
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Scientific Calculator
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm">
            Modern • Beautiful • Powerful
          </p>
        </div>
        
        <Calculator />
        
        <div className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-gray-400 max-w-md px-4">
          <p>Use your keyboard for quick input • Press ESC to clear • Enter for equals</p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
