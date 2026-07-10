import React, { useState } from 'react';
import { 
  Menu, Search, User, Clock, ChevronDown, ChevronRight, 
  AlertCircle, RefreshCw, CheckSquare, CreditCard, Tag, 
  Map, ClipboardList, HelpCircle, Mail, HelpCircle as Handicap, 
  ArrowUp, ShieldAlert, CheckCircle2, Info, BookOpen, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_ALERTS } from './data';
import { ServiceAlert } from './types';

// Importing Custom Sub-Components
import TicketSearch from './components/TicketSearch';
import ServiceAlerts from './components/ServiceAlerts';
import MapSearch from './components/MapSearch';
import RecommendedTickets from './components/RecommendedTickets';
import QuickMenuWidgets from './components/QuickMenuWidgets';
import IcocaInquiry from './components/IcocaInquiry';
import SearchResultsModal from './components/SearchResultsModal';

export default function App() {
  // Service Alerts state
  const [alerts, setAlerts] = useState<ServiceAlert[]>(INITIAL_ALERTS);
  const [isRefreshingAlerts, setIsRefreshingAlerts] = useState(false);
  
  // Interactive Modal triggers
  const [activeQuickWidget, setActiveQuickWidget] = useState<string | null>(null);
  const [showIcocaPortal, setShowIcocaPortal] = useState(false);
  const [showValueTicketsHint, setShowValueTicketsHint] = useState(false);
  
  // Search result State
  const [activeSearchResult, setActiveSearchResult] = useState<{
    from: string;
    to: string;
    date: string;
    time: string;
    adults: number;
    children: number;
  } | null>(null);

  const handleRefreshAlerts = () => {
    setIsRefreshingAlerts(true);
    setTimeout(() => {
      // Simulate checking for alerts and updating the list with updated times
      setAlerts(prev => prev.map(a => ({
        ...a,
        lastUpdated: `5月20日 ${new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}現在`
      })));
      setIsRefreshingAlerts(false);
    }, 1000);
  };

  const handleTicketSearch = (from: string, to: string, date: string, time: string, adults: number, children: number) => {
    setActiveSearchResult({ from, to, date, time, adults, children });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 10 Quick Menu list with icons
  const quickMenuItems = [
    { id: 'timetable', label: '時刻表', desc: '各駅の発車時刻案内', icon: <Clock className="w-5 h-5 text-slate-500" /> },
    { id: 'timetable', label: '運賃・料金検索', desc: '乗車券と特急券の料金', icon: <Search className="w-5 h-5 text-slate-500" /> },
    { id: 'timetable', label: '経路検索', desc: '乗り換えルート案内', icon: <ClipboardList className="w-5 h-5 text-slate-500" /> },
    { id: 'alerts_scroll', label: '列車の運行状況', desc: '最新の遅延・見合わせ情報', icon: <AlertCircle className="w-5 h-5 text-slate-500" /> },
    { id: 'station_maps', label: '駅・構内図', desc: '主要駅構内のマップ案内', icon: <Map className="w-5 h-5 text-slate-500" /> },
    { id: 'lost_found', label: '忘れ物をしたとき', desc: 'お忘れ物の捜索申請', icon: <ShieldAlert className="w-5 h-5 text-slate-500" /> },
    { id: 'ticket_pickup', label: 'きっぷの受け取り', desc: 'e5489きっぷの受取方法', icon: <BookOpen className="w-5 h-5 text-slate-500" /> },
    { id: 'faqs', label: 'よくあるご質問', desc: 'きっぷやICOCAの疑問解決', icon: <HelpCircle className="w-5 h-5 text-slate-500" /> },
    { id: 'inquiries', label: 'お問い合わせ', desc: 'ご意見・ご要望はこちらから', icon: <Mail className="w-5 h-5 text-slate-500" /> },
    { id: 'accessibility', label: 'おからだの不自由なお客様へ', desc: '駅係員の乗降介助お手配', icon: <Handicap className="w-5 h-5 text-slate-500" /> },
  ];

  return (
    <div id="jr-west-portal-root" className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-blue-100 selection:text-blue-600">
      
      {/* 1. Header component */}
      <header id="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm px-4 lg:px-8">
        <div className="max-w-7xl mx-auto h-[72px] flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg id="jr-logo-svg" className="h-8 w-auto text-blue-600" viewBox="0 0 160 40" fill="currentColor" aria-label="JR西日本ロゴ">
              {/* JR Symbol */}
              <path d="M5,8 H30 L38,18 L30,28 H5 Z M14,14 V22 H24 L20,17 L24,14 Z" fill="currentColor" />
              <path d="M42,8 H52 V22 H42 Z M42,24 H52 V28 H42 Z" fill="currentColor" />
              {/* Connecting abstract speed-line ribbon */}
              <path d="M48,15 Q68,-2 92,10 L98,14 Q74,4 58,22 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <path d="M44,19 Q64,2 88,14 L94,18 Q70,8 54,26 Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.75" />
              {/* Brand Typography */}
              <text x="65" y="27" fontSize="13" fontWeight="900" fill="currentColor" letterSpacing="1">JR西日本</text>
            </svg>
          </div>

          {/* Center Navigation for Large Screens */}
          <nav id="header-nav" className="hidden lg:flex items-center gap-8 text-xs font-bold text-slate-500">
            <button type="button" onClick={() => window.alert('きっぷ・予約情報ページ（シミュレーション）')} className="hover:text-blue-600 transition-colors py-2 px-1">きっぷ・予約</button>
            <button type="button" onClick={() => window.alert('鉄道・きっぷの利用ガイドページ（シミュレーション）')} className="hover:text-blue-600 transition-colors py-2 px-1">鉄道・きっぷの利用</button>
            <button type="button" onClick={() => window.alert('エリア・観光情報（シミュレーション）')} className="hover:text-blue-600 transition-colors py-2 px-1">エリア・観光</button>
            <button type="button" onClick={() => setShowIcocaPortal(true)} className="hover:text-blue-600 text-blue-600 font-extrabold transition-colors py-2 px-3 bg-blue-50 rounded-lg">ICOCA</button>
            <button type="button" onClick={() => window.alert('企業・IR・採用情報（シミュレーション）')} className="hover:text-blue-600 transition-colors py-2 px-1">企業・IR・採用</button>
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-1">
            <button
              id="header-btn-mypage"
              type="button"
              onClick={() => window.alert('マイページへログインします。J-WEST IDをご入力ください。（シミュレーション）')}
              className="flex flex-col items-center justify-center w-12 h-12 text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-all"
            >
              <User className="w-4 h-4" />
              <span className="text-[9px] font-bold mt-0.5">マイページ</span>
            </button>
            <button
              id="header-btn-search"
              type="button"
              onClick={() => setActiveQuickWidget('faqs')}
              className="flex flex-col items-center justify-center w-12 h-12 text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-all"
            >
              <Search className="w-4 h-4" />
              <span className="text-[9px] font-bold mt-0.5">検索</span>
            </button>
            <button
              id="header-btn-menu"
              type="button"
              onClick={() => window.alert('サイトマップメニューを表示します。')}
              className="flex flex-col items-center justify-center w-12 h-12 text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-all"
            >
              <Menu className="w-4 h-4" />
              <span className="text-[9px] font-bold mt-0.5">メニュー</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Top Urgent Announcement Alert Banner */}
      <div id="top-alerts-banner" className="bg-blue-50 border-b border-blue-100 px-4 py-2.5 text-xs text-slate-700 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="shrink-0 bg-red-600 text-white font-extrabold px-1.5 py-0.5 rounded text-[10px] tracking-tight">
              運行情報
            </span>
            <span className="font-extrabold truncate text-blue-600">
              山陽新幹線 一部区間で遅れが発生しています（5月20日 10:15現在）
            </span>
          </div>
          <button
            id="btn-alert-dropdown-expand"
            type="button"
            onClick={() => {
              const el = document.getElementById('service-alerts-card');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-slate-400 hover:text-slate-700 transition-colors shrink-0"
            title="運行情報の詳細を見る"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. Hero Section (Combined with Overlaid Form Card) */}
      <section id="hero-banner-section" className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 overflow-hidden lg:h-[500px] border-b border-slate-200">
        
        {/* Decorative background glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />

        {/* Desktop Layout (Form floats on top of landscape image) */}
        <div className="max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-12 relative z-10">
          
          {/* Ticket Booking Card (Left side overlaid on desktop) */}
          <div className="col-span-1 lg:col-span-5 flex items-center justify-center p-4 lg:p-8 z-20">
            <div className="w-full drop-shadow-2xl">
              <TicketSearch 
                onSearch={handleTicketSearch}
                onOpenIcoca={() => setShowIcocaPortal(true)}
                onOpenValueTickets={() => setShowValueTicketsHint(true)}
              />
            </div>
          </div>

          {/* Hero Landscape & Promo text (Right side) */}
          <div className="col-span-1 lg:col-span-7 relative h-64 sm:h-80 lg:h-full overflow-hidden flex items-center">
            {/* Background Image of Mount Fuji and Shinkansen */}
            <img
              id="hero-shinkansen-bg"
              src="/src/assets/images/shinkansen_fuji_hero_1783687225234.jpg"
              alt="富士山の麓を駆け抜ける新幹線"
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none opacity-90 lg:opacity-100"
              referrerPolicy="no-referrer"
            />
            {/* Premium modern shadow overlay to make text highly readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent pointer-events-none" />

            {/* Promo Text Copy Overlaid on Image */}
            <div className="relative p-6 sm:p-12 text-white space-y-4 max-w-lg z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-extrabold tracking-wider text-blue-200 uppercase">
                <Sparkles className="w-3 h-3 text-blue-400" />
                快適な列車の旅を、あなたに。
              </div>
              <h1 id="hero-marketing-headline" className="text-2xl sm:text-4xl font-black tracking-tight leading-tight drop-shadow-sm text-white">
                いつもの移動を、<br />もっと快適に。
              </h1>
              <p id="hero-marketing-subtext" className="text-xs sm:text-sm font-semibold text-slate-200 leading-relaxed drop-shadow-sm">
                安心・安全なサービスと、便利なチケットレス。<br />
                西日本エリアのスマートな旅をサポートします。
              </p>
              
              <div className="pt-2">
                <button
                  id="hero-btn-explore"
                  type="button"
                  onClick={() => setActiveQuickWidget('ticket_pickup')}
                  className="bg-white hover:bg-slate-50 text-slate-900 font-extrabold text-xs px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 group active:scale-95"
                >
                  詳細ガイドを見る
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Main Body Grid (Service Status & Map search) */}
      <main id="portal-main-content" className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-10">
        
        {/* Service Alerts & Area Map Grid */}
        <section id="service-map-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Service Alerts list */}
          <div className="lg:col-span-7">
            <ServiceAlerts 
              alerts={alerts}
              onRefresh={handleRefreshAlerts}
              isRefreshing={isRefreshingAlerts}
            />
          </div>

          {/* Area Map Region Select */}
          <div className="lg:col-span-5">
            <MapSearch />
          </div>

        </section>

        {/* 5. Recommended Tickets Section */}
        <section id="recommended-tickets">
          <RecommendedTickets />
        </section>

        {/* 6. ICOCA Promotional Banner */}
        <section id="icoca-banner-block">
          <button
            id="icoca-promo-banner-btn"
            type="button"
            onClick={() => setShowIcocaPortal(true)}
            className="w-full text-left bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100 hover:border-[#00a3e0] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 transition-all hover:shadow-md active:scale-[0.99] group relative overflow-hidden"
          >
            {/* Subtle city vector sketch outline overlay */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-10 pointer-events-none flex items-end justify-end select-none">
              <svg viewBox="0 0 400 150" className="w-full h-auto">
                <rect x="50" y="50" width="30" height="100" fill="currentColor" />
                <rect x="100" y="30" width="45" height="120" fill="currentColor" />
                <rect x="180" y="70" width="35" height="80" fill="currentColor" />
                <circle cx="300" cy="60" r="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5" />
              </svg>
            </div>

            {/* Left promo info */}
            <div className="space-y-2 z-10">
              <div className="flex items-center gap-2.5">
                <span className="bg-[#00a3e0] text-white font-black text-[10px] px-2 py-0.5 rounded tracking-wide">
                  交通系ICカード
                </span>
                <span className="font-sans font-black text-slate-800 text-sm">ICOCA（イコカ）</span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                1枚で、電車もバスも、お買い物も。
              </h3>
              <p className="text-xs text-slate-500 font-semibold max-w-md leading-relaxed">
                切符を買わずにタッチするだけで改札を通行可能！駅ナカのコンビニや自動販売機、街中のお店での電子マネー決済にも完全対応しています。スマホで使えるモバイルICOCAも大好評。
              </p>
              
              <div className="pt-1">
                <span className="text-xs font-black text-[#0052ad] flex items-center gap-1 group-hover:underline">
                  お持ちのICOCA残高を確認する（オンライン照会）
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>

            {/* Right mock card illustration & cute CTA button */}
            <div className="flex items-center gap-4 shrink-0 z-10">
              <div className="w-32 h-20 bg-gradient-to-br from-[#00a3e0] to-[#0052ad] rounded-lg shadow-md p-3 flex flex-col justify-between text-white font-mono text-[10px] border border-white/20 select-none">
                <div className="font-sans font-black tracking-widest">ICOCA</div>
                <div className="w-5 h-3.5 bg-amber-400 rounded-sm" />
                <div className="flex justify-between items-end">
                  <span>JW••••••••</span>
                  <span className="text-[8px] font-sans bg-white/25 px-1 rounded">デモ対応</span>
                </div>
              </div>
              
              <div className="hidden sm:block h-11 px-5 bg-white border border-slate-200 group-hover:border-blue-400 text-slate-700 group-hover:text-blue-600 font-black text-xs rounded-xl shadow-sm transition-all flex items-center justify-center">
                詳しく見る
              </div>
            </div>
          </button>
        </section>

        {/* 7. Frequently Used Menu (Grid of 10 items) */}
        <section id="frequent-menus" className="space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-black text-slate-800 tracking-tight flex items-center gap-1.5">
              <span className="w-1.5 h-3.5 bg-blue-600 rounded-full inline-block" />
              よく利用されるメニュー
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {quickMenuItems.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (item.id === 'alerts_scroll') {
                    const el = document.getElementById('service-alerts-card');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setActiveQuickWidget(item.id);
                  }
                }}
                className="bg-white border border-slate-200 hover:border-blue-500 rounded-xl p-4 flex flex-col items-center text-center justify-center h-28 gap-2.5 hover:shadow-sm transition-all duration-200 active:scale-95 group"
              >
                <div className="p-2 bg-slate-50 rounded-full group-hover:bg-blue-50/70 group-hover:text-blue-600 text-slate-500 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs font-black text-slate-800 group-hover:text-blue-600 leading-none transition-colors">
                    {item.label}
                  </div>
                  <div className="text-[9px] text-slate-400 font-bold leading-none mt-1 group-hover:text-slate-500 transition-colors">
                    {item.desc.slice(0, 14)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 8. Notice / News Banner */}
        <section id="notices-banner" className="bg-slate-100 border border-slate-200/60 rounded-xl p-4 flex flex-col sm:flex-row items-baseline sm:items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="bg-slate-500 text-white font-black text-[9px] px-1.5 py-0.5 rounded tracking-wider shrink-0 uppercase">
              お知らせ
            </span>
            <span className="font-mono text-slate-400 font-bold shrink-0">2026年5月15日</span>
            <span className="font-extrabold text-slate-700 hover:text-blue-600 transition-colors cursor-pointer">
              「WESTERポイントサービス」の内容を一部変更します。提携クレジットカードでのチャージ還元率がさらにアップ。
            </span>
          </div>
          <button
            type="button"
            onClick={() => window.alert('プレスリリース・お知らせ一覧に遷移します。')}
            className="text-blue-600 font-black text-xs whitespace-nowrap hover:underline"
          >
            お知らせ一覧へ
          </button>
        </section>
      </main>

      {/* 9. Footer Component */}
      <footer id="main-footer" className="bg-slate-50 border-t border-slate-200 text-slate-600">
        
        {/* Top Footer navigation links */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-5 gap-8 text-xs border-b border-slate-200/60">
          
          {/* Column 1 */}
          <div className="space-y-3">
            <h4 className="font-black text-slate-800 border-l-2 border-blue-600 pl-2 leading-none uppercase">きっぷ・予約</h4>
            <ul className="space-y-2 font-semibold text-slate-500">
              <li><button type="button" onClick={() => handleTicketSearch('新大阪', '広島', '2026-07-10', '10:00', 1, 0)} className="hover:text-blue-600">きっぷを予約する</button></li>
              <li><button type="button" onClick={() => window.alert('予約の確認・変更はこちら')} className="hover:text-blue-600">予約の確認・変更</button></li>
              <li><button type="button" onClick={() => window.alert('割引・特別きっぷのご紹介')} className="hover:text-blue-600">おトクなきっぷ</button></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="space-y-3">
            <h4 className="font-black text-slate-800 border-l-2 border-blue-600 pl-2 leading-none uppercase">鉄道・きっぷの利用</h4>
            <ul className="space-y-2 font-semibold text-slate-500">
              <li><button type="button" onClick={() => setActiveQuickWidget('timetable')} className="hover:text-blue-600">運賃・料金検索</button></li>
              <li><button type="button" onClick={() => setShowIcocaPortal(true)} className="hover:text-blue-600">ICOCAのご利用</button></li>
              <li><button type="button" onClick={() => setActiveQuickWidget('ticket_pickup')} className="hover:text-blue-600">きっぷの受け取り</button></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-3">
            <h4 className="font-black text-slate-800 border-l-2 border-blue-600 pl-2 leading-none uppercase">エリア・観光</h4>
            <ul className="space-y-2 font-semibold text-slate-500">
              <li><button type="button" onClick={() => window.alert('観光旅行案内')} className="hover:text-blue-600">観光・旅行</button></li>
              <li><button type="button" onClick={() => window.alert('観光列車一覧')} className="hover:text-blue-600">観光列車</button></li>
              <li><button type="button" onClick={() => window.alert('お土産・商業施設案内')} className="hover:text-blue-600">駅ナカ・駅チカ情報</button></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-3">
            <h4 className="font-black text-slate-800 border-l-2 border-blue-600 pl-2 leading-none uppercase">ICOCA</h4>
            <ul className="space-y-2 font-semibold text-slate-500">
              <li><button type="button" onClick={() => setShowIcocaPortal(true)} className="hover:text-blue-600">ICOCAを知る</button></li>
              <li><button type="button" onClick={() => setShowIcocaPortal(true)} className="hover:text-blue-600">ポイント・特典</button></li>
              <li><button type="button" onClick={() => setShowIcocaPortal(true)} className="hover:text-blue-600">チャージ（入金）する</button></li>
            </ul>
          </div>

          {/* Column 5 */}
          <div className="space-y-3">
            <h4 className="font-black text-slate-800 border-l-2 border-blue-600 pl-2 leading-none uppercase">企業・IR・採用</h4>
            <ul className="space-y-2 font-semibold text-slate-500">
              <li><button type="button" onClick={() => window.alert('会社概要・プレスリリース')} className="hover:text-blue-600">企業情報</button></li>
              <li><button type="button" onClick={() => window.alert('株主・投資家向け情報')} className="hover:text-blue-600">IR情報</button></li>
              <li><button type="button" onClick={() => window.alert('新卒・中途採用サイトへ')} className="hover:text-blue-600">採用情報</button></li>
            </ul>
          </div>

        </div>

        {/* Bottom footer bar */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-bold text-slate-500">
          
          {/* Logo & Legal Links */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <svg id="footer-logo" className="h-6 w-auto text-slate-400 hover:text-blue-600 transition-colors" viewBox="0 0 160 40" fill="currentColor">
              <path d="M5,8 H30 L38,18 L30,28 H5 Z M14,14 V22 H24 L20,17 L24,14 Z" />
              <path d="M42,8 H52 V22 H42 Z M42,24 H52 V28 H42 Z" />
              <text x="65" y="27" fontSize="13" fontWeight="900" letterSpacing="1">JR西日本</text>
            </svg>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <button type="button" onClick={() => window.alert('ご利用にあたって（利用規約）')} className="hover:text-blue-600">ご利用にあたって</button>
            <button type="button" onClick={() => window.alert('プライバシーポリシー（個人情報保護方針）')} className="hover:text-blue-600">プライバシーポリシー</button>
            <button type="button" onClick={() => window.alert('サイトマップ一覧')} className="hover:text-blue-600">サイトマップ</button>
            <button type="button" onClick={() => window.alert('English Website of JR-West')} className="hover:text-blue-500">English</button>
          </div>

          {/* Copyright & Scroll To Top */}
          <div className="flex items-center gap-4">
            <span className="font-medium text-slate-400">
              © West Japan Railway Company All Rights Reserved.
            </span>
            <button
              id="footer-btn-scrolltop"
              type="button"
              onClick={scrollToTop}
              className="p-2 bg-slate-800 hover:bg-slate-950 text-white rounded-full shadow hover:shadow-md transition-all active:scale-95"
              title="ページ先頭へ戻る"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </footer>

      {/* ======================================================= */}
      {/* OVERLAYING INTERACTIVE DIALOG MODALS                    */}
      {/* ======================================================= */}
      
      {/* 1. Ticket Search Results booking flow */}
      <AnimatePresence>
        {activeSearchResult && (
          <SearchResultsModal 
            from={activeSearchResult.from}
            to={activeSearchResult.to}
            date={activeSearchResult.date}
            time={activeSearchResult.time}
            adults={activeSearchResult.adults}
            children={activeSearchResult.children}
            onClose={() => setActiveSearchResult(null)}
          />
        )}
      </AnimatePresence>

      {/* 2. ICOCA Card Balance Portal */}
      <AnimatePresence>
        {showIcocaPortal && (
          <IcocaInquiry onClose={() => setShowIcocaPortal(false)} />
        )}
      </AnimatePresence>

      {/* 3. Quick widgets modal (timetable, maps, lost&found, faqs, inquiries, accessibility) */}
      <AnimatePresence>
        {activeQuickWidget && (
          <QuickMenuWidgets 
            activeWidget={activeQuickWidget}
            onClose={() => setActiveQuickWidget(null)}
          />
        )}
      </AnimatePresence>

      {/* 4. Value tickets quick guide hint popup */}
      <AnimatePresence>
        {showValueTicketsHint && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-sm w-full p-6 text-slate-800 space-y-4"
            >
              <div className="flex items-center gap-2.5 text-amber-600">
                <Tag className="w-5 h-5" />
                <h4 className="font-black text-slate-900 text-sm">「おトクなきっぷ」のご案内</h4>
              </div>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                JR西日本では、早期予約で大幅割引となる「WEB早特」や、乗り放題となる「ワンデーパス」など、目的に応じたお得な切符を多数ご用意しています。
              </p>
              <div className="bg-amber-50 p-3 rounded-lg border border-amber-200/50 text-[11px] font-semibold text-amber-700 leading-relaxed">
                ※新幹線や特急を早期にお得に予約したい場合は、チケット検索カード内の「きっぷを予約する」タブを選択して検索していただくと、e5489専用のお得な会員価格を自動で適用・ご提案いたします。
              </div>
              <button
                type="button"
                onClick={() => setShowValueTicketsHint(false)}
                className="w-full h-10 bg-slate-900 hover:bg-slate-950 text-white font-extrabold text-xs rounded-xl transition-all"
              >
                了解しました
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
