 'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  SunIcon,
  BoltIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  BuildingOffice2Icon,
  CpuChipIcon,
  Battery100Icon,
} from '@heroicons/react/24/outline';

export default function Home() {
  const featuredInsight = {
    title:
      'Powering Industry, Delivering Sustainability: PLTS untuk Industri sebagai Solusi Transisi Energi Masa Depan',
    excerpt:
      'Bagaimana PLTS membantu industri menekan biaya energi, meningkatkan reliability operasional, dan memenuhi target ESG—dengan ROI yang terukur.',
    href: '/blog',
    meta: 'Insight • Industrial Solar • ROI',
  };

  const keyBenefits = [
    {
      title: 'Reduce Operational Energy Costs',
      description:
        'Cut electricity bills with predictable solar LCOE and long-term tariff protection.',
      icon: BoltIcon,
    },
    {
      title: 'High Efficiency & Scalable Systems',
      description:
        'From rooftop to utility-scale plants—modular designs that grow with your demand.',
      icon: SunIcon,
    },
    {
      title: 'Sustainable & Low Carbon Footprint',
      description:
        'Support ESG commitments with measurable CO2 reduction and cleaner operations.',
      icon: LightBulbIcon,
    },
    {
      title: 'Reliable Power for Industrial Operations',
      description:
        'Hybrid setups and monitoring improve availability and operational continuity.',
      icon: ShieldCheckIcon,
    },
  ];

  const solutions = [
    {
      title: 'Industrial Rooftop Solar',
      description:
        'Maximize idle roof area to offset daytime loads for factories and warehouses.',
      href: '/solutions',
      icon: BuildingOffice2Icon,
    },
    {
      title: 'Ground Mounted Solar Plants',
      description:
        'High-output PV fields for industrial parks and energy-intensive operations.',
      href: '/solutions',
      icon: SunIcon,
    },
    {
      title: 'Hybrid Solar + Grid Systems',
      description:
        'Optimize solar self-consumption while keeping grid reliability and redundancy.',
      href: '/solutions',
      icon: CpuChipIcon,
    },
    {
      title: 'Energy Storage (BESS)',
      description:
        'Peak shaving, backup power, and better load management for 24/7 operations.',
      href: '/solutions',
      icon: Battery100Icon,
    },
  ];

  const industries = [
    {
      title: 'Manufacturing',
      description: 'Process loads, compressors, and production lines.',
    },
    {
      title: 'Mining',
      description: 'Remote sites, high consumption, and hybrid reliability needs.',
    },
    {
      title: 'Data Centers',
      description: 'Power stability, efficiency, and sustainability reporting.',
    },
    {
      title: 'Oil & Gas',
      description: 'Operational continuity with measured emissions reduction.',
    },
    {
      title: 'Agriculture & Cold Storage',
      description: 'Cooling, pumping, and seasonal demand optimization.',
    },
  ];

  const caseStudies = [
    {
      title: 'Industrial Rooftop PV for a Manufacturing Plant',
      meta: '2.4 MWp • Est. savings Rp 6.1B/year • Payback 4.8 years',
      href: '/case-studies',
    },
    {
      title: 'Hybrid PV + BESS for 24/7 Operations',
      meta: '1.1 MWp + 2.0 MWh • Peak shaving • Improved uptime',
      href: '/case-studies',
    },
    {
      title: 'Ground Mount Solar for Industrial Park Expansion',
      meta: '8.0 MWp • Phaseable build • Long-term tariff hedge',
      href: '/case-studies',
    },
  ];

  const latestInsights = [
    {
      title: 'Industrial Solar Trends: What’s Driving Adoption in 2025',
      excerpt: 'Key shifts in policy, financing models, and technology efficiency.',
      href: '/blog',
      meta: 'Trend • Market',
    },
    {
      title: 'Energy Cost Analysis for Factories: Where Solar Delivers the Fastest ROI',
      excerpt: 'How to map load profiles to PV sizing and realistic payback.',
      href: '/blog',
      meta: 'Analysis • ROI',
    },
    {
      title: 'Sustainability & ESG: Reporting CO2 Reduction from PV Projects',
      excerpt: 'A practical approach to measurement, verification, and dashboards.',
      href: '/blog',
      meta: 'ESG • Reporting',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="Solar panels in an industrial area"
            fill
            className="w-full h-full object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-900/70" />
        </div>
        
        <div className="relative pt-32 pb-24 sm:pt-48 sm:pb-32 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-sm font-semibold tracking-widest text-yellow-300/90 uppercase">
              Solar for Industry
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Powering Industry with <span className="text-yellow-400">Reliable Solar Energy</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-300">
              Reduce operating costs, cut carbon, and secure long-term ROI with solar systems designed for factories and industrial facilities.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/contact"
                className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-yellow-500 to-orange-500 hover:opacity-90 md:py-4 md:text-lg md:px-10 transition-all duration-300"
              >
                Get Free Energy Assessment <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/solutions"
                className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-700 hover:bg-gray-600 md:py-4 md:text-lg md:px-10 transition-colors duration-300"
              >
                Explore Industrial Solutions
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                Featured Insight
              </h2>
              <p className="mt-3 text-gray-600">
                Wawasan teknis dan bisnis yang fokus pada efisiensi, reliability, dan ROI untuk sektor industri.
              </p>
              <div className="mt-6">
                <Link
                  href="/blog"
                  className="inline-flex items-center text-sm font-semibold text-yellow-700 hover:text-yellow-800"
                >
                  Browse all articles <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <Link
                href={featuredInsight.href}
                className="group block rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-8">
                  <p className="text-xs font-semibold tracking-widest uppercase text-slate-500">
                    {featuredInsight.meta}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 group-hover:text-gray-950">
                    {featuredInsight.title}
                  </h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {featuredInsight.excerpt}
                  </p>
                  <div className="mt-6 inline-flex items-center text-sm font-semibold text-yellow-700 group-hover:text-yellow-800">
                    Read article <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          <div className="mt-14">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                  Key Benefits for Industrial & Commercial Sectors
                </h2>
                <p className="mt-3 text-gray-600">
                  Engineering-focused outcomes—built around uptime, performance, and measurable savings.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {keyBenefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, duration: 0.45 }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-yellow-50">
                    <benefit.icon className="h-6 w-6 text-yellow-600" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-gray-900">{benefit.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                  Solutions Overview
                </h2>
                <p className="mt-3 text-gray-600">
                  Solar architectures tailored for industrial load profiles and operational constraints.
                </p>
              </div>
              <Link
                href="/solutions"
                className="hidden sm:inline-flex items-center text-sm font-semibold text-yellow-700 hover:text-yellow-800"
              >
                Explore solutions <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {solutions.map((solution) => (
                <Link
                  key={solution.title}
                  href={solution.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-yellow-50">
                    <solution.icon className="h-6 w-6 text-yellow-600" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-gray-900 group-hover:text-gray-950">
                    {solution.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{solution.description}</p>
                  <div className="mt-4 inline-flex items-center text-sm font-semibold text-yellow-700 group-hover:text-yellow-800">
                    Learn more <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                Industries We Serve
              </h2>
              <p className="mt-3 text-gray-600">
                Practical deployment patterns for energy-intensive sites and mission-critical facilities.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {industries.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-gray-900 p-8 sm:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Technology & Innovation
              </h2>
              <p className="mt-3 text-gray-300">
                A modern stack for industrial reliability—built around monitoring, control, and optimization.
              </p>
              <div className="mt-8 space-y-4">
                <div className="rounded-2xl bg-gray-800/60 p-5">
                  <p className="text-sm font-semibold text-yellow-300">High-efficiency PV modules</p>
                  <p className="mt-2 text-sm text-gray-300">
                    Optimized for industrial environments with high output per area and long service life.
                  </p>
                </div>
                <div className="rounded-2xl bg-gray-800/60 p-5">
                  <p className="text-sm font-semibold text-yellow-300">Smart inverters & monitoring</p>
                  <p className="mt-2 text-sm text-gray-300">
                    Real-time telemetry, alerts, and performance ratios to keep generation predictable.
                  </p>
                </div>
                <div className="rounded-2xl bg-gray-800/60 p-5">
                  <p className="text-sm font-semibold text-yellow-300">AI-based energy optimization</p>
                  <p className="mt-2 text-sm text-gray-300">
                    Forecast-driven dispatch for better self-consumption and peak reduction.
                  </p>
                </div>
                <div className="rounded-2xl bg-gray-800/60 p-5">
                  <p className="text-sm font-semibold text-yellow-300">Grid integration & SCADA</p>
                  <p className="mt-2 text-sm text-gray-300">
                    Site-level controls aligned with protection and operational requirements.
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="/technology"
                  className="inline-flex items-center text-sm font-semibold text-white hover:text-yellow-200"
                >
                  Explore technology <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                  Case Studies Preview
                </h2>
                <p className="mt-3 text-gray-600">
                  A quick snapshot of industrial projects—capacity, savings, and payback.
                </p>
              </div>
              <Link
                href="/case-studies"
                className="hidden sm:inline-flex items-center text-sm font-semibold text-yellow-700 hover:text-yellow-800"
              >
                View all case studies <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {caseStudies.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-gray-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-600">{item.meta}</p>
                  <div className="mt-5 inline-flex items-center text-sm font-semibold text-yellow-700 group-hover:text-yellow-800">
                    Explore project <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                  Latest Insights & Blog
                </h2>
                <p className="mt-3 text-gray-600">
                  Industrial solar trends, energy cost analysis, and sustainability-focused engineering notes.
                </p>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center text-sm font-semibold text-yellow-700 hover:text-yellow-800"
              >
                Go to blog <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {latestInsights.map((post) => (
                <Link
                  key={post.title}
                  href={post.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <p className="text-xs font-semibold tracking-widest uppercase text-slate-500">
                    {post.meta}
                  </p>
                  <h3 className="mt-3 text-base font-bold text-gray-900 group-hover:text-gray-950">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">{post.excerpt}</p>
                  <div className="mt-5 inline-flex items-center text-sm font-semibold text-yellow-700 group-hover:text-yellow-800">
                    Read more <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-3xl bg-gray-900 px-8 py-10 sm:px-12 sm:py-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Start Your Industrial Solar Journey Today
                </h2>
                <p className="mt-3 text-gray-300">
                  Get a fast, engineering-first assessment: load profile, site constraints, system sizing, and ROI assumptions.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-yellow-500 to-orange-500 px-8 py-3 text-base font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  Request Consultation <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center rounded-md bg-gray-700 px-8 py-3 text-base font-semibold text-white hover:bg-gray-600 transition-colors"
                >
                  Read Insights
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
