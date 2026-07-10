import React, { useState } from 'react';
import { ChevronRight, MapPin, Sparkles, Train } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RegionInfo {
  id: string;
  name: string;
  nameEn: string;
  color: string;
  hoverColor: string;
  highlights: string[];
  description: string;
  popularStations: string[];
}

const REGIONS: RegionInfo[] = [
  {
    id: 'hokuriku',
    name: '北陸エリア',
    nameEn: 'Hokuriku Area',
    color: 'fill-blue-100 stroke-blue-300',
    hoverColor: 'fill-blue-200 stroke-blue-500',
    highlights: ['金沢・敦賀間の北陸新幹線延伸開業！', '加賀温泉郷や和倉温泉などの名湯めぐり', 'のどぐろ・ズワイガニなどの新鮮な海の幸'],
    description: '伝統文化と豊かな自然が融合する北陸地域。北陸新幹線が開通し、関西圏・首都圏からのアクセスが劇的に向上しました。',
    popularStations: ['金沢', '敦賀', '富山', '芦原温泉'],
  },
  {
    id: 'kinki',
    name: '近畿エリア',
    nameEn: 'Kinki / Kansai Area',
    color: 'fill-cyan-100 stroke-cyan-300',
    hoverColor: 'fill-cyan-200 stroke-cyan-500',
    highlights: ['大阪・京都・神戸・奈良を結ぶアーバンネットワーク', '世界遺産や古都の歴史的寺社巡り', 'USJや道頓堀などの賑やかな観光スポット'],
    description: '歴史、お笑い、最新カルチャーが凝縮された関西の中心エリア。京阪神を素早く快適に結ぶ新快速が活躍しています。',
    popularStations: ['大阪', '新大阪', '京都', '三ノ宮', '奈良'],
  },
  {
    id: 'chugoku',
    name: '中国エリア',
    nameEn: 'Chugoku Area',
    color: 'fill-sky-100 stroke-sky-300',
    hoverColor: 'fill-sky-200 stroke-sky-500',
    highlights: ['宮島・厳島神社や原爆ドーム（広島）', '出雲大社や宍道湖（島根・鳥取）', '倉敷美観地区や後楽園（岡山）'],
    description: '瀬戸内海と日本海に挟まれた、自然豊かな中国地方。山陽新幹線が新大阪から博多までを一直線に結びます。',
    popularStations: ['広島', '岡山', '新山口', '鳥取', '松江'],
  },
  {
    id: 'shikoku',
    name: '四国エリア',
    nameEn: 'Shikoku Area',
    color: 'fill-teal-100 stroke-teal-300',
    hoverColor: 'fill-teal-200 stroke-teal-500',
    highlights: ['瀬戸大橋を渡る快速マリンライナーでの絶景旅', '讃岐うどん（香川）や道後温泉（愛媛）', '四国八十八ヶ所お遍路めぐり'],
    description: '本州から瀬戸大橋を渡って繋がる魅力的な四国。JR西日本とJR四国の直通列車が毎日運行しています。',
    popularStations: ['高松', '徳島', '松山', '高知'],
  },
];

