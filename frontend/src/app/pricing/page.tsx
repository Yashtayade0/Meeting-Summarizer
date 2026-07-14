'use client';
import Link from 'next/link';
import { Check, ArrowLeft } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      features: [
        '10 meetings per month',
        'Basic transcription',
        'Summary generation',
        'Action item extraction',
        'Email support',
      ],
    },
    {
      name: 'Pro',
      price: '$29',
      description: 'For professional teams',
      features: [
        'Unlimited meetings',
        'Advanced transcription',
        'Priority processing',
        'Custom integrations',
        'Priority support',
        'Team collaboration',
        'Analytics dashboard',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: [
        'Everything in Pro',
        'Dedicated infrastructure',
        'Custom AI models',
        'Advanced security',
        'SLA guarantee',
        'Dedicated support',
        'Custom contracts',
      ],
    },
  ];

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <div className="text-center mb-16">
          <h1 className="text-4xl font-semibold text-text-primary mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Choose the plan that works best for you. All plans include core features with no hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card p-8 relative ${
                plan.popular ? 'border-primary shadow-[0_0_0_1px_rgba(99,102,241,0.3)]' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="badge-primary px-3 py-1">Most Popular</span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-text-secondary mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-semibold text-text-primary">
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="text-text-secondary">/month</span>
                  )}
                </div>
              </div>

              <button
                className={
                  plan.popular ? 'btn-primary w-full mb-6' : 'btn-secondary w-full mb-6'
                }
              >
                Get Started
              </button>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
