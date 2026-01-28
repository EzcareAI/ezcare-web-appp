/**
 * Science Sources Page
 * 
 * Displays all credible research sources backing EZCare's
 * health recommendations and approach.
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  allSources,
  sourceInfo,
  getCategoryLabel,
  getSourcesByCategory,
  ScienceCategory,
  ScienceSource,
} from '@/lib/science-links';

const categories: ScienceCategory[] = [
  'nutrition',
  'sleep',
  'stress',
  'exercise',
  'habits',
  'weight-management',
  'longevity',
];

function SourceCard({ source }: { source: ScienceSource }) {
  const info = sourceInfo[source.source];

  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-[#00BCD4] hover:shadow-md"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="font-semibold text-gray-900 leading-tight">
          {source.title}
        </h3>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${info.color}`}>
          {info.icon} {info.name}
        </span>
      </div>
      <p className="mb-3 text-sm text-gray-600 leading-relaxed">
        {source.description}
      </p>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span className="rounded-full bg-gray-100 px-2.5 py-1">
          {getCategoryLabel(source.category)}
        </span>
        {source.year && (
          <span>{source.year}</span>
        )}
      </div>
      {source.journal && (
        <p className="mt-2 text-xs italic text-gray-400">
          {source.journal}
        </p>
      )}
    </a>
  );
}

export default function ScienceSourcesPage() {
  const [activeCategory, setActiveCategory] = useState<ScienceCategory | 'all'>('all');
  const [activeSource, setActiveSource] = useState<ScienceSource['source'] | 'all'>('all');

  const filteredSources = allSources.filter(source => {
    const matchesCategory = activeCategory === 'all' || source.category === activeCategory;
    const matchesSource = activeSource === 'all' || source.source === activeSource;
    return matchesCategory && matchesSource;
  });

  const sourceProviders = Object.keys(sourceInfo) as ScienceSource['source'][];

  return (
    <div className="min-h-screen bg-linear-to-br from-[#E0F7FA] via-[#B2EBF2] to-[#80DEEA]">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-white/20 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto max-w-5xl px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-600 transition-colors hover:text-[#00BCD4]"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back</span>
            </Link>
            <div className="text-sm text-gray-500">
              {filteredSources.length} sources
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        {/* Hero Section */}
        <div className="mb-10 text-center">
          <div className="mb-4 text-5xl">🔬</div>
          <h1 className="mb-4 text-3xl font-bold text-[#263238]">
            Science Behind EZCare
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-[#37474F]">
            Our approach is grounded in peer-reviewed research from leading health institutions. 
            Explore the scientific foundation of our recommendations.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Research Sources', value: allSources.length, icon: '📚' },
            { label: 'Harvard Studies', value: allSources.filter(s => s.source === 'harvard').length, icon: '🎓' },
            { label: 'PubMed Papers', value: allSources.filter(s => s.source === 'pubmed').length, icon: '🔬' },
            { label: 'NIH References', value: allSources.filter(s => s.source === 'nih').length, icon: '🏥' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white/90 p-4 text-center shadow-sm">
              <div className="text-2xl">{stat.icon}</div>
              <div className="mt-1 text-2xl font-bold text-[#00BCD4]">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Category Filter */}
          <div>
            <h3 className="mb-2 text-sm font-medium text-gray-700">Filter by Topic</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  activeCategory === 'all'
                    ? 'bg-[#00BCD4] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                All Topics
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    activeCategory === category
                      ? 'bg-[#00BCD4] text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {getCategoryLabel(category)}
                </button>
              ))}
            </div>
          </div>

          {/* Source Filter */}
          <div>
            <h3 className="mb-2 text-sm font-medium text-gray-700">Filter by Source</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveSource('all')}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  activeSource === 'all'
                    ? 'bg-[#263238] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                All Sources
              </button>
              {sourceProviders.map((provider) => (
                <button
                  key={provider}
                  onClick={() => setActiveSource(provider)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    activeSource === provider
                      ? `${sourceInfo[provider].color} shadow-md`
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {sourceInfo[provider].icon} {sourceInfo[provider].name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sources Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSources.map((source) => (
            <SourceCard key={source.id} source={source} />
          ))}
        </div>

        {filteredSources.length === 0 && (
          <div className="rounded-xl bg-white/80 py-16 text-center">
            <div className="text-4xl">🔍</div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No sources found</h3>
            <p className="mt-2 text-gray-600">Try adjusting your filters</p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-12 rounded-xl bg-white/60 p-6 text-center">
          <p className="text-sm text-gray-600">
            <strong>Disclaimer:</strong> The research linked here is for educational purposes only. 
            Always consult with qualified healthcare professionals before making changes to your 
            health regimen. EZCare does not provide medical advice, diagnosis, or treatment.
          </p>
        </div>
      </main>
    </div>
  );
}
