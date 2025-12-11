export default function Hero() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
          30DDM LLC
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6">
          Software & Digital Services
        </h2>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl leading-relaxed">
          30DDM LLC is a software and digital services company that develops
          cloud-based applications, operates e-commerce and online payment
          infrastructure for its own brands, and builds business software
          solutions.
        </p>
        <a
          href="mailto:contact@30ddm.com"
          className="inline-block bg-black text-white px-8 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors"
        >
          Contact
        </a>
      </div>
    </section>
  );
}

