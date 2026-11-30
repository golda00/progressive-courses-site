import React, { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { techDomains, techPoolMeta } from '../data/techPool'

const domainIcons = {
  fullstack: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  'machine-learning': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  ),
  'artificial-intelligence': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  'programming-languages': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  'data-science': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  'cloud-computing': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
  'mobile-development': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  cybersecurity: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  'design-cad': (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  ),
  blockchain: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
}

const themeStyles = {
  indigo: {
    bubbleBg: 'from-indigo-50 via-white to-cyan-50/80',
    activeRing: 'ring-2 ring-indigo-500 border-indigo-400 shadow-lg shadow-indigo-100',
    idleBorder: 'border-indigo-200/80 hover:border-indigo-400 hover:shadow-md',
    iconBg: 'bg-indigo-600 text-white shadow-indigo-200',
    orb: 'bg-indigo-400/15',
    badge: 'bg-indigo-100/90 text-indigo-700 border-indigo-200',
    miniPill: 'bg-white/90 text-indigo-700 border-indigo-200/80',
    panelBorder: 'border-indigo-200',
    panelHeader: 'from-indigo-600 via-indigo-600 to-cyan-600',
    pillActive: 'bg-indigo-600 text-white border-indigo-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-700',
    topicChip: 'bg-indigo-50/70 text-indigo-900 border-indigo-200/80 hover:bg-indigo-600 hover:text-white hover:border-indigo-600',
    groupTag: 'text-indigo-700 bg-indigo-100/70',
    subCardBg: 'bg-gradient-to-br from-white to-indigo-50/40 border-indigo-100',
    accentDot: 'bg-indigo-500',
  },
  emerald: {
    bubbleBg: 'from-emerald-50 via-white to-teal-50/80',
    activeRing: 'ring-2 ring-emerald-500 border-emerald-400 shadow-lg shadow-emerald-100',
    idleBorder: 'border-emerald-200/80 hover:border-emerald-400 hover:shadow-md',
    iconBg: 'bg-emerald-600 text-white shadow-emerald-200',
    orb: 'bg-emerald-400/15',
    badge: 'bg-emerald-100/90 text-emerald-700 border-emerald-200',
    miniPill: 'bg-white/90 text-emerald-700 border-emerald-200/80',
    panelBorder: 'border-emerald-200',
    panelHeader: 'from-emerald-600 via-teal-600 to-cyan-600',
    pillActive: 'bg-emerald-600 text-white border-emerald-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300 hover:text-emerald-700',
    topicChip: 'bg-emerald-50/70 text-emerald-900 border-emerald-200/80 hover:bg-emerald-600 hover:text-white hover:border-emerald-600',
    groupTag: 'text-emerald-700 bg-emerald-100/70',
    subCardBg: 'bg-gradient-to-br from-white to-emerald-50/40 border-emerald-100',
    accentDot: 'bg-emerald-500',
  },
  violet: {
    bubbleBg: 'from-violet-50 via-white to-fuchsia-50/80',
    activeRing: 'ring-2 ring-violet-500 border-violet-400 shadow-lg shadow-violet-100',
    idleBorder: 'border-violet-200/80 hover:border-violet-400 hover:shadow-md',
    iconBg: 'bg-violet-600 text-white shadow-violet-200',
    orb: 'bg-fuchsia-400/15',
    badge: 'bg-violet-100/90 text-violet-700 border-violet-200',
    miniPill: 'bg-white/90 text-violet-700 border-violet-200/80',
    panelBorder: 'border-violet-200',
    panelHeader: 'from-violet-600 via-purple-600 to-fuchsia-600',
    pillActive: 'bg-violet-600 text-white border-violet-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-violet-300 hover:text-violet-700',
    topicChip: 'bg-violet-50/70 text-violet-900 border-violet-200/80 hover:bg-violet-600 hover:text-white hover:border-violet-600',
    groupTag: 'text-violet-700 bg-violet-100/70',
    subCardBg: 'bg-gradient-to-br from-white to-violet-50/40 border-violet-100',
    accentDot: 'bg-violet-500',
  },
  amber: {
    bubbleBg: 'from-amber-50 via-white to-orange-50/80',
    activeRing: 'ring-2 ring-amber-500 border-amber-400 shadow-lg shadow-amber-100',
    idleBorder: 'border-amber-200/80 hover:border-amber-400 hover:shadow-md',
    iconBg: 'bg-amber-600 text-white shadow-amber-200',
    orb: 'bg-orange-400/15',
    badge: 'bg-amber-100/90 text-amber-800 border-amber-200',
    miniPill: 'bg-white/90 text-amber-800 border-amber-200/80',
    panelBorder: 'border-amber-200',
    panelHeader: 'from-amber-600 via-orange-600 to-rose-500',
    pillActive: 'bg-amber-600 text-white border-amber-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-amber-300 hover:text-amber-700',
    topicChip: 'bg-amber-50/70 text-amber-950 border-amber-200/80 hover:bg-amber-600 hover:text-white hover:border-amber-600',
    groupTag: 'text-amber-800 bg-amber-100/80',
    subCardBg: 'bg-gradient-to-br from-white to-amber-50/40 border-amber-100',
    accentDot: 'bg-amber-500',
  },
  sky: {
    bubbleBg: 'from-sky-50 via-white to-blue-50/80',
    activeRing: 'ring-2 ring-sky-500 border-sky-400 shadow-lg shadow-sky-100',
    idleBorder: 'border-sky-200/80 hover:border-sky-400 hover:shadow-md',
    iconBg: 'bg-sky-600 text-white shadow-sky-200',
    orb: 'bg-sky-400/15',
    badge: 'bg-sky-100/90 text-sky-700 border-sky-200',
    miniPill: 'bg-white/90 text-sky-700 border-sky-200/80',
    panelBorder: 'border-sky-200',
    panelHeader: 'from-sky-600 via-blue-600 to-indigo-600',
    pillActive: 'bg-sky-600 text-white border-sky-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-sky-300 hover:text-sky-700',
    topicChip: 'bg-sky-50/70 text-sky-900 border-sky-200/80 hover:bg-sky-600 hover:text-white hover:border-sky-600',
    groupTag: 'text-sky-700 bg-sky-100/70',
    subCardBg: 'bg-gradient-to-br from-white to-sky-50/40 border-sky-100',
    accentDot: 'bg-sky-500',
  },
  cyan: {
    bubbleBg: 'from-cyan-50 via-white to-sky-50/80',
    activeRing: 'ring-2 ring-cyan-500 border-cyan-400 shadow-lg shadow-cyan-100',
    idleBorder: 'border-cyan-200/80 hover:border-cyan-400 hover:shadow-md',
    iconBg: 'bg-cyan-600 text-white shadow-cyan-200',
    orb: 'bg-cyan-400/15',
    badge: 'bg-cyan-100/90 text-cyan-800 border-cyan-200',
    miniPill: 'bg-white/90 text-cyan-800 border-cyan-200/80',
    panelBorder: 'border-cyan-200',
    panelHeader: 'from-cyan-600 via-sky-600 to-blue-600',
    pillActive: 'bg-cyan-600 text-white border-cyan-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-cyan-300 hover:text-cyan-700',
    topicChip: 'bg-cyan-50/70 text-cyan-950 border-cyan-200/80 hover:bg-cyan-600 hover:text-white hover:border-cyan-600',
    groupTag: 'text-cyan-800 bg-cyan-100/70',
    subCardBg: 'bg-gradient-to-br from-white to-cyan-50/40 border-cyan-100',
    accentDot: 'bg-cyan-500',
  },
  teal: {
    bubbleBg: 'from-teal-50 via-white to-emerald-50/80',
    activeRing: 'ring-2 ring-teal-500 border-teal-400 shadow-lg shadow-teal-100',
    idleBorder: 'border-teal-200/80 hover:border-teal-400 hover:shadow-md',
    iconBg: 'bg-teal-600 text-white shadow-teal-200',
    orb: 'bg-teal-400/15',
    badge: 'bg-teal-100/90 text-teal-800 border-teal-200',
    miniPill: 'bg-white/90 text-teal-800 border-teal-200/80',
    panelBorder: 'border-teal-200',
    panelHeader: 'from-teal-600 via-emerald-600 to-cyan-600',
    pillActive: 'bg-teal-600 text-white border-teal-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-teal-300 hover:text-teal-700',
    topicChip: 'bg-teal-50/70 text-teal-950 border-teal-200/80 hover:bg-teal-600 hover:text-white hover:border-teal-600',
    groupTag: 'text-teal-800 bg-teal-100/70',
    subCardBg: 'bg-gradient-to-br from-white to-teal-50/40 border-teal-100',
    accentDot: 'bg-teal-500',
  },
  rose: {
    bubbleBg: 'from-rose-50 via-white to-red-50/80',
    activeRing: 'ring-2 ring-rose-500 border-rose-400 shadow-lg shadow-rose-100',
    idleBorder: 'border-rose-200/80 hover:border-rose-400 hover:shadow-md',
    iconBg: 'bg-rose-600 text-white shadow-rose-200',
    orb: 'bg-rose-400/15',
    badge: 'bg-rose-100/90 text-rose-800 border-rose-200',
    miniPill: 'bg-white/90 text-rose-800 border-rose-200/80',
    panelBorder: 'border-rose-200',
    panelHeader: 'from-rose-600 via-red-600 to-orange-600',
    pillActive: 'bg-rose-600 text-white border-rose-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-rose-300 hover:text-rose-700',
    topicChip: 'bg-rose-50/70 text-rose-950 border-rose-200/80 hover:bg-rose-600 hover:text-white hover:border-rose-600',
    groupTag: 'text-rose-800 bg-rose-100/70',
    subCardBg: 'bg-gradient-to-br from-white to-rose-50/40 border-rose-100',
    accentDot: 'bg-rose-500',
  },
  fuchsia: {
    bubbleBg: 'from-fuchsia-50 via-white to-pink-50/80',
    activeRing: 'ring-2 ring-fuchsia-500 border-fuchsia-400 shadow-lg shadow-fuchsia-100',
    idleBorder: 'border-fuchsia-200/80 hover:border-fuchsia-400 hover:shadow-md',
    iconBg: 'bg-fuchsia-600 text-white shadow-fuchsia-200',
    orb: 'bg-pink-400/15',
    badge: 'bg-fuchsia-100/90 text-fuchsia-800 border-fuchsia-200',
    miniPill: 'bg-white/90 text-fuchsia-800 border-fuchsia-200/80',
    panelBorder: 'border-fuchsia-200',
    panelHeader: 'from-fuchsia-600 via-pink-600 to-purple-600',
    pillActive: 'bg-fuchsia-600 text-white border-fuchsia-600',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-fuchsia-300 hover:text-fuchsia-700',
    topicChip: 'bg-fuchsia-50/70 text-fuchsia-950 border-fuchsia-200/80 hover:bg-fuchsia-600 hover:text-white hover:border-fuchsia-600',
    groupTag: 'text-fuchsia-800 bg-fuchsia-100/70',
    subCardBg: 'bg-gradient-to-br from-white to-fuchsia-50/40 border-fuchsia-100',
    accentDot: 'bg-fuchsia-500',
  },
  cobalt: {
    bubbleBg: 'from-blue-50 via-white to-slate-100/90',
    activeRing: 'ring-2 ring-blue-600 border-blue-500 shadow-lg shadow-blue-100',
    idleBorder: 'border-blue-200/80 hover:border-blue-500 hover:shadow-md',
    iconBg: 'bg-blue-700 text-white shadow-blue-200',
    orb: 'bg-blue-500/15',
    badge: 'bg-blue-100/90 text-blue-800 border-blue-200',
    miniPill: 'bg-white/90 text-blue-800 border-blue-200/80',
    panelBorder: 'border-blue-200',
    panelHeader: 'from-blue-700 via-indigo-700 to-slate-800',
    pillActive: 'bg-blue-700 text-white border-blue-700',
    pillIdle: 'bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-700',
    topicChip: 'bg-blue-50/70 text-blue-950 border-blue-200/80 hover:bg-blue-700 hover:text-white hover:border-blue-700',
    groupTag: 'text-blue-800 bg-blue-100/80',
    subCardBg: 'bg-gradient-to-br from-white to-blue-50/40 border-blue-100',
    accentDot: 'bg-blue-600',
  },
}

