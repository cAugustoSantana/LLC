export default function Contact() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Contact</h2>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed max-w-3xl">
          For partnerships, software projects, or business inquiries, reach out
          directly.
        </p>
        <div className="space-y-2">
          <p className="text-gray-700">30DDM LLC – Delaware, USA</p>
          <p className="text-gray-700">
            <a
              href="mailto:contact@30ddm.com"
              className="text-black hover:underline font-medium"
            >
              contact@30ddm.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

