import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpDown, Calendar, ChevronDown, User, CheckSquare, CreditCard, Tag, RefreshCw, X, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Station, RouteOption } from '../types';
import { STATIONS } from '../data';

interface TicketSearchProps {
  onSearch: (from: string, to: string, date: string, time: string, adults: number, children: number) => void;
  onOpenIcoca: () => void;
  onOpenValueTickets: () => void;
}

export default function TicketSearch({ onSearch, onOpenIcoca, onOpenValueTickets }: TicketSearchProps) {
  const [activeTab, setActiveTab] = useState<'search' | 'reserve'>('search');
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');
  const [depQuery, setDepQuery] = useState('');
  const [arrQuery, setArrQuery] = useState('');
  const [showDepAutocomplete, setShowDepAutocomplete] = useState(false);
  const [showArrAutocomplete, setShowArrAutocomplete] = useState(false);
  
  // Date and Time
  const todayStr = new Date().toISOString().split('T')[0];
  const [travelDate, setTravelDate] = useState(todayStr);
  const [travelTime, setTravelTime] = useState('10:00');
  const [timeType, setTimeType] = useState<'dep' | 'arr' | 'first' | 'last'>('dep');
  
  // Passengers
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);
  
  const depRef = useRef<HTMLDivElement>(null);
  const arrRef = useRef<HTMLDivElement>(null);
  const passengerRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (depRef.current && !depRef.current.contains(event.target as Node)) {
        setShowDepAutocomplete(false);
      }
      if (arrRef.current && !arrRef.current.contains(event.target as Node)) {
        setShowArrAutocomplete(false);
      }
      if (passengerRef.current && !passengerRef.current.contains(event.target as Node)) {
        setShowPassengerDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter stations based on query
  const getFilteredStations = (query: string) => {
    if (!query) return STATIONS.slice(0, 5); // Default popular list
    const q = query.trim().toLowerCase();
    return STATIONS.filter(s => 
      s.nameJa.includes(q) || 
      s.nameEn.toLowerCase().includes(q) || 
      s.nameKana.includes(q)
    );
  };

  const handleSwap = () => {
    const tempDep = departure;
    const tempQuery = depQuery;
    setDeparture(arrival);
    setDepQuery(arrQuery);
    setArrival(tempDep);
    setArrQuery(tempQuery);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!departure) {
      alert('出発駅を入力または選択してください。');
      return;
    }
    if (!arrival) {
      alert('到着駅を入力または選択してください。');
      return;
    }
    if (departure === arrival) {
      alert('出発駅と到着駅は異なる駅を選択してください。');
      return;
    }
    onSearch(departure, arrival, travelDate, `${travelTime} ${timeType === 'dep' ? '出発' : timeType === 'arr' ? '到着' : timeType === 'first' ? '始発' : '終電'}`, adults, children);
  };

  return (
    <div id="ticket-search-container" className="w-full max-w-md bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      {/* Tab Header */}
      <div className="flex bg-slate-100 border-b border-slate-200">
        <button
          id="tab-btn-search"
          type="button"
          onClick={() => setActiveTab('search')}
          className={`flex-1 py-3.5 text-center text-sm font-bold transition-all ${
            activeTab === 'search'
              ? 'bg-white text-blue-600 border-b-2 border-blue-600'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          時刻・運賃を調べる
        </button>
        <button
          id="tab-btn-reserve"
          type="button"
          onClick={() => setActiveTab('reserve')}
          className={`flex-1 py-3.5 text-center text-sm font-bold transition-all ${
            activeTab === 'reserve'
              ? 'bg-white text-blue-600 border-b-2 border-blue-600'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          きっぷを予約する
        </button>
      </div>

      <form id="ticket-search-form" onSubmit={handleSubmit} className="p-5 space-y-4">
        {activeTab === 'reserve' && (
          <div className="bg-blue-50 text-xs text-blue-800 p-2.5 rounded-lg border border-blue-100 flex items-start gap-2 mb-2">
            <span className="font-bold bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded uppercase mt-0.5">e5489</span>
            <span>ネット限定きっぷや予約変更が手数料無料のお得なネット予約サービスです。</span>
          </div>
        )}

        {/* Departure & Arrival Fields */}
        <div className="relative space-y-3">
          {/* Departure Input */}
          <div className="relative" ref={depRef}>
            <div className="flex items-center">
              <label className="w-16 text-xs text-slate-500 font-bold bg-slate-100 h-10 flex items-center justify-center border border-slate-300 rounded-l border-r-0">
                出発
              </label>
              <input
                id="input-departure"
                type="text"
                value={depQuery}
                placeholder="駅名を入力（例：新大阪）"
                onFocus={() => setShowDepAutocomplete(true)}
                onChange={(e) => {
                  setDepQuery(e.target.value);
                  setDeparture(e.target.value);
                }}
                className="flex-1 h-10 px-3 border border-slate-300 rounded-r text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 placeholder-slate-400 font-medium"
              />
            </div>
            
            {/* Autocomplete List */}
            <AnimatePresence>
              {showDepAutocomplete && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-30 left-16 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl max-h-60 overflow-y-auto"
                >
                  <div className="px-3 py-1.5 bg-slate-50 text-[11px] font-bold text-slate-500 border-b border-slate-100">主要な駅・おすすめの駅</div>
                  {getFilteredStations(depQuery).map((station) => (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => {
                        setDeparture(station.nameJa);
                        setDepQuery(station.nameJa);
                        setShowDepAutocomplete(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm font-medium flex items-center justify-between border-b border-slate-100"
                    >
                      <span>{station.nameJa} <span className="text-xs text-slate-400 font-normal">{station.nameKana}</span></span>
                      <span className="text-[10px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded font-bold">
                        {station.isShinkansenStop ? '新幹線' : station.prefecture}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Swap Button Overlaid right side */}
          <div className="absolute right-3 top-5 -translate-y-1/2 z-10">
            <button
              id="btn-swap-stations"
              type="button"
              onClick={handleSwap}
              className="p-1.5 bg-white border border-slate-300 hover:border-blue-600 text-blue-600 rounded-full shadow-sm hover:shadow-md transition-all duration-200 active:scale-95"
              title="出発駅と到着駅を入れ替える"
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>
          </div>

          {/* Arrival Input */}
          <div className="relative" ref={arrRef}>
            <div className="flex items-center">
              <label className="w-16 text-xs text-slate-500 font-bold bg-slate-100 h-10 flex items-center justify-center border border-slate-300 rounded-l border-r-0">
                到着
              </label>
              <input
                id="input-arrival"
                type="text"
                value={arrQuery}
                placeholder="駅名を入力（例：広島）"
                onFocus={() => setShowArrAutocomplete(true)}
                onChange={(e) => {
                  setArrQuery(e.target.value);
                  setArrival(e.target.value);
                }}
                className="flex-1 h-10 px-3 border border-slate-300 rounded-r text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 placeholder-slate-400 font-medium"
              />
            </div>

            {/* Autocomplete List */}
            <AnimatePresence>
              {showArrAutocomplete && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-30 left-16 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl max-h-60 overflow-y-auto"
                >
                  <div className="px-3 py-1.5 bg-slate-50 text-[11px] font-bold text-slate-500 border-b border-slate-100">主要な駅・おすすめの駅</div>
                  {getFilteredStations(arrQuery).map((station) => (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => {
                        setArrival(station.nameJa);
                        setArrQuery(station.nameJa);
                        setShowArrAutocomplete(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm font-medium flex items-center justify-between border-b border-slate-100"
                    >
                      <span>{station.nameJa} <span className="text-xs text-slate-400 font-normal">{station.nameKana}</span></span>
                      <span className="text-[10px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded font-bold">
                        {station.isShinkansenStop ? '新幹線' : station.prefecture}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Date & Time Row */}
        <div className="grid grid-cols-5 gap-2 items-center">
          <span className="col-span-1 text-xs text-slate-500 font-bold bg-slate-100 h-10 flex items-center justify-center border border-slate-300 rounded">
            日時
          </span>
          <div className="col-span-2 relative">
            <input
              id="input-date"
              type="date"
              value={travelDate}
              min={todayStr}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full h-10 pl-8 pr-2 border border-slate-300 rounded text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
            />
            <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <div className="col-span-2 relative">
            <select
              id="select-time"
              value={travelTime}
              onChange={(e) => setTravelTime(e.target.value)}
              className="w-full h-10 pl-2 pr-6 border border-slate-300 rounded text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 appearance-none bg-white cursor-pointer"
            >
              {Array.from({ length: 24 }).map((_, i) => {
                const h = String(i).padStart(2, '0');
                return (
                  <React.Fragment key={h}>
                    <option value={`${h}:00`}>{h}:00</option>
                    <option value={`${h}:30`}>{h}:30</option>
                  </React.Fragment>
                );
              })}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Departure/Arrival Selection tabs */}
        <div className="grid grid-cols-4 gap-1.5 text-center mt-1">
          {(['dep', 'arr', 'first', 'last'] as const).map((type) => {
            const labels = { dep: '出発', arr: '到着', first: '始発', last: '終電' };
            return (
              <button
                key={type}
                type="button"
                onClick={() => setTimeType(type)}
                className={`py-1.5 text-xs font-bold rounded border ${
                  timeType === type
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-slate-300 text-slate-600 bg-white hover:bg-slate-50'
                }`}
              >
                {labels[type]}
              </button>
            );
          })}
        </div>

        {/* Passenger Picker Row */}
        <div className="relative" ref={passengerRef}>
          <div className="grid grid-cols-5 gap-2 items-center">
            <span className="col-span-1 text-xs text-slate-500 font-bold bg-slate-100 h-10 flex items-center justify-center border border-slate-300 rounded">
              人数
            </span>
            <button
              id="btn-passenger-dropdown"
              type="button"
              onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
              className="col-span-4 h-10 px-3 border border-slate-300 rounded text-xs font-semibold text-left flex items-center justify-between hover:bg-slate-50"
            >
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                おとな {adults}人、こども {children}人
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          <AnimatePresence>
            {showPassengerDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute z-20 left-12 right-0 mt-1.5 bg-white border border-slate-200 rounded-lg shadow-xl p-4 space-y-4"
              >
                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-800">おとな (12歳以上)</div>
                    <div className="text-[10px] text-slate-400">中学生以上。大人運賃が適用されます。</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      disabled={adults <= 1}
                      className="p-1.5 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50 text-slate-600"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults(Math.min(9, adults + 1))}
                      className="p-1.5 border border-slate-300 rounded hover:bg-slate-50 text-slate-600"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-800">こども (6歳〜11歳)</div>
                    <div className="text-[10px] text-slate-400">小学生。小児運賃（大人の半額）が適用されます。</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      disabled={children <= 0}
                      className="p-1.5 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50 text-slate-600"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{children}</span>
                    <button
                      type="button"
                      onClick={() => setChildren(Math.min(9, children + 1))}
                      className="p-1.5 border border-slate-300 rounded hover:bg-slate-50 text-slate-600"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowPassengerDropdown(false)}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded transition-all"
                  >
                    決定する
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Submit Button */}
        <button
          id="btn-submit-search"
          type="submit"
          className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all text-sm flex items-center justify-center gap-2 shadow-sm shadow-blue-100"
        >
          {activeTab === 'reserve' ? 'きっぷの予約手続きへ進む' : '検索する'}
        </button>
      </form>

      {/* Quick Links below the Form card */}
      <div id="quick-links-panel" className="bg-slate-50 px-5 py-3 border-t border-slate-200 grid grid-cols-3 gap-2 text-center text-[11px] font-bold text-blue-600">
        <button
          id="link-check-reservation"
          type="button"
          onClick={() => alert('予約の確認・変更機能: e5489ログイン画面に遷移します。（シミュレーション）')}
          className="flex items-center justify-center gap-1 hover:text-blue-800 transition-colors py-1 hover:bg-slate-100/50 rounded"
        >
          <CheckSquare className="w-3.5 h-3.5" />
          <span>予約確認・変更</span>
        </button>
        <button
          id="link-icoca-balance"
          type="button"
          onClick={onOpenIcoca}
          className="flex items-center justify-center gap-1 hover:text-blue-800 transition-colors py-1 hover:bg-slate-100/50 rounded"
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>ICOCA残高照会</span>
        </button>
        <button
          id="link-deal-tickets"
          type="button"
          onClick={onOpenValueTickets}
          className="flex items-center justify-center gap-1 hover:text-blue-800 transition-colors py-1 hover:bg-slate-100/50 rounded"
        >
          <Tag className="w-3.5 h-3.5" />
          <span>おトクなきっぷ</span>
        </button>
      </div>
    </div>
  );
}
