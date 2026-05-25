'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const views = [
  {
    id: 'overview',
    title: 'Faster ranking lift',
    content: 'Deliver installs with controlled velocity...',
    metrics: ['3,240', '+46', '236']
  },
  {
    id: 'indexing',
    title: 'Indexing progress',
    content: '236 queries indexed • +189 in 24h',
    metrics: ['236', '+189', '18']
  },
  {
    id: 'keywords',
    title: 'Keyword movement',
    content: 'Top 10 → Top 5 projected this week',
    metrics: ['190', '+46', '0']
  }
];

export default function IphoneMockup() {
  const [activeView, setActiveView] = useState(0);

  return (
    <div className="relative mx-auto" style={{ width: '380px' }}>
      {/* iPhone Frame */}
      <div className="relative bg-black rounded-[52px] p-3 shadow-2xl border border-gray-800">
        <div className="bg-black rounded-[42px] overflow-hidden relative h-[680px]">
          
          {/* Dynamic Island */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-20" />

          {/* Screen Content */}
          <div className="h-full bg-[#0a0f0c] overflow-hidden relative">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 h-full flex flex-col"
            >
              <div className="text-emerald-400 text-sm font-medium mb-1">Organic Boost</div>
              <h3 className="text-2xl font-semibold mb-6">
                {views[activeView].title}
              </h3>

              <div className="space-y-4 flex-1">
                {views[activeView].metrics.map((metric, i) => (
                  <div key={i} className="bg-white/5 rounded-2xl p-4">
                    <div className="text-3xl font-bold text-white">{metric}</div>
                    <div className="text-xs text-gray-400">metric {i+1}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-6">
        {views.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveView(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              activeView === i ? 'bg-emerald-500 scale-125' : 'bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
}