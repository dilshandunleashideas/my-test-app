import React from 'react'

export default function PricingSection() {
  return (
    <section className="bg-white w-full px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="border-b border-gray-200 pb-8 mb-8">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
            Why you should upgrade to Flowbite Pro
          </h2>
          <p className="text-gray-500 text-base max-w-3xl">
            Here at Flowbite we focus on markets where technology, innovation, and capital can unlock long-term value.
          </p>
        </div>

        {/* Columns container with vertical centering */}
        <div className="lg:flex lg:items-center lg:gap-12">
          {/* Left Column */}
          <div className="flex-1 space-y-10 mb-12 lg:mb-0">
            {[
              {
                icon: '🏢',
                title: 'Industry analysis',
                desc: 'Benchmark your company against the industry to inform your growth strategy and analyze market trends.',
              },
              {
                icon: '🏙️',
                title: 'Company analysis',
                desc: 'Uncover competitor digital strategies and deep dive into any company’s digital footprint.',
              },
              {
                icon: '📱',
                title: 'App analysis',
                desc: 'Analyze app industry trends and discover audience interests to learn which apps are gaining traction in the app ecosystem.',
              },
              {
                icon: '👥',
                title: 'Audience analysis',
                desc: 'Benchmark your company against the industry to inform your growth strategy and analyze market trends.',
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="text-xl bg-gray-100 p-2 rounded">{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">{item.title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column (Pricing Card) */}
          <div className="flex-1 max-w-md w-full mx-auto bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900">Pro Plan</h3>
            <p className="text-gray-500 text-sm mt-1 mb-4">
              Best for large scale uses and extended redistribution rights.
            </p>
            <div className="text-4xl font-extrabold text-gray-900 mb-4">
              $599<span className="text-base font-medium text-gray-600"> per month</span>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-2.5 rounded-lg mb-6">
              Upgrade now
            </button>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 text-sm text-gray-700">
              {[
                'A/B Testing',
                '24/7 Email & Chat Support',
                'Custom Branding',
                'Creative Assistant',
                'Website Builder',
                'Advanced Segmentation',
                'Multivariate Testing',
                'Comparative Reporting',
                'Custom Templates',
                'Dynamic Content',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <svg
                    className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 5.707 10.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
