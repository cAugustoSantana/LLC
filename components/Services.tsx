export default function Services() {
  const services = [
    {
      title: "Event Technology",
      description:
        "Ticketing systems, access control, and attendee management tools.",
      exampleUrl: "https://www.acceso.do/en",
    },
    {
      title: "E-commerce & Payments",
      description:
        "Online storefront and payment infrastructure for our in-house brands.",
      exampleUrl: "https://cobain.do/",
    },
    {
      title: "Custom Software & Internal Tools",
      description:
        "Purpose-built operational tools and future SaaS products.",
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">What We Build</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors flex flex-col"
            >
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4 flex-grow">
                {service.description}
              </p>
              {service.exampleUrl && (
                <a
                  href={service.exampleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-black hover:text-gray-700 transition-colors inline-flex items-center gap-1 mt-auto"
                >
                  View Example
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

