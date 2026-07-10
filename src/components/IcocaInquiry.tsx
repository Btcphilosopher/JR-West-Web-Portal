import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Search, X, CheckCircle, RefreshCw, Landmark, ArrowRight, ShoppingCart, Train, PlusCircle, Sparkles } from 'lucide-react';
import { IcocaCard } from '../types';
import { MOCK_CARDS } from '../data';

interface IcocaInquiryProps {
  onClose: () => void;
}

export default function IcocaInquiry({ onClose }: IcocaInquiryProps) {
  const [query, setQuery] = useState('');
  const [card, setCard] = useState<IcocaCard | null>(null);
  const [searchError, setSearchError] = useState(false);
  const [sessionCards, setSessionCards] = useState<Record<string, IcocaCard>>(MOCK_CARDS);
  const [chargeAmount, setChargeAmount] = useState('3000');
  const [isCharging, setIsCharging] = useState(false);
  const [isRiding, setIsRiding] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuery = query.trim().toUpperCase();
    if (sessionCards[cleanQuery]) {
      setCard(sessionCards[cleanQuery]);
      setSearchError(false);
    } else {
      setSearchError(true);
      setCard(null);
    }
  };

  const loadDemoCard = (cardNumber: string) => {
    setQuery(cardNumber);
    setCard(sessionCards[cardNumber]);
    setSearchError(false);
  };

  const handleCharge = () => {
    if (!card) return;
    setIsCharging(true);
    
    setTimeout(() => {
      const amount = parseInt(chargeAmount);
      const newBalance = card.balance + amount;
      // Gain 10% points for charging as a loyalty program demo!
      const earnedPoints = Math.floor(amount * 0.05); 
      const newPoints = card.points + earnedPoints;
      
      const newHistoryItem = {
        date: new Date().toISOString().split('T')[0].replace(/-/g, '/'),
        type: 'charge' as const,
        description: 'クレジットオンラインチャージ',
        amount: amount,
        balance: newBalance,
      };

      const updatedCard = {
        ...card,
        balance: newBalance,
        points: newPoints,
        history: [newHistoryItem, ...card.history]
      };

      setSessionCards(prev => ({
        ...prev,
        [card.cardNumber]: updatedCard
      }));
      setCard(updatedCard);
      setIsCharging(false);
      alert(`チャージ完了: ICOCAカードに ¥${amount.toLocaleString()} チャージしました！\nWESTERポイントが ${earnedPoints}pt 貯まりました。`);
    }, 800);
  };

  const handleRide = (trip: { from: string, to: string, fare: number }) => {
    if (!card) return;
    if (card.balance < trip.fare) {
      alert('残高不足です。チャージを行ってください。');
      return;
    }
    
    setIsRiding(true);
    setTimeout(() => {
      const newBalance = card.balance - trip.fare;
      
      const newHistoryItem = {
        date: new Date().toISOString().split('T')[0].replace(/-/g, '/'),
        type: 'ride' as const,
        description: `JR西日本 ${trip.from} → ${trip.to}`,
        amount: -trip.fare,
        balance: newBalance,
      };

      const updatedCard = {
        ...card,
        balance: newBalance,
        history: [newHistoryItem, ...card.history]
      };

      setSessionCards(prev => ({
        ...prev,
        [card.cardNumber]: updatedCard
      }));
      setCard(updatedCard);
      setIsRiding(false);
    }, 600);
  };

  const createNewCard = () => {
    const randomSuffix = Math.floor(10000000 + Math.random() * 90000000);
    const newCardNumber = `JW${randomSuffix}`;
    const newCard: IcocaCard = {
      cardNumber: newCardNumber,
      balance: 2000, // Preloaded with ¥2000
      points: 100,
      history: [
        { date: '2026/07/10', type: 'charge', description: '新規発行（預り金含む）', amount: 1500, balance: 2000 },
      ]
    };
    
    setSessionCards(prev => ({
      ...prev,
      [newCardNumber]: newCard
    }));
    setQuery(newCardNumber);
    setCard(newCard);
    setSearchError(false);
    alert(`新しいICOCAを発行しました！\nカード番号: ${newCardNumber}\n初期残高: ¥2,000 （デポジット¥500は別途お預かりしています）`);
  };

  const getHistoryIcon = (type: string) => {
    switch (type) {
      case 'ride': return <Train className="w-3.5 h-3.5 text-blue-600" />;
      case 'charge': return <PlusCircle className="w-3.5 h-3.5 text-emerald-600" />;
      case 'shopping': return <ShoppingCart className="w-3.5 h-3.5 text-amber-600" />;
      default: return <CreditCard className="w-3.5 h-3.5 text-slate-600" />;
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
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-5 h-5 text-[#00a3e0]" />
            <h3 id="icoca-portal-title" className="text-base font-black text-slate-800">ICOCAポータル・残高照会</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Card lookup form */}
          {!card && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                お手持ちのICOCAカード裏面に記載されている「JW」から始まる10桁の英数字（例：JW12345678）を入力して、カード情報の照会と模擬チャージを行えます。
              </p>

              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="カード番号を入力（例：JW12345678）"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full h-10 px-3 pl-10 border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#00a3e0] uppercase"
                  />
                  <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  type="submit"
                  className="h-10 px-5 bg-[#00a3e0] hover:bg-cyan-600 text-white font-extrabold text-xs rounded-lg transition-all flex items-center gap-1"
                >
                  <Search className="w-3.5 h-3.5" />
                  照会する
                </button>
              </form>

              {searchError && (
                <div className="bg-red-50 text-[11px] text-red-700 p-3 rounded-lg border border-red-100 font-bold flex gap-2">
                  <span className="shrink-0 font-extrabold bg-red-600 text-white w-4 h-4 rounded-full flex items-center justify-center">!</span>
                  <span>入力されたカードが見つかりません。デモ用カードのリンクをタップするか、新規発行を行ってください。</span>
                </div>
              )}

              {/* Demo quick load cards */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 space-y-3">
                <div className="text-[11px] font-black text-slate-500">デモ用のサンプルカード</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => loadDemoCard('JW12345678')}
                    className="p-2.5 bg-white border border-slate-200 rounded-lg hover:border-[#00a3e0] hover:bg-cyan-50/20 text-left text-xs transition-all"
                  >
                    <div className="font-extrabold text-[#0052ad] flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-[#00a3e0] rounded-full" />
                      JW12345678
                    </div>
                    <div className="text-[10px] text-slate-400 font-bold mt-1">残高: ¥4,320 | WESTER: 850pt</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => loadDemoCard('JW87654321')}
                    className="p-2.5 bg-white border border-slate-200 rounded-lg hover:border-[#00a3e0] hover:bg-cyan-50/20 text-left text-xs transition-all"
                  >
                    <div className="font-extrabold text-[#0052ad] flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-[#00a3e0] rounded-full" />
                      JW87654321
                    </div>
                    <div className="text-[10px] text-slate-400 font-bold mt-1">残高: ¥850 | WESTER: 120pt</div>
                  </button>
                </div>

                <div className="border-t border-slate-200/60 pt-3 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-semibold">手元にカードがない場合は？</span>
                  <button
                    type="button"
                    onClick={createNewCard}
                    className="text-xs text-[#00a3e0] hover:underline font-black flex items-center gap-0.5"
                  >
                    オンラインで新規ICOCAを発行する
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Active Card Visualizer */}
          <AnimatePresence>
            {card && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                {/* Physical Card Layout representation */}
                <div className="bg-gradient-to-br from-[#00a3e0] via-[#0052ad] to-[#141b4d] rounded-2xl p-5 text-white shadow-xl relative overflow-hidden aspect-[1.586/1] max-w-sm mx-auto flex flex-col justify-between border border-white/20">
                  {/* Card Background Overlay artwork */}
                  <div className="absolute right-0 bottom-0 top-0 w-2/3 bg-radial-gradient from-transparent to-black/20 opacity-40 pointer-events-none" />
                  {/* Decorative curved lines resembling the ICOCA look */}
                  <div className="absolute -left-20 -bottom-20 w-60 h-60 rounded-full border-4 border-cyan-300/20 pointer-events-none" />
                  <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full border border-white/10 pointer-events-none" />

                  {/* Top row */}
                  <div className="flex justify-between items-start z-10">
                    <span className="text-xl font-black tracking-widest bg-clip-text text-white font-mono flex items-center gap-1">
                      ICOCA
                      <span className="text-[8px] tracking-normal font-sans bg-white/20 px-1 py-0.5 rounded ml-1">交通系IC</span>
                    </span>
                    <div className="w-7 h-5 bg-gradient-to-r from-amber-400 to-yellow-200 rounded-sm flex items-center justify-center p-0.5 border border-white/20">
                      <div className="grid grid-cols-3 gap-0.5 w-full h-full opacity-65">
                        <div className="bg-slate-800" /><div className="bg-slate-800" /><div className="bg-slate-800" />
                        <div className="bg-slate-800" /><div className="bg-slate-800" /><div className="bg-slate-800" />
                      </div>
                    </div>
                  </div>

                  {/* Platypus Mascot text replacement or logo */}
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-center text-white/15 select-none font-black text-6xl">
                    ICO
                  </div>

                  {/* Center row */}
                  <div className="z-10 mt-2">
                    <div className="text-[10px] text-white/70 font-semibold uppercase tracking-wider">ICOCA CARD BALANCE</div>
                    <div className="text-3xl font-mono font-black tracking-tight flex items-baseline">
                      <span className="text-lg mr-0.5">¥</span>
                      {card.balance.toLocaleString()}
                    </div>
                  </div>

                  {/* Bottom row */}
                  <div className="flex justify-between items-end z-10 font-mono text-xs">
                    <div>
                      <div className="text-[8px] text-white/50 font-bold uppercase tracking-wider">Card Number</div>
                      <div className="font-bold tracking-wider">{card.cardNumber}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[8px] text-white/50 font-bold uppercase tracking-wider">WESTER points</div>
                      <div className="font-bold text-cyan-200 flex items-center gap-1 justify-end font-sans">
                        <Sparkles className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                        {card.points} pt
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated action tools */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-150">
                  {/* Charge segment */}
                  <div className="space-y-2">
                    <div className="text-xs font-black text-slate-800">クレジットチャージ (Sim)</div>
                    <div className="flex gap-2">
                      <select
                        value={chargeAmount}
                        onChange={(e) => setChargeAmount(e.target.value)}
                        className="flex-1 h-9 border border-slate-300 bg-white rounded px-2 font-semibold text-xs"
                      >
                        <option value="1000">¥1,000</option>
                        <option value="3000">¥3,000</option>
                        <option value="5000">¥5,000</option>
                        <option value="10000">¥10,000</option>
                      </select>
                      <button
                        type="button"
                        onClick={handleCharge}
                        disabled={isCharging}
                        className="h-9 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-black text-xs rounded transition-all flex items-center gap-1 shrink-0"
                      >
                        {isCharging ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          'チャージ'
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400 font-semibold leading-none">※5%分のWESTERポイントが即時付与されます！</p>
                  </div>

                  {/* Ride train simulation */}
                  <div className="space-y-2 border-t md:border-t-0 md:border-l border-slate-200 pt-2.5 md:pt-0 md:pl-3.5">
                    <div className="text-xs font-black text-slate-800">在来線に乗る (Sim)</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleRide({ from: '大阪', to: '新大阪', fare: 170 })}
                        disabled={isRiding || card.balance < 170}
                        className="h-9 bg-white border border-slate-200 hover:border-[#0052ad] text-slate-700 hover:text-[#0052ad] font-bold text-[10px] rounded flex items-center justify-center gap-0.5 active:scale-95 transition-all disabled:opacity-50"
                      >
                        大阪→新大阪 (¥170)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRide({ from: '京都', to: '大阪', fare: 580 })}
                        disabled={isRiding || card.balance < 580}
                        className="h-9 bg-white border border-slate-200 hover:border-[#0052ad] text-slate-700 hover:text-[#0052ad] font-bold text-[10px] rounded flex items-center justify-center gap-0.5 active:scale-95 transition-all disabled:opacity-50"
                      >
                        京都→大阪 (¥580)
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400 font-semibold leading-none">※乗降に連動して残高から引き落とされます。</p>
                  </div>
                </div>

                {/* Transaction history log */}
                <div className="space-y-2">
                  <div className="text-xs font-black text-slate-800 flex justify-between items-center">
                    <span>ご利用履歴</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCard(null);
                        setQuery('');
                      }}
                      className="text-[10px] text-[#0052ad] hover:underline"
                    >
                      別のカードを照会する
                    </button>
                  </div>
                  <div className="border border-slate-150 rounded-xl overflow-hidden max-h-52 overflow-y-auto bg-white text-xs">
                    <div className="grid grid-cols-4 bg-slate-100 p-2 font-bold text-slate-500 text-center text-[10px]">
                      <span>日時</span>
                      <span>種別</span>
                      <span className="text-left pl-3">内容</span>
                      <span>金額 / 残高</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {card.history.map((log, idx) => (
                        <div key={idx} className="grid grid-cols-4 p-2.5 items-center text-center font-medium text-slate-600">
                          <span className="font-mono text-slate-400 text-[10px]">{log.date}</span>
                          <span className="flex items-center justify-center">
                            <span className="p-1 hover:bg-slate-50 rounded" title={log.type}>
                              {getHistoryIcon(log.type)}
                            </span>
                          </span>
                          <span className="text-left font-semibold text-slate-800 pl-3 truncate text-[11px]">{log.description}</span>
                          <span className="flex flex-col items-end pr-3">
                            <span className={`font-bold ${log.amount > 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                              {log.amount > 0 ? '+' : ''}
                              {log.amount}
                            </span>
                            <span className="text-[9px] text-slate-400">残 ¥{log.balance.toLocaleString()}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