const tierBadgeStyles = {
  1: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  2: 'bg-teal-100 text-teal-800 border-teal-200',
  3: 'bg-sky-100 text-sky-800 border-sky-200',
  4: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  5: 'bg-violet-100 text-violet-800 border-violet-200',
  6: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
  7: 'bg-rose-100 text-rose-800 border-rose-200',
}

const quickSearchTerms = [
  'Next.js',
  'PyTorch',
  'RAG',
  'Kubernetes',
  'Flutter',
  'OWASP',
  'Figma',
  'AutoCAD',
  'Solidity',
  'Terraform',
]

function countDomainTopics(domain) {
  return domain.layers.reduce(
    (sum, layer) => sum + layer.groups.reduce((gSum, g) => gSum + g.topics.length, 0),
    0
  )
}

function filterDomainLayers(domain, query, tierFilter) {
  const q = query.trim().toLowerCase()
  return domain.layers
    .filter(layer => tierFilter === 'All' || layer.tier === tierFilter)
    .map(layer => {
      if (!q) return layer
      const layerMatches =
        layer.subDomain.toLowerCase().includes(q) ||
        layer.tier.toLowerCase().includes(q)

      const matchedGroups = layer.groups
        .map(group => {
          const groupMatches = group.label && group.label.toLowerCase().includes(q)
          const matchedTopics =
            layerMatches || groupMatches
              ? group.topics
              : group.topics.filter(t => t.toLowerCase().includes(q))
          return { ...group, topics: matchedTopics }
        })
        .filter(g => g.topics.length > 0)

      return { ...layer, groups: matchedGroups }
    })
    .filter(layer => layer.groups.length > 0)
}

