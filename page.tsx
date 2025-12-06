import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#F7F5F2] text-[#1A1A1A] overflow-x-hidden">
    
      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center px-8 text-center pt-32">
        <h1 className="text-6xl font-semibold tracking-tight mb-6">
          AI Receipt & Inventory Automation
        </h1>
        <p className="text-xl text-[#5C4B37] max-w-2xl leading-relaxed">
          Capture every receipt. Extract every detail. Automate your entire 
          back-office workflow with effortless precision.
        </p>
      </section>

      {/* DIVIDER */}
      <div className="h-px w-full bg-black/10"></div>

      {/* FEATURE SECTION 1 */}
      <section className="min-h-[80vh] flex items-center px-16 py-24">
        <div className="w-1/2 pr-10">
          <h2 className="text-4xl font-semibold mb-4">Instant OCR Extraction</h2>
          <p className="text-lg text-[#5C4B37] leading-relaxed">
            Upload or photograph a receipt. Our system identifies items, prices,
            quantities, vendor names, and timestamps with near-human accuracy.
          </p>
        </div>
        <div className="w-1/2 bg-white h-80 rounded-2xl shadow-md flex items-center justify-center">
          <span className="text-[#5C4B37] opacity-70">Visual Demo: Receipt Upload</span>
        </div>
      </section>

      {/* DARK RICH SECTION */}
      <section className="min-h-[80vh] bg-[#1A1A1A] text-white px-16 py-28 flex items-center">
        <div className="w-1/2 pr-10">
          <h2 className="text-4xl font-semibold mb-4">Automated Inventory Tracking</h2>
          <p className="text-lg leading-relaxed opacity-80">
            Every item purchased is added to your live inventory list.  
            Expirations, quantities, and restock alerts handled automatically.
          </p>
        </div>
        <div className="w-1/2 bg-[#F7F5F2] h-80 rounded-2xl shadow-lg flex items-center justify-center">
          <span className="text-[#5C4B37]">Visual Demo: Inventory Dashboard</span>
        </div>
      </section>

      {/* FEATURE SECTION 2 */}
      <section className="min-h-[80vh] flex items-center px-16 py-24">
        <div className="w-1/2 pr-10">
          <h2 className="text-4xl font-semibold mb-4">Smart Insights & Reports</h2>
          <p className="text-lg text-[#5C4B37] leading-relaxed">
            Track spending patterns, supplier performance, wastage trends,
            and profit-impacting metrics — effortlessly and automatically.
          </p>
        </div>
        <div className="w-1/2 bg-white h-80 rounded-2xl shadow-md flex items-center justify-center">
          <span className="text-[#5C4B37] opacity-70">Visual Demo: Insights</span>
        </div>
      </section>

      <div className="h-32"></div>
    </main>
  );
}
