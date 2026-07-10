import React, { useState } from 'react';
import { ChevronRight, ArrowRight, Sparkles, Smartphone, Award, Compass, CreditCard, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TicketItem {
  id: string;
  category: string;
  categoryColor: string;
  categoryBg: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  illustration: React.ReactNode;
  rules: string[];
  discountText: string;
}

export default function RecommendedTickets() {
  const [activeTicket, setActiveTicket] = useState<string | null>(null);
  const [slideOffset, setSlideOffset] = useState(0);

  const tickets: TicketItem[] = [
    {
      id: 'ex_service',
      category: 'EX予約',
      categoryColor: 'text-blue-700 border-blue-200',
      categoryBg: 'bg-blue-50',
      title: 'EXサービス（新幹線）',
      subtitle: '東海道・山陽新幹線のネット予約＆チケットレス乗車',
      description: 'スマートフォンやPCからいつでも新幹線を予約でき、交通系ICカードや専用アプリでタッチするだけで乗車できる便利なチケットレスサービス。直前の時間変更も手数料無料です。',
      gradient: 'from-[#eaf5ff] to-[#d4ebff] border-blue-100',
      discountText: '会員割引で通常の窓口価格よりおトク！さらに早割（EX早特など）で最大30%オフ！',
      rules: [
        '対象列車: 東海道新幹線（東京～新大阪）、山陽新幹線（新大阪～博多）',
        '支払方法: クレジットカード（スマートEXは手持ちのカードが利用可能）',
        '乗車方法: 交通系ICカード（ICOCA、Suica等）を登録してタッチ乗車'
      ],
      illustration: (
        <div className="relative w-16 h-28 bg-slate-900 rounded-xl border-2 border-slate-700 shadow-lg p-1.5 flex flex-col justify-between overflow-hidden">
          <div className="w-6 h-1 bg-slate-700 rounded-full mx-auto" />
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex-1 my-1.5 flex flex-col items-center justify-center text-white">
            <Smartphone className="w-6 h-6 animate-pulse" />
            <span className="text-[7px] font-black tracking-widest mt-1">EX PRESS</span>
          </div>
          <div className="w-3 h-3 bg-white/20 rounded-full mx-auto" />
        </div>
      ),
    },
    {
      id: 'member_only',
      category: 'おトクなきっぷ',
      categoryColor: 'text-emerald-700 border-emerald-200',
      categoryBg: 'bg-emerald-50',
      title: '会員限定きっぷ（e5489）',
      subtitle: 'Web限定の割引きっぷでおトクに旅に出かけよう！',
      description: 'JR西日本のネット予約「e5489」の会員だけが購入できる特別な割引きっぷ。新幹線や特急列車の普通車指定席が、早期予約（eきっぷ、WEB早特など）で劇的に安くなります。',
      gradient: 'from-[#f0faf2] to-[#daeedf] border-emerald-100',
      discountText: '「WEB早特14」なら、通常より数千円も安い価格で山陽・北陸新幹線を利用可能！',
      rules: [
        '対象列車: 山陽新幹線、北陸新幹線、JR西日本エリアの各種特急列車',
        '会員要件: WESTER会員（無料登録可能、J-WESTカード会員ならさらにおトク）',
        'お受取り: JR西日本の「みどりの券売機」または窓口できっぷをお受け取り'
      ],
      illustration: (
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Shinkansen nose graphic using stylized divs */}
          <div className="w-20 h-10 bg-white rounded-r-full shadow border-b-4 border-emerald-500 relative flex items-center pl-3 overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-emerald-400 opacity-20" />
            <div className="w-2 h-1 bg-slate-800 rounded-full" />
            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full ml-1" />
            <div className="absolute bottom-1 left-2 right-2 h-1 bg-emerald-500" />
          </div>
          <div className="absolute top-2 right-4 bg-yellow-400 text-[8px] px-1 rounded font-extrabold text-slate-800 animate-bounce">
            会員限定
          </div>
        </div>
      ),
    },
    {
      id: 'sightseeing',
      category: '観光・旅行',
      categoryColor: 'text-rose-700 border-rose-200',
      categoryBg: 'bg-rose-50',
      title: '観光列車の旅',
      subtitle: '各地の観光列車で特別な時間を楽しもう',
      description: '日本海の美しい夕日を望む「べるもんた」や、歴史情緒ある街を巡る「〇〇のはなし」、優雅な車内でスイーツを堪能する特別列車など、乗ること自体が旅の目的になる観光列車をご紹介。',
      gradient: 'from-[#fff5f5] to-[#ffe5e5] border-rose-100',
      discountText: '乗車券＋指定席特急券で乗車可能。オリジナルグッズや限定お弁当の事前予約も！',
      rules: [
        '対象列車: ベル・モンターニュ・エ・メール、はなあかり、うみやまむすび等',
        '予約時期: ご乗車日の1ヶ月前午前10時から予約可能',
        '車内サービス: 地域の特産品を使用したお食事やお酒、沿線住民によるおもてなし'
      ],
      illustration: (
        <div className="relative w-24 h-24 flex items-center justify-center bg-rose-50 rounded-xl overflow-hidden border border-rose-100 shadow-inner">
          <div className="w-16 h-12 bg-[#8c1d2c] rounded-md relative border-b-8 border-slate-800 shadow p-1 flex flex-col justify-between">
            <div className="flex gap-1">
              <div className="w-3 h-2 bg-yellow-100 rounded" />
              <div className="w-3 h-2 bg-yellow-100 rounded" />
              <div className="w-3 h-2 bg-yellow-100 rounded" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[7px] text-white font-bold tracking-tight">HANA</span>
              <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
            </div>
          </div>
          <Compass className="w-5 h-5 text-rose-500 absolute bottom-1 right-2 opacity-60 animate-spin-slow" />
        </div>
      ),
    },
  ];

  return (
    <div id="recommended-tickets-section" className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 id="recommended-tickets-heading" className="text-base font-black text-slate-800 tracking-tight flex items-center gap-1.5">
          <span className="w-1.5 h-3.5 bg-blue-600 rounded-full inline-block" />
          おすすめのきっぷ
        </h2>
        <button
          id="btn-all-tickets-link"
          type="button"
          onClick={() => alert('おトクなきっぷ一覧ページに遷移します。（シミュレーション）')}
          className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-0.5"
        >
          一覧へ
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid of Cards */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tickets.map((ticket) => (
            <button
              key={ticket.id}
              type="button"
              onClick={() => setActiveTicket(ticket.id)}
              className={`text-left rounded-xl border p-5 flex flex-col justify-between h-56 transition-all duration-300 relative overflow-hidden bg-gradient-to-b ${
                ticket.gradient
              } hover:shadow-md hover:scale-[1.02] active:scale-[0.99] group`}
            >
              {/* Top part */}
              <div className="space-y-2 w-full">
                <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-black border ${ticket.categoryColor} ${ticket.categoryBg}`}>
                  {ticket.category}
                </span>
                <h3 className="font-extrabold text-slate-900 text-sm tracking-tight leading-tight group-hover:text-blue-600 transition-colors">
                  {ticket.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium leading-normal pr-4 line-clamp-3">
                  {ticket.subtitle}
                </p>
              </div>

              {/* Bottom part */}
              <div className="flex items-end justify-between w-full pt-2">
                <span className="text-[11px] font-extrabold text-blue-600 flex items-center gap-1 group-hover:underline">
                  詳細を見る
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="shrink-0">
                  {ticket.illustration}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Ticket Details Modal Popup */}
      <AnimatePresence>
        {activeTicket && (() => {
          const ticket = tickets.find(t => t.id === activeTicket)!;
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setActiveTicket(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative text-slate-800"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setActiveTicket(null)}
                  className="absolute right-4 top-4 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 inline mr-1" />閉じる
                </button>

                {/* Content */}
                <div className="space-y-5">
                  <div className="space-y-2">
                    <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-black border ${ticket.categoryColor} ${ticket.categoryBg}`}>
                      {ticket.category}
                    </span>
                    <h3 className="text-lg font-black text-slate-900 leading-tight">
                      {ticket.title}
                    </h3>
                    <p className="text-xs font-bold text-slate-400">{ticket.subtitle}</p>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs leading-relaxed font-semibold text-slate-600">
                    {ticket.description}
                  </div>

                  {/* Discount Promo */}
                  <div className="bg-amber-50 rounded-xl p-4 border border-amber-200/60 text-xs flex gap-2.5">
                    <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-extrabold text-amber-800">おトク・割引ポイント</div>
                      <p className="text-amber-700 leading-relaxed mt-0.5">{ticket.discountText}</p>
                    </div>
                  </div>

                  {/* Usage rules */}
                  <div className="space-y-2">
                    <div className="text-xs font-black text-slate-900">ご利用のルール・手順</div>
                    <ul className="space-y-2 text-xs font-medium text-slate-600">
                      {ticket.rules.map((rule, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start">
                          <span className="w-4 h-4 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        alert(`「${ticket.title}」の公式詳細ページに移動します（シミュレーション）`);
                        setActiveTicket(null);
                      }}
                      className="h-11 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-600 text-slate-700 font-extrabold rounded-lg text-xs transition-all"
                    >
                      公式案内を見る
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        alert(`「${ticket.title}」の購入シミュレーションを開始します！e5489連携完了。`);
                        setActiveTicket(null);
                      }}
                      className="h-11 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-lg text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm shadow-blue-100"
                    >
                      <CreditCard className="w-4 h-4" />
                      きっぷを購入する
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