function DomainFloodPanel({ domain, searchQuery, viewMode, showTierFilter = true }) {
  const [selectedTier, setSelectedTier] = useState('All')
  const style = themeStyles[domain.theme]

  const uniqueTiers = useMemo(() => {
    const seen = new Set()
    const list = ['All']
    domain.layers.forEach(l => {
      if (!seen.has(l.tier)) {
        seen.add(l.tier)
        list.push(l.tier)
      }
    })
    return list
  }, [domain])

  const filteredLayers = useMemo(
    () => filterDomainLayers(domain, searchQuery, showTierFilter ? selectedTier : 'All'),
    [domain, searchQuery, selectedTier, showTierFilter]
  )

  const totalShownTopics = useMemo(
    () =>
      filteredLayers.reduce(
        (sum, l) => sum + l.groups.reduce((gs, g) => gs + g.topics.length, 0),
        0
      ),
    [filteredLayers]
  )

  const q = searchQuery.trim().toLowerCase()

  return (
    <div
      className={`animate-bubble-pop rounded-[2rem] border ${style.panelBorder} bg-white shadow-md overflow-hidden`}
    >
      {/* Bubble Header Banner */}
      <div className={`bg-gradient-to-r ${style.panelHeader} text-white px-6 py-6 sm:px-8`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center flex-shrink-0">
              {domainIcons[domain.id]}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-white">
                  {domain.originalTitle}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-black/15 text-white/95">
                  {domain.badge}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight">{domain.catchyName}</h2>
              <p className="text-sm text-white/90 mt-1 max-w-3xl leading-relaxed">
                {domain.summary}
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end gap-2 flex-shrink-0">
            <div className="px-4 py-2 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 text-center">
              <div className="text-xl font-extrabold leading-none">{totalShownTopics}</div>
              <div className="text-[11px] text-white/85 font-medium mt-0.5">
                {q ? 'Matching Topics' : 'Flooded Topics'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tier Filter Bar */}
      {showTierFilter && (
        <div className="px-6 py-4 bg-slate-50/80 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mr-1">
              Progression:
            </span>
            {uniqueTiers.map(tier => (
              <button
                key={tier}
                onClick={() => setSelectedTier(tier)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200 ${
                  selectedTier === tier ? style.pillActive : style.pillIdle
                }`}
              >
                {tier === 'All' ? 'All Tiers (Scratch → High-End)' : tier}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Flooded Content */}
      <div className="p-5 sm:p-7">
        {filteredLayers.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">
            No topics in <span className="font-semibold text-gray-600">{domain.catchyName}</span> match "{searchQuery}".
          </div>
        ) : viewMode === 'bubbles' ? (
          /* FLOODED SUB-BUBBLES CLOUD VIEW */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredLayers.map((layer, idx) => {
              const layerCount = layer.groups.reduce((s, g) => s + g.topics.length, 0)
              return (
                <div
                  key={`${layer.subDomain}-${idx}`}
                  className={`rounded-3xl border p-5 ${style.subCardBg} shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col`}
                >
                  {/* Layer Bubble Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3.5">
                    <div>
                      <span
                        className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-1.5 ${
                          tierBadgeStyles[layer.tierLevel] || tierBadgeStyles[3]
                        }`}
                      >
                        {layer.tier}
                      </span>
                      <h3 className="text-base font-bold text-gray-800 leading-snug">
                        {layer.subDomain}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-gray-400 bg-white border border-gray-200 rounded-full px-2.5 py-0.5 flex-shrink-0">
                      {layerCount} topics
                    </span>
                  </div>

                  {/* Flooded Topic Pills inside this Sub-Bubble */}
                  <div className="space-y-3 flex-1">
                    {layer.groups.map((group, gIdx) => (
                      <div key={gIdx}>
                        {group.label && (
                          <div className="mb-1.5">
                            <span
                              className={`inline-block text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md ${style.groupTag}`}
                            >
                              {group.label}
                            </span>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-1.5">
                          {group.topics.map((topic, tIdx) => {
                            const isMatch = q && topic.toLowerCase().includes(q)
                            return (
                              <span
                                key={tIdx}
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border transition-all duration-150 cursor-default select-none ${
                                  isMatch
                                    ? 'bg-yellow-200 text-gray-900 border-amber-400 font-semibold ring-2 ring-amber-300/60 scale-[1.03]'
                                    : style.topicChip
                                }`}
                              >
                                {topic}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* STRUCTURED PROGRESSION ROADMAP VIEW */
          <div className="space-y-4">
            {filteredLayers.map((layer, idx) => (
              <div
                key={`${layer.subDomain}-${idx}`}
                className="relative pl-6 sm:pl-8 border-l-2 border-gray-200 pb-4 last:pb-0"
              >
                <span
                  className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-white shadow ${style.accentDot}`}
                />
                <div className="rounded-2xl border border-gray-200 bg-slate-50/60 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                        tierBadgeStyles[layer.tierLevel] || tierBadgeStyles[3]
                      }`}
                    >
                      Step {idx + 1} • {layer.tier}
                    </span>
                    <h3 className="text-base font-bold text-gray-800">{layer.subDomain}</h3>
                  </div>

                  <div className="space-y-2.5 mt-3">
                    {layer.groups.map((group, gIdx) => (
                      <div key={gIdx} className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3">
                        {group.label && (
                          <span
                            className={`text-xs font-bold px-2.5 py-0.5 rounded-lg flex-shrink-0 sm:w-48 ${style.groupTag}`}
                          >
                            {group.label}
                          </span>
                        )}
                        <div className="flex flex-wrap gap-1.5 flex-1">
                          {group.topics.map((topic, tIdx) => {
                            const isMatch = q && topic.toLowerCase().includes(q)
                            return (
                              <span
                                key={tIdx}
                                className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                  isMatch
                                    ? 'bg-yellow-200 text-gray-900 border-amber-400 font-semibold'
                                    : 'bg-white text-gray-700 border-gray-200'
                                }`}
                              >
                                {topic}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function TechPool() {
  const [activeDomainId, setActiveDomainId] = useState(techDomains[0].id)
  const [poolFilter, setPoolFilter] = useState('all') // 'all' | 1 | 2
  const [showAllDomains, setShowAllDomains] = useState(false)
  const [viewMode, setViewMode] = useState('bubbles') // 'bubbles' | 'roadmap'
  const [searchQuery, setSearchQuery] = useState('')
  const detailRef = useRef(null)

  const visibleDomains = useMemo(
    () => (poolFilter === 'all' ? techDomains : techDomains.filter(d => d.poolTier === poolFilter)),
    [poolFilter]
  )

  const totalStats = useMemo(() => {
    const layers = techDomains.reduce((sum, d) => sum + d.layers.length, 0)
    const topics = techDomains.reduce((sum, d) => sum + countDomainTopics(d), 0)
    return { domains: techDomains.length, layers, topics }
  }, [])

  const domainMatchCounts = useMemo(() => {
    const counts = {}
    techDomains.forEach(d => {
      const filtered = filterDomainLayers(d, searchQuery, 'All')
      counts[d.id] = filtered.reduce(
        (sum, l) => sum + l.groups.reduce((gs, g) => gs + g.topics.length, 0),
        0
      )
    })
    return counts
  }, [searchQuery])

  const totalSearchMatches = useMemo(
    () => Object.values(domainMatchCounts).reduce((a, b) => a + b, 0),
    [domainMatchCounts]
  )

  const activeDomain =
    techDomains.find(d => d.id === activeDomainId) || techDomains[0]

  const handleSelectBubble = id => {
    setActiveDomainId(id)
    setShowAllDomains(false)
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  return (
    <section className="max-w-6xl mx-auto pb-8">
      {/* Breadcrumb + Heading */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Link to="/courses" className="text-sm text-indigo-500 hover:text-indigo-700 transition">
              Programmes
            </Link>
            <span className="text-gray-300 text-sm">›</span>
            <span className="text-sm text-gray-500">{techPoolMeta.title}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {techPoolMeta.title}
            </h1>
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 text-white shadow-sm">
              2026–2027 Ecosystem
            </span>
          </div>
          <p className="text-gray-600 mt-2 text-sm max-w-3xl leading-relaxed">
            {techPoolMeta.tagline}
          </p>
        </div>

        <Link
          to="/courses"
          className="flex-shrink-0 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition"
        >
          ← Back
        </Link>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Domain Bubbles', value: totalStats.domains, color: 'text-indigo-600' },
          { label: 'Mastery Layers', value: totalStats.layers, color: 'text-emerald-600' },
          { label: 'Flooded Topics', value: `${totalStats.topics}+`, color: 'text-violet-600' },
          { label: 'Progression', value: 'Scratch → Frontier', color: 'text-amber-600' },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-2xl px-4 py-3.5 text-center shadow-sm"
          >
            <div className={`text-lg sm:text-xl font-extrabold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 mt-0.5 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Search + Mode Controls */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm mb-6 space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={`Search any topic across all ${techDomains.length} bubbles (e.g., Next.js, RAG, Kubernetes, Flutter, OWASP, Figma, AutoCAD, Solidity)...`}
              className="w-full pl-10 pr-20 py-2.5 text-sm rounded-xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-indigo-600 bg-gray-100 hover:bg-indigo-50 px-2 py-0.5 rounded-md transition"
              >
                Clear
              </button>
            )}
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-gray-200 bg-slate-50 p-1">
              <button
                onClick={() => setViewMode('bubbles')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  viewMode === 'bubbles'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-indigo-600'
                }`}
              >
                Flooded Bubbles
              </button>
              <button
                onClick={() => setViewMode('roadmap')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  viewMode === 'roadmap'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-indigo-600'
                }`}
              >
                Roadmap View
              </button>
            </div>

            <button
              onClick={() => setShowAllDomains(v => !v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                showAllDomains
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-emerald-400 hover:text-emerald-700'
              }`}
            >
              {showAllDomains
                ? `Showing All ${visibleDomains.length} Bubbles`
                : `Flood All ${visibleDomains.length} Bubbles`}
            </button>
          </div>
        </div>

        {/* Quick Search Chips & Match Info */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mr-1">
              Try:
            </span>
            {quickSearchTerms.map(term => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-indigo-100 text-gray-600 hover:text-indigo-700 transition font-medium"
              >
                {term}
              </button>
            ))}
          </div>

          {searchQuery.trim() && (
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-0.5 rounded-full">
              {totalSearchMatches} matching topic{totalSearchMatches === 1 ? '' : 's'} across all bubbles
            </span>
          )}
        </div>
      </div>

      {/* Interactive Domain Bubbles Cluster */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-4">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">
              Select a Technology Bubble to Dive In
            </h2>
            <span className="text-xs text-gray-400">
              Click any of the {techDomains.length} domain bubbles to explore its flooded topics
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `All Domains (${techDomains.length})` },
              { id: 1, label: 'Core AI, Data & Web (5)' },
              { id: 2, label: 'Cloud, Mobile, Cyber, Design & Web3 (5)' },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPoolFilter(tab.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                  poolFilter === tab.id
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleDomains.map(domain => {
            const style = themeStyles[domain.theme]
            const isSelected = !showAllDomains && activeDomainId === domain.id
            const topicTotal = countDomainTopics(domain)
            const matchCount = domainMatchCounts[domain.id]
            const hasSearch = searchQuery.trim().length > 0
            const dimmed = hasSearch && matchCount === 0

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => handleSelectBubble(domain.id)}
                className={`bubble-float group relative text-left rounded-[2rem] border p-5 bg-gradient-to-br ${style.bubbleBg} transition-all duration-300 overflow-hidden ${
                  isSelected ? style.activeRing : style.idleBorder
                } ${dimmed ? 'opacity-45' : 'opacity-100'}`}
              >
                {/* Decorative floating orb inside bubble */}
                <div
                  className={`pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full blur-xl ${style.orb} group-hover:scale-125 transition-transform duration-500`}
                />

                {/* Top row: Icon + Count badge */}
                <div className="relative flex items-center justify-between gap-3 mb-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md ${style.iconBg} group-hover:scale-105 transition-transform duration-300`}
                  >
                    {domainIcons[domain.id]}
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${style.badge}`}
                    >
                      {hasSearch
                        ? `${matchCount} match${matchCount === 1 ? '' : 'es'}`
                        : `${topicTotal} topics`}
                    </span>
                    <span className="text-[11px] text-gray-400 font-medium">
                      {domain.layers.length} layers
                    </span>
                  </div>
                </div>

                {/* Title & Badge */}
                <div className="relative">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    {domain.badge}
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-800 leading-snug mt-0.5">
                    {domain.catchyName}
                  </h3>
                </div>

                {/* Mini flooded preview bubbles inside each domain bubble */}
                <div className="relative flex flex-wrap gap-1.5 mt-3.5">
                  {domain.previewTopics.map((pill, pIdx) => (
                    <span
                      key={pIdx}
                      className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border shadow-sm ${style.miniPill}`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                {/* Active Indicator */}
                <div className="relative mt-4 flex items-center justify-between text-xs font-semibold">
                  <span className={isSelected ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-800'}>
                    {isSelected ? 'Currently Exploring' : 'Open Topic Bubble'}
                  </span>
                  <span
                    className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-transform duration-200 ${
                      isSelected
                        ? `${style.iconBg} rotate-90`
                        : 'bg-white text-gray-500 border border-gray-200 group-hover:translate-x-0.5'
                    }`}
                  >
                    →
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Active Domain Flooded Panel (or All 5 Domains Flooded) */}
      <div ref={detailRef} className="scroll-mt-24 space-y-8">
        {showAllDomains || searchQuery.trim().length > 0 ? (
          <>
            {searchQuery.trim().length > 0 && !showAllDomains && (
              <div className="flex items-center justify-between px-1">
                <p className="text-xs font-semibold text-gray-500">
                  Showing matching topics across all bubbles for{' '}
                  <span className="text-indigo-600">"{searchQuery}"</span>
                </p>
              </div>
            )}
            {(searchQuery.trim() ? techDomains : visibleDomains)
              .filter(d => !searchQuery.trim() || domainMatchCounts[d.id] > 0)
              .map(domain => (
                <DomainFloodPanel
                  key={domain.id}
                  domain={domain}
                  searchQuery={searchQuery}
                  viewMode={viewMode}
                  showTierFilter={!searchQuery.trim()}
                />
              ))}
            {searchQuery.trim() && totalSearchMatches === 0 && (
              <div className="bg-white border border-gray-200 rounded-3xl p-10 text-center shadow-sm">
                <p className="text-gray-600 font-semibold">
                  No topics found for "{searchQuery}"
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Try searching for a technology like React, PyTorch, RAG, Rust, SQL, or Kubernetes.
                </p>
              </div>
            )}
          </>
        ) : (
          <DomainFloodPanel
            key={activeDomain.id}
            domain={activeDomain}
            searchQuery={searchQuery}
            viewMode={viewMode}
            showTierFilter={true}
          />
        )}
      </div>

      {/* How to use this pool footer note */}
      <div className="mt-8 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 p-5 flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-800 mb-1">
            How to Use This Pool
          </h4>
          <p className="text-xs text-indigo-900/80 leading-relaxed">
            {techPoolMeta.usageNote}
          </p>
        </div>
      </div>
    </section>
  )
}
