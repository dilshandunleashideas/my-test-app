'use client';

import { useState } from 'react';

const plans = [
  {
    title: 'Freelancer',
    description: 'The essentials to provide your best work for clients.',
    price: 19,
    features: [
      '5 products',
      'Up to 1,000 subscribers',
      'Basic analytics',
      '48-hour support response time',
    ],
    popular: false,
  },
  {
    title: 'Startup',
    description: 'A plan that scales with your rapidly growing business.',
    price: 29,
    features: [
      '25 products',
      'Up to 10,000 subscribers',
      'Advanced analytics',
      '24-hour support response time',
      'Marketing automations',
    ],
    popular: true,
  },
  {
    title: 'Enterprise',
    description: 'Dedicated support and infrastructure for your company.',
    price: 59,
    features: [
      'Unlimited products',
      'Unlimited subscribers',
      'Advanced analytics',
      '1-hour, dedicated support response time',
      'Marketing automations',
      'Custom reporting tools',
    ],
    popular: false,
  },
];

export default function PricingPlans() {
  const [billingCycle, setBillingCycle] = useState<'Monthly' | 'Annually'>('Monthly');

  return (
    <section className="py-16 px-4 md:px-16 bg-white dark:bg-gray-950 relative">
      {/* Billing Cycle Toggle */}
      <div className="flex justify-center mb-10">
        <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-1 flex items-center space-x-1">
          {['Monthly', 'Annually'].map((cycle) => (
            <button
              key={cycle}
              onClick={() => setBillingCycle(cycle as 'Monthly' | 'Annually')}
              className={`px-4 py-1 rounded-full text-sm font-medium ${
                billingCycle === cycle
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-700 dark:text-gray-300'
              }`}
            >
              {cycle}
            </button>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative border rounded-2xl p-6 shadow-sm transition-all ${
              plan.popular
                ? 'border-purple-600 ring-2 ring-purple-600'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            {/* Popular badge */}
            {plan.popular && (
              <div className="absolute top-4 right-4 bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-1 rounded-full">
                Hot Choice
              </div>
            )}

            {/* Title and Description */}
            <h3 className="text-xl font-semibold mb-2">{plan.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{plan.description}</p>

            {/* Price */}
            <div className="text-3xl font-bold mb-4">
              ${billingCycle === 'Annually' ? plan.price * 10 : plan.price}
              <span className="text-base font-medium text-gray-600">
                {billingCycle === 'Annually' ? ' /year' : ' /month'}
              </span>
            </div>

            {/* Button */}
            <button
              className={`w-full py-2 font-semibold rounded-md mb-6 ${
                plan.popular
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : 'border border-purple-600 text-purple-600 hover:bg-purple-50'
              } transition`}
            >
              Buy plan
            </button>

            {/* Features */}
            <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