export default function MapSearch() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const selectedRegionData = REGIONS.find((r) => r.id === activeRegion);

  return (
    <div id="map-search-card" className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 h-full flex flex-col justify-between transition-all hover:shadow-md">
      <div>
        {/* Header */}
        <div className="border-b border-slate-100 pb-4 mb-4">
          <h2 id="map-search-title" className="text-sm font-black text-slate-800 tracking-tight flex items-center gap-1.5">
            <span className="w-1.5 h-3.5 bg-blue-600 rounded-full inline-block" />
            エリアから探す
          </h2>
        </div>

        {/* Map and region selectors */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Interactive SVG Map (simplified stylized map of Western Japan) */}
          <div className="col-span-1 md:col-span-7 flex justify-center relative bg-slate-50/50 rounded-lg p-2 border border-slate-100/50">
            <svg
              id="svg-western-japan-map"
              viewBox="0 0 320 200"
              className="w-full max-w-[260px] h-auto drop-shadow-sm"
              aria-label="西日本エリアのインタラクティブマップ"
            >
              {/* Hokuriku (Top right) */}
              <path
                d="M 200,50 L 230,30 L 260,35 L 255,55 L 240,65 L 220,60 L 205,75 Z"
                className={`transition-colors duration-300 cursor-pointer ${
                  hoveredRegion === 'hokuriku' || activeRegion === 'hokuriku'
                    ? REGIONS[0].hoverColor
                    : REGIONS[0].color
                }`}
                onMouseEnter={() => setHoveredRegion('hokuriku')}
                onMouseLeave={() => setHoveredRegion(null)}
                onClick={() => setActiveRegion(activeRegion === 'hokuriku' ? null : 'hokuriku')}
              />
              
              {/* Kinki (Middle) */}
              <path
                d="M 165,70 L 205,75 L 220,60 L 235,90 L 225,120 L 200,125 L 180,120 L 175,95 L 155,90 Z"
                className={`transition-colors duration-300 cursor-pointer ${
                  hoveredRegion === 'kinki' || activeRegion === 'kinki'
                    ? REGIONS[1].hoverColor
                    : REGIONS[1].color
                }`}
                onMouseEnter={() => setHoveredRegion('kinki')}
                onMouseLeave={() => setHoveredRegion(null)}
                onClick={() => setActiveRegion(activeRegion === 'kinki' ? null : 'kinki')}
              />

              {/* Chugoku (Left extending strip) */}
              <path
                d="M 50,115 L 110,105 L 155,90 L 175,95 L 170,120 L 140,125 L 105,125 L 55,135 Z"
                className={`transition-colors duration-300 cursor-pointer ${
                  hoveredRegion === 'chugoku' || activeRegion === 'chugoku'
                    ? REGIONS[2].hoverColor
                    : REGIONS[2].color
                }`}
                onMouseEnter={() => setHoveredRegion('chugoku')}
                onMouseLeave={() => setHoveredRegion(null)}
                onClick={() => setActiveRegion(activeRegion === 'chugoku' ? null : 'chugoku')}
              />

              {/* Shikoku (Bottom island) */}
              <path
                d="M 90,145 L 140,140 L 165,150 L 155,170 L 115,175 L 85,165 Z"
                className={`transition-colors duration-300 cursor-pointer ${
                  hoveredRegion === 'shikoku' || activeRegion === 'shikoku'
                    ? REGIONS[3].hoverColor
                    : REGIONS[3].color
                }`}
                onMouseEnter={() => setHoveredRegion('shikoku')}
                onMouseLeave={() => setHoveredRegion(null)}
                onClick={() => setActiveRegion(activeRegion === 'shikoku' ? null : 'shikoku')}
              />

              {/* Connecting pointer dots and lines */}
              <circle cx="230" cy="50" r="3" className="fill-blue-600" />
              <line x1="230" y1="50" x2="270" y2="50" className="stroke-blue-600 stroke-1 stroke-dasharray-[2]" />

              <circle cx="195" cy="95" r="3" className="fill-blue-600" />
              <line x1="195" y1="95" x2="270" y2="85" className="stroke-blue-600 stroke-1 stroke-dasharray-[2]" />

              <circle cx="115" cy="115" r="3" className="fill-blue-600" />
              <line x1="115" y1="115" x2="270" y2="120" className="stroke-blue-600 stroke-1 stroke-dasharray-[2]" />

              <circle cx="130" cy="155" r="3" className="fill-blue-600" />
              <line x1="130" y1="155" x2="270" y2="155" className="stroke-blue-600 stroke-1 stroke-dasharray-[2]" />
            </svg>
          </div>

          {/* Links on the right (matching the original design style) */}
          <div className="col-span-1 md:col-span-5 flex flex-col gap-2">
            {REGIONS.map((region) => (
              <button
                key={region.id}
                type="button"
                onMouseEnter={() => setHoveredRegion(region.id)}
                onMouseLeave={() => setHoveredRegion(null)}
                onClick={() => setActiveRegion(activeRegion === region.id ? null : region.id)}
                className={`w-full py-2.5 px-3 flex items-center justify-between text-xs font-extrabold rounded-lg border transition-all text-left ${
                  activeRegion === region.id
                    ? 'bg-blue-50 border-blue-600 text-blue-600'
                    : hoveredRegion === region.id
                    ? 'bg-slate-50 border-slate-300 text-blue-600'
                    : 'bg-white border-transparent text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{region.name}</span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${
                  activeRegion === region.id ? 'translate-x-1 text-blue-600' : 'text-slate-400'
                }`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Information Overlay Panel when a region is selected */}
      <div className="mt-4 min-h-[110px]">
        <AnimatePresence mode="wait">
          {selectedRegionData ? (
            <motion.div
              key={selectedRegionData.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs text-slate-700 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-slate-900 text-sm flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  {selectedRegionData.name} ({selectedRegionData.nameEn})
                </span>
                <button
                  type="button"
                  onClick={() => setActiveRegion(null)}
                  className="text-slate-400 hover:text-slate-600 font-bold px-1.5"
                >
                  閉じる
                </button>
              </div>
              <p className="leading-relaxed font-medium text-[11px] text-slate-500">{selectedRegionData.description}</p>
              
              {/* Popular stops */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[10px] text-slate-400 uppercase mr-1">主要駅:</span>
                {selectedRegionData.popularStations.map((station) => (
                  <span key={station} className="bg-white border border-slate-200 px-2 py-0.5 rounded text-[10px] font-bold text-slate-600 flex items-center gap-0.5">
                    <Train className="w-2.5 h-2.5 text-slate-400" />
                    {station}駅
                  </span>
                ))}
              </div>

              {/* Highlights */}
              <div className="space-y-1 pt-1.5 border-t border-slate-200/60">
                <div className="font-bold text-[10px] text-slate-400 uppercase flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                  観光ハイライト & おトクな旅
                </div>
                <ul className="list-disc pl-3.5 space-y-0.5 text-[11px] font-semibold text-slate-600 leading-relaxed">
                  {selectedRegionData.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="border border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center text-xs text-slate-400 h-full min-h-[110px]"
            >
              <p className="font-semibold leading-relaxed">
                地図上または右側のリストからエリアを選択してください。<br />
                エリア内の観光の見どころや主要駅情報、<br />
                おすすめの割引きっぷをご案内します。
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
