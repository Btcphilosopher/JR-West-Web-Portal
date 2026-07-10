import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Clock, Search, HelpCircle, Map, Info, Compass, Smartphone, 
  Send, ShieldAlert, CheckCircle, Train, Plus, Check, MapPin, 
  ChevronRight, Calendar, AlertCircle, FileText, ChevronDown
} from 'lucide-react';
import { FAQItem, StationMapData } from '../types';
import { FAQS, STATION_MAPS, STATIONS } from '../data';

interface QuickMenuWidgetsProps {
  activeWidget: string | null;
  onClose: () => void;
}

export default function QuickMenuWidgets({ activeWidget, onClose }: QuickMenuWidgetsProps) {
  // 1. Timetable State
  const [selectedTimetableStation, setSelectedTimetableStation] = useState('1'); // Shin-Osaka default
  
  // 2. Station Map State
  const [selectedMapStationId, setSelectedMapStationId] = useState('2'); // Osaka default
  const [selectedFloorIdx, setSelectedFloorIdx] = useState(0);
  const [selectedFacility, setSelectedFacility] = useState<any>(null);

  // 3. Lost & Found State
  const [lostCategory, setLostCategory] = useState('wallet');
  const [lostDate, setLostDate] = useState(new Date().toISOString().split('T')[0]);
  const [lostLocation, setLostLocation] = useState('');
  const [lostDescription, setLostDescription] = useState('');
  const [lostContact, setLostContact] = useState('');
  const [lostSuccess, setLostSuccess] = useState(false);
  const [lostTicketId, setLostTicketId] = useState('');

  // 4. FAQ State
  const [faqCategory, setFaqCategory] = useState('all');
  const [faqSearch, setFaqSearch] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // 5. Inquiries State
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('service');
  const [inquiryMsg, setInquiryMsg] = useState('');
  const [inquirySuccess, setInquirySuccess] = useState(false);

  // 6. Accessibility Form State
  const [accessStation, setAccessStation] = useState('1');
  const [accessDate, setAccessDate] = useState('');
  const [accessTime, setAccessTime] = useState('10:00');
  const [accessService, setAccessService] = useState('wheelchair');
  const [accessDetails, setAccessDetails] = useState('');
  const [accessSuccess, setAccessSuccess] = useState(false);

  if (!activeWidget) return null;

  // Mock departures generator for the timetable
  const getMockDepartures = (stationId: string) => {
    const stationName = STATIONS.find(s => s.id === stationId)?.nameJa || '新大阪';
    const isShinkansen = STATIONS.find(s => s.id === stationId)?.isShinkansenStop;

    if (isShinkansen) {
      return [
        { id: 't1', time: '10:15', type: 'のぞみ 12号', destination: '東京行', track: '22番線', status: 'normal', isExpress: true },
        { id: 't2', time: '10:23', type: 'さくら 547号', destination: '鹿児島中央行', track: '20番線', status: 'delay', delayMin: 15, isExpress: true },
        { id: 't3', time: '10:35', type: 'のぞみ 88号', destination: '東京行', track: '21番線', status: 'normal', isExpress: true },
        { id: 't4', time: '10:48', type: 'ひかり 592号', destination: '新大阪始発', track: '24番線', status: 'normal', isExpress: true },
        { id: 't5', time: '11:02', type: 'みずほ 605号', destination: '鹿児島中央行', track: '20番線', status: 'normal', isExpress: true },
        { id: 't6', time: '11:15', type: 'のぞみ 14号', destination: '東京行', track: '22番線', status: 'normal', isExpress: true },
      ];
    } else {
      return [
        { id: 'l1', time: '10:18', type: '新快速', destination: '姫路行', track: '5番線', status: 'normal', isExpress: false },
        { id: 'l2', time: '10:25', type: '関空快速', destination: '関西空港行', track: '1番線', status: 'normal', isExpress: false },
        { id: 'l3', time: '10:32', type: '普通', destination: '京都行', track: '4番線', status: 'normal', isExpress: false },
        { id: 'l4', time: '10:40', type: '特急 サンダーバード', destination: '敦賀行', track: '11番線', status: 'normal', isExpress: true },
        { id: 'l5', time: '10:45', type: '新快速', destination: '網干行', track: '5番線', status: 'normal', isExpress: false },
        { id: 'l6', time: '10:52', type: '丹波路快速', destination: '篠山口行', track: '3番線', status: 'normal', isExpress: false },
      ];
    }
  };

  const handleLostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lostLocation || !lostContact) {
      alert('遺失場所とご連絡先を入力してください。');
      return;
    }
    const ticketId = 'LF-' + new Date().getFullYear() + String(new Date().getMonth()+1).padStart(2,'0') + String(new Date().getDate()).padStart(2,'0') + '-' + Math.floor(100 + Math.random() * 900);
    setLostTicketId(ticketId);
    setLostSuccess(true);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryEmail || !inquiryMsg) {
      alert('メールアドレスとお問い合わせ内容を入力してください。');
      return;
    }
    setInquirySuccess(true);
  };

  const handleAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessDate) {
      alert('乗車予定日を選択してください。');
      return;
    }
    setAccessSuccess(false);
    setAccessSuccess(true);
  };

  // Select Map Data
  const currentMapData = STATION_MAPS.find(m => m.stationId === selectedMapStationId) || STATION_MAPS[0];
  const currentFloor = currentMapData.floors[selectedFloorIdx] || currentMapData.floors[0];

  const getFacilityColor = (type: string) => {
    switch (type) {
      case 'ticket_gate': return 'bg-blue-600 ring-blue-200';
      case 'ticket_office': return 'bg-emerald-600 ring-emerald-200';
      case 'toilet': return 'bg-sky-500 ring-sky-100';
      case 'locker': return 'bg-amber-500 ring-amber-100';
      case 'shop': return 'bg-rose-500 ring-rose-100';
      default: return 'bg-slate-600 ring-slate-100';
    }
  };

  // Rendering Helper
  const renderWidgetContent = () => {
    switch (activeWidget) {
      case 'timetable':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#0052ad]" />
              <h3 className="text-base font-black text-slate-800">駅時刻表・発車予定</h3>
            </div>
            
            {/* Station selector */}
            <div className="grid grid-cols-4 gap-1.5">
              {STATIONS.slice(0, 8).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedTimetableStation(st.id)}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    selectedTimetableStation === st.id
                      ? 'bg-blue-50 border-[#0052ad] text-[#0052ad]'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {st.nameJa}
                </button>
              ))}
            </div>

            {/* Departures table */}
            <div className="bg-slate-50 rounded-xl border border-slate-150 overflow-hidden text-xs">
              <div className="grid grid-cols-5 bg-slate-200/60 p-2.5 font-bold text-slate-500 text-center">
                <span>発車時刻</span>
                <span className="col-span-2">列車名 / 種別</span>
                <span>行先</span>
                <span>のりば</span>
              </div>
              <div className="divide-y divide-slate-150 max-h-64 overflow-y-auto">
                {getMockDepartures(selectedTimetableStation).map((dep) => (
                  <div key={dep.id} className="grid grid-cols-5 p-3 items-center text-center font-semibold text-slate-700 bg-white hover:bg-slate-50/50">
                    <span className="font-mono text-slate-900 text-sm">{dep.time}</span>
                    <span className="col-span-2 flex flex-col items-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        dep.isExpress 
                          ? 'bg-red-50 text-red-700 border border-red-200' 
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {dep.type}
                      </span>
                      {dep.delayMin && (
                        <span className="text-[9px] text-red-600 font-bold mt-1">
                          遅れ 約{dep.delayMin}分
                        </span>
                      )}
                    </span>
                    <span>{dep.destination}</span>
                    <span className="text-slate-500 font-bold">{dep.track}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-[10px] text-slate-400 font-medium leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
              ※本時刻表はデモ用に作成された発車情報です。最新のダイヤ改正内容や荒天による臨時ダイヤ、緊急時の遅延については、運行情報ボードを併せてご確認ください。
            </div>
          </div>
        );

      case 'station_maps':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Map className="w-5 h-5 text-[#0052ad]" />
              <h3 className="text-base font-black text-slate-800">駅・構内マップ案内</h3>
            </div>

            {/* Station Toggle */}
            <div className="flex gap-2 border-b border-slate-100 pb-2">
              {STATION_MAPS.map((m) => (
                <button
                  key={m.stationId}
                  type="button"
                  onClick={() => {
                    setSelectedMapStationId(m.stationId);
                    setSelectedFloorIdx(0);
                    setSelectedFacility(null);
                  }}
                  className={`px-4 py-2 text-xs font-black rounded-lg border transition-all ${
                    selectedMapStationId === m.stationId
                      ? 'bg-[#0052ad] text-white border-[#0052ad]'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {m.stationName.split('(')[0]}
                </button>
              ))}
            </div>

            {/* Floor Selection */}
            <div className="flex gap-1.5">
              {currentMapData.floors.map((fl, idx) => (
                <button
                  key={fl.level}
                  type="button"
                  onClick={() => {
                    setSelectedFloorIdx(idx);
                    setSelectedFacility(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-extrabold rounded border transition-all ${
                    selectedFloorIdx === idx
                      ? 'bg-blue-50 border-blue-400 text-blue-700'
                      : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {fl.level} : {fl.title.split('(')[0]}
                </button>
              ))}
            </div>

            {/* Map Canvas Visualizer */}
            <div className="relative w-full h-52 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
              {/* Floor Plan background schematic lines */}
              <div className="absolute inset-4 border border-dashed border-slate-300 rounded-lg flex items-center justify-center opacity-30 pointer-events-none">
                <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{currentMapData.stationName.split(' ')[0]} - {currentFloor.level} FLOORPLAN</div>
              </div>
              <div className="absolute h-0.5 left-4 right-4 bg-slate-300 opacity-20 top-1/4 pointer-events-none" />
              <div className="absolute h-0.5 left-4 right-4 bg-slate-300 opacity-20 top-2/4 pointer-events-none" />
              <div className="absolute h-0.5 left-4 right-4 bg-slate-300 opacity-20 top-3/4 pointer-events-none" />
              <div className="absolute w-0.5 top-4 bottom-4 bg-slate-300 opacity-20 left-1/3 pointer-events-none" />
              <div className="absolute w-0.5 top-4 bottom-4 bg-slate-300 opacity-20 left-2/3 pointer-events-none" />

              {/* Interactive Dots */}
              {currentFloor.facilities.map((fac, fIdx) => (
                <button
                  key={fIdx}
                  type="button"
                  onClick={() => setSelectedFacility(fac)}
                  style={{ left: `${fac.x}%`, top: `${fac.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-white font-bold text-[10px] flex items-center justify-center ring-4 transition-all duration-200 hover:scale-125 z-10 ${
                    getFacilityColor(fac.type)
                  } ${selectedFacility?.name === fac.name ? 'scale-125 animate-pulse ring-amber-300' : ''}`}
                >
                  {fac.type === 'toilet' ? 'WC' : fac.type === 'locker' ? 'LK' : fac.type === 'ticket_gate' ? 'GT' : fac.type === 'ticket_office' ? '窓' : '店'}
                </button>
              ))}
            </div>

            {/* Selected Facility Detail */}
            <AnimatePresence mode="wait">
              {selectedFacility ? (
                <motion.div
                  key={selectedFacility.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-blue-50 border border-blue-200/60 p-4 rounded-xl text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#0052ad] text-sm flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {selectedFacility.name}
                    </span>
                    <span className="text-[10px] bg-blue-600 text-white font-extrabold px-1.5 py-0.5 rounded capitalize">
                      {selectedFacility.type.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-slate-600 font-medium leading-relaxed pt-1">
                    {selectedFacility.description || '駅改札内・外に設置されており、誰でもご利用いただけます。バリアフリー設計。'}
                  </p>
                </motion.div>
              ) : (
                <div className="border border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center text-xs text-slate-400 min-h-[70px]">
                  構内の丸いマーカー（WC:お手洗い、LK:ロッカー、GT:改札、窓:窓口）をタップすると、場所の詳細な案内が表示されます。
                </div>
              )}
            </AnimatePresence>
          </div>
        );

      case 'lost_found':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-red-600" />
              <h3 className="text-base font-black text-slate-800">お忘れ物をしたとき（受付・照会）</h3>
            </div>

            <AnimatePresence mode="wait">
              {!lostSuccess ? (
                <motion.form key="form" onSubmit={handleLostSubmit} className="space-y-3 text-xs">
                  <p className="text-slate-500 font-medium leading-relaxed mb-1">
                    車内や駅構内でお忘れ物をした場合は、本フォームから検索申請を行えます。JR西日本の総合お忘れ物センターと自動で照合を行います。
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-600 font-extrabold mb-1">お忘れ物の種類</label>
                      <select
                        value={lostCategory}
                        onChange={(e) => setLostCategory(e.target.value)}
                        className="w-full h-9 border border-slate-300 rounded px-2 font-semibold"
                      >
                        <option value="wallet">財布・パスケース</option>
                        <option value="phone">スマートフォン・携帯電話</option>
                        <option value="bag">バッグ・リュック</option>
                        <option value="umbrella">傘</option>
                        <option value="keys">鍵・キーケース</option>
                        <option value="clothing">衣類・帽子</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-600 font-extrabold mb-1">お忘れ物の日にち</label>
                      <input
                        type="date"
                        value={lostDate}
                        onChange={(e) => setLostDate(e.target.value)}
                        className="w-full h-9 border border-slate-300 rounded px-2 font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-extrabold mb-1">お忘れ物をした場所（路線・駅など）</label>
                    <input
                      type="text"
                      placeholder="例：山陽新幹線 のぞみ12号車内、大阪駅改札付近"
                      value={lostLocation}
                      onChange={(e) => setLostLocation(e.target.value)}
                      className="w-full h-9 border border-slate-300 rounded px-3 font-semibold focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-extrabold mb-1">特徴・詳細（色、形、ブランドなど）</label>
                    <textarea
                      placeholder="例：黒い革製の二つ折り財布、中にJ-WESTカードと免許証が入っています。"
                      value={lostDescription}
                      onChange={(e) => setLostDescription(e.target.value)}
                      className="w-full h-16 border border-slate-300 rounded p-2 font-semibold focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-extrabold mb-1">ご連絡先（携帯電話番号など）</label>
                    <input
                      type="tel"
                      placeholder="例：090-1234-5678"
                      value={lostContact}
                      onChange={(e) => setLostContact(e.target.value)}
                      className="w-full h-9 border border-slate-300 rounded px-3 font-semibold focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all text-xs"
                  >
                    お忘れ物センターに照合を申請する
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6 text-center text-xs space-y-4"
                >
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                  <div>
                    <h4 className="font-black text-slate-900 text-sm">お忘れ物の申請が完了しました</h4>
                    <p className="text-slate-500 font-semibold leading-relaxed mt-1">
                      JR西日本お忘れ物センターにてデータベースとの即時マッチングを開始しました。<br />
                      該当する品が見つかり次第、お電話（<span className="font-bold">{lostContact}</span>）にてご連絡いたします。
                    </p>
                  </div>

                  <div className="bg-white border border-emerald-100 rounded-xl p-3 max-w-xs mx-auto">
                    <div className="text-[10px] text-slate-400 font-bold uppercase">申請お控え番号</div>
                    <div className="text-base font-mono font-bold text-slate-800 tracking-wider">{lostTicketId}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setLostSuccess(false);
                      setLostLocation('');
                      setLostDescription('');
                      setLostContact('');
                    }}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-lg transition-all text-[11px]"
                  >
                    新しく別の捜索申請を出す
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );

      case 'faqs':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-[#0052ad]" />
              <h3 className="text-base font-black text-slate-800">よくあるご質問（FAQ）</h3>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="キーワードを入力（例：予約変更、払い戻し、ICOCA）"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                className="w-full h-10 pl-10 pr-4 border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#0052ad]"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            {/* Categories */}
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {['all', 'きっぷ・予約', 'ICOCA', '遅延・証明書'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-black border whitespace-nowrap shrink-0 transition-all ${
                    faqCategory === cat
                      ? 'bg-slate-800 text-white border-slate-800'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'all' ? 'すべて' : cat}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {FAQS.filter(f => 
                (faqCategory === 'all' || f.category === faqCategory) &&
                (f.question.toLowerCase().includes(faqSearch.toLowerCase()) || f.answer.toLowerCase().includes(faqSearch.toLowerCase()))
              ).map((faq) => {
                const isFaqExpanded = expandedFaq === faq.id;
                return (
                  <div key={faq.id} className="border border-slate-200 rounded-lg overflow-hidden text-xs">
                    <button
                      type="button"
                      onClick={() => setExpandedFaq(isFaqExpanded ? null : faq.id)}
                      className="w-full text-left p-3 bg-slate-50/50 hover:bg-slate-50 font-extrabold text-slate-800 flex items-center justify-between gap-3"
                    >
                      <span className="flex items-start gap-2">
                        <span className="text-red-500 font-bold">Q.</span>
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isFaqExpanded ? 'rotate-180 text-slate-600' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isFaqExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="bg-white border-t border-slate-200/60 p-4 text-slate-600 font-medium leading-relaxed"
                        >
                          <span className="text-emerald-500 font-bold text-sm block mb-1">A.</span>
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'inquiries':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#0052ad]" />
              <h3 className="text-base font-black text-slate-800">お問い合わせ・ご意見窓口</h3>
            </div>

            <AnimatePresence mode="wait">
              {!inquirySuccess ? (
                <motion.form key="form" onSubmit={handleInquirySubmit} className="space-y-3 text-xs">
                  <p className="text-slate-500 font-medium leading-relaxed mb-1">
                    列車サービス、ICOCA機能、ウェブサイトに関するご意見・ご要望やお問い合わせを承っております。
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-600 font-extrabold mb-1">お名前（任意）</label>
                      <input
                        type="text"
                        placeholder="例：西日本 太郎"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full h-9 border border-slate-300 rounded px-3 font-semibold focus:outline-none focus:ring-1 focus:ring-[#0052ad]"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-extrabold mb-1">返信先メールアドレス</label>
                      <input
                        type="email"
                        placeholder="例：user@example.com"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="w-full h-9 border border-slate-300 rounded px-3 font-semibold focus:outline-none focus:ring-1 focus:ring-[#0052ad]"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-extrabold mb-1">お問い合わせ種別</label>
                    <select
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full h-9 border border-slate-300 rounded px-2 font-semibold focus:outline-none focus:ring-1 focus:ring-[#0052ad]"
                    >
                      <option value="service">駅・車内サービスについてのご意見</option>
                      <option value="e5489">ネット予約「e5489」について</option>
                      <option value="icoca">ICOCAカード・モバイルICOCAについて</option>
                      <option value="web">ウェブサイトの不具合・使いやすさ</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-extrabold mb-1">お問い合わせ内容</label>
                    <textarea
                      placeholder="具体的な状況や、ご意見、ご質問をご記入ください。"
                      value={inquiryMsg}
                      onChange={(e) => setInquiryMsg(e.target.value)}
                      className="w-full h-24 border border-slate-300 rounded p-2.5 font-semibold focus:outline-none focus:ring-1 focus:ring-[#0052ad]"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 bg-[#0052ad] hover:bg-blue-800 text-white font-bold rounded-lg transition-all text-xs flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    送信する
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6 text-center text-xs space-y-4 animate-fade-in"
                >
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                  <div>
                    <h4 className="font-black text-slate-900 text-sm">お問い合わせを送信しました</h4>
                    <p className="text-slate-500 font-semibold leading-relaxed mt-1">
                      ご意見をお送りいただきありがとうございます。いただいたご指摘をもとに、さらなるサービスの向上に努めてまいります。内容によっては、数日以内に返信用アドレス（<span className="font-bold">{inquiryEmail}</span>）まで担当者よりご連絡いたします。
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setInquirySuccess(false);
                      setInquiryMsg('');
                    }}
                    className="px-4 py-2 bg-[#0052ad] hover:bg-blue-800 text-white font-bold rounded-lg transition-all text-[11px]"
                  >
                    閉じる
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );

      case 'accessibility':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Train className="w-5 h-5 text-[#0052ad]" />
              <h3 className="text-base font-black text-slate-800">おからだの不自由なお客様へ（乗降支援予約）</h3>
            </div>

            <AnimatePresence mode="wait">
              {!accessSuccess ? (
                <motion.form key="form" onSubmit={handleAccessSubmit} className="space-y-3 text-xs">
                  <p className="text-slate-500 font-medium leading-relaxed mb-1">
                    車いすをご利用のお客様や、歩行補助が必要なお客様が安心してJR線をご利用いただけるよう、乗降口への駅係員の配置やスロープ板の準備をお手配する事前相談フォームです。
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-600 font-extrabold mb-1">ご利用駅</label>
                      <select
                        value={accessStation}
                        onChange={(e) => setAccessStation(e.target.value)}
                        className="w-full h-9 border border-slate-300 rounded px-2 font-semibold"
                      >
                        {STATIONS.map((st) => (
                          <option key={st.id} value={st.id}>{st.nameJa}駅</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-600 font-extrabold mb-1">ご乗車日時</label>
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          type="date"
                          value={accessDate}
                          onChange={(e) => setAccessDate(e.target.value)}
                          className="w-full h-9 border border-slate-300 rounded px-2 font-semibold"
                          required
                        />
                        <input
                          type="time"
                          value={accessTime}
                          onChange={(e) => setAccessTime(e.target.value)}
                          className="w-full h-9 border border-slate-300 rounded px-2 font-semibold"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-extrabold mb-1">ご希望のサポート内容</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'wheelchair', label: '車いす介助・スロープ' },
                        { id: 'visual', label: '視覚障害者同行ガイド' },
                        { id: 'elderly', label: '歩行補助・案内' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setAccessService(item.id)}
                          className={`p-2.5 rounded border font-extrabold transition-all text-center ${
                            accessService === item.id
                              ? 'bg-blue-50 border-[#0052ad] text-[#0052ad]'
                              : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-extrabold mb-1">詳細や要望（持ち込み手荷物、切符種類など）</label>
                    <textarea
                      placeholder="例：電動車いす（幅65cm）を使用しています。介助者1名同伴。当日、特急列車の車いす用座席へのご案内を希望します。"
                      value={accessDetails}
                      onChange={(e) => setAccessDetails(e.target.value)}
                      className="w-full h-16 border border-slate-300 rounded p-2.5 font-semibold focus:outline-none focus:ring-1 focus:ring-[#0052ad]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 bg-[#0052ad] hover:bg-blue-800 text-white font-bold rounded-lg transition-all text-xs"
                  >
                    介助支援を手配・登録する
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6 text-center text-xs space-y-4"
                >
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                  <div>
                    <h4 className="font-black text-slate-900 text-sm">乗降支援のお手配・登録を承りました</h4>
                    <p className="text-slate-500 font-semibold leading-relaxed mt-1">
                      ご指定の日時（<span className="font-bold">{accessDate} {accessTime}</span>）、<span className="font-bold">{STATIONS.find(s=>s.id===accessStation)?.nameJa}駅</span>にて改札口の駅係員がスロープ等の準備を整えてお待ちいたします。<br />
                      ご利用開始時間の15分前までに改札の「みどりの窓口」または改札窓口の係員までお申し出ください。
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAccessSuccess(false)}
                    className="px-4 py-2 bg-[#0052ad] hover:bg-blue-800 text-white font-bold rounded-lg transition-all text-[11px]"
                  >
                    閉じる
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );

      case 'ticket_pickup':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#0052ad]" />
              <h3 className="text-base font-black text-slate-800">きっぷの受け取り方法のご案内</h3>
            </div>
            
            <div className="space-y-3.5 text-xs">
              <p className="text-slate-500 font-medium leading-relaxed">
                JR西日本のネット予約サービス「e5489」などで予約したきっぷは、JR西日本の各駅にある黄色の「みどりの券売機」や「みどりの窓口」でスムーズに受け取ることができます。
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    step: '1',
                    title: '「受取」メニューを押す',
                    desc: '券売機トップ画面の「5489」または「予約したきっぷの受取」をタッチします。'
                  },
                  {
                    step: '2',
                    title: 'カード・QRを提示する',
                    desc: '決済で使用したクレジットカードを入れるか、メールで届いた受取用QRコードをかざします。'
                  },
                  {
                    step: '3',
                    title: '暗証番号を入れ、受取',
                    desc: 'クレジットカードの暗証番号を入力、予約きっぷを選択し発券します。領収書も発券可能です。'
                  }
                ].map((item) => (
                  <div key={item.step} className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-2 relative">
                    <span className="absolute right-3.5 top-3 text-slate-300 font-mono font-bold text-3xl leading-none">
                      {item.step}
                    </span>
                    <h4 className="font-extrabold text-slate-900 pr-5 leading-tight">{item.title}</h4>
                    <p className="text-slate-500 font-medium leading-relaxed text-[11px] mt-0.5">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Warning/Tips */}
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200/50 flex gap-2.5">
                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-amber-800">お受け取りに必要な持ち物</div>
                  <ul className="list-disc pl-4 space-y-1 text-amber-700 leading-relaxed font-semibold mt-1">
                    <li>決済したクレジットカード</li>
                    <li>または 予約確認メールに記載された「予約番号（5桁）」と「登録済みの電話番号（下4桁）」</li>
                    <li>※J-WESTカード会員様はJ-WESTカードでの認証が最も簡単です。</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-6 text-slate-500">
            コンテンツ準備中...
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content Body */}
        <div className="mt-2">
          {renderWidgetContent()}
        </div>
      </motion.div>
    </div>
  );
}
