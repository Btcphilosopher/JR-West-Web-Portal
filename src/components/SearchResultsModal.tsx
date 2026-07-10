import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Train, Clock, ArrowRight, CreditCard, CheckCircle2, Ticket, ShieldAlert, HeartHandshake, Armchair, QrCode, RefreshCw } from 'lucide-react';
import { RouteOption } from '../types';

interface SearchResultsModalProps {
  from: string;
  to: string;
  date: string;
  time: string;
  adults: number;
  children: number;
  onClose: () => void;
}

export default function SearchResultsModal({ from, to, date, time, adults, children, onClose }: SearchResultsModalProps) {
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);
  const [bookingStep, setBookingStep] = useState<'routes' | 'seats' | 'checkout' | 'ticket'>('routes');
  const [selectedSeatType, setSelectedSeatType] = useState<'window' | 'aisle' | 'no_pref'>('no_pref');
  const [selectedCar, setSelectedCar] = useState('3'); // Ordinary Reserved seat
  const [paymentMethod, setPaymentMethod] = useState('jwest');
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookedTicketId, setBookedTicketId] = useState('');

  // Generate realistic routes between specified stations
  const generateMockRoutes = (dep: string, arr: string): RouteOption[] => {
    const isShinkansenLine = 
      (dep === '新大阪' || dep === '新神戸' || dep === '広島' || dep === '岡山' || dep === '博多' || dep === '東京' || dep === '京都' || dep === '姫路') &&
      (arr === '新大阪' || arr === '新神戸' || arr === '広島' || arr === '岡山' || arr === '博多' || arr === '東京' || arr === '京都' || arr === '姫路');

    if (isShinkansenLine) {
      return [
        {
          id: 'rt_shinkansen_nozomi',
          departureTime: '10:15',
          arrivalTime: '11:40',
          durationMinutes: 85,
          transfers: 0,
          trainName: 'のぞみ 15号 (N700S系)',
          basicFare: 5720,
          expressFare: 4910,
          totalPrice: (5720 + 4910) * adults + (Math.floor(5720/2) + Math.floor(4910/2)) * children,
          segments: [
            { from: dep, to: arr, type: 'shinkansen', lineName: '山陽新幹線', duration: 85 }
          ]
        },
        {
          id: 'rt_shinkansen_sakura',
          departureTime: '10:32',
          arrivalTime: '12:02',
          durationMinutes: 90,
          transfers: 0,
          trainName: 'さくら 549号 (N700系)',
          basicFare: 5720,
          expressFare: 4610,
          totalPrice: (5720 + 4610) * adults + (Math.floor(5720/2) + Math.floor(4610/2)) * children,
          segments: [
            { from: dep, to: arr, type: 'shinkansen', lineName: '山陽新幹線', duration: 90 }
          ]
        },
        {
          id: 'rt_shinkansen_kodama',
          departureTime: '10:50',
          arrivalTime: '12:45',
          durationMinutes: 115,
          transfers: 0,
          trainName: 'こだま 845号 (500系)',
          basicFare: 5720,
          expressFare: 3500,
          totalPrice: (5720 + 3500) * adults + (Math.floor(5720/2) + Math.floor(3500/2)) * children,
          segments: [
            { from: dep, to: arr, type: 'shinkansen', lineName: '山陽新幹線', duration: 115 }
          ]
        }
      ];
    } else {
      // Local/Rapid service routes
      return [
        {
          id: 'rt_local_rapid',
          departureTime: '10:20',
          arrivalTime: '11:15',
          durationMinutes: 55,
          transfers: 0,
          trainName: '新快速 (223系/225系)',
          basicFare: 990,
          expressFare: 0,
          totalPrice: 990 * adults + Math.floor(990/2) * children,
          segments: [
            { from: dep, to: arr, type: 'rapid', lineName: 'JR神戸線・京都線', duration: 55 }
          ]
        },
        {
          id: 'rt_local_special',
          departureTime: '10:35',
          arrivalTime: '11:42',
          durationMinutes: 67,
          transfers: 1,
          trainName: '快速 → 普通 乗り継ぎ',
          basicFare: 990,
          expressFare: 0,
          totalPrice: 990 * adults + Math.floor(990/2) * children,
          segments: [
            { from: dep, to: '高槻', type: 'rapid', lineName: 'JR京都線', duration: 30 },
            { from: '高槻', to: arr, type: 'local', lineName: 'JR京都線', duration: 37 }
          ]
        }
      ];
    }
  };

  const routes = generateMockRoutes(from, to);

  const startBooking = (route: RouteOption) => {
    setSelectedRoute(route);
    setBookingStep('seats');
  };

  const handleSeatConfirm = () => {
    setBookingStep('checkout');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    setTimeout(() => {
      const ticketId = 'JW-' + Math.floor(100000 + Math.random() * 900000) + '-E5489';
      setBookedTicketId(ticketId);
      setIsProcessing(false);
      setBookingStep('ticket');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <Train className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-black text-slate-800">
              {bookingStep === 'routes' && '列車検索結果 (時刻・運賃案内)'}
              {bookingStep === 'seats' && '座席位置・車両の選択'}
              {bookingStep === 'checkout' && '予約内容確認・お支払い'}
              {bookingStep === 'ticket' && '予約完了 (スマート乗車チケット発券)'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Route summary banner (except first step) */}
        {bookingStep !== 'routes' && selectedRoute && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4 text-xs">
            <div className="flex justify-between items-center text-slate-500 font-bold mb-1">
              <span>乗車区間・日時</span>
              <span className="text-blue-600 font-extrabold">{selectedRoute.trainName}</span>
            </div>
            <div className="flex items-center gap-2.5 text-base font-black text-slate-800">
              <span>{from}</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <span>{to}</span>
            </div>
            <div className="flex justify-between items-center text-slate-500 font-bold mt-1.5 pt-1.5 border-t border-slate-200/50">
              <span>日時: {date} (予定時刻付近)</span>
              <span>人数: おとな{adults}人、こども{children}人</span>
            </div>
          </div>
        )}

        {/* Step 1: Routes list */}
        {bookingStep === 'routes' && (
          <div className="space-y-4">
            {/* Search query echo */}
            <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-xs font-semibold text-slate-700 flex justify-between items-center">
              <div>
                <span className="font-bold text-slate-400 mr-2 uppercase">区間:</span>
                <span className="font-black text-slate-800 text-sm">{from} → {to}</span>
                <span className="mx-3 text-slate-300">|</span>
                <span className="font-bold text-slate-400 mr-2 uppercase">日時:</span>
                <span className="text-slate-800">{date}</span>
                <span className="mx-3 text-slate-300">|</span>
                <span className="text-slate-800">おとな{adults}人{children > 0 && `、こども${children}人`}</span>
              </div>
              <span className="text-[10px] bg-blue-600 text-white font-extrabold px-1.5 py-0.5 rounded">e5489提携</span>
            </div>

            <div className="space-y-3">
              {routes.map((route) => (
                <div key={route.id} className="border border-slate-200 rounded-xl overflow-hidden hover:border-blue-600 transition-all bg-white hover:shadow-md p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  {/* Times */}
                  <div className="col-span-1 flex md:flex-col items-center md:items-start justify-between border-b md:border-b-0 md:border-r border-slate-100 pb-2 md:pb-0 md:pr-4">
                    <div>
                      <div className="text-xl font-mono font-black text-slate-800">{route.departureTime}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">{from}発</div>
                    </div>
                    <div className="my-1.5 text-slate-300 hidden md:block">
                      <ArrowRight className="w-4 h-4 rotate-90" />
                    </div>
                    <div>
                      <div className="text-xl font-mono font-black text-slate-800">{route.arrivalTime}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">{to}着</div>
                    </div>
                  </div>

                  {/* Route details */}
                  <div className="col-span-2 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-slate-800 text-sm">{route.trainName}</span>
                      <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.5 rounded">
                        {route.durationMinutes}分
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 font-semibold space-y-1">
                      {route.segments.map((seg, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-1.5">
                          <Train className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span>{seg.lineName}（{seg.from}～{seg.to}、約{seg.duration}分）</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-[10px] text-slate-400 font-medium">乗り換え: {route.transfers}回</div>
                  </div>

                  {/* Price & Book */}
                  <div className="col-span-1 text-right flex md:flex-col items-center md:items-end justify-between md:justify-center gap-3">
                    <div className="text-left md:text-right">
                      <div className="text-[10px] text-slate-400 font-bold uppercase">合計金額</div>
                      <div className="text-lg font-mono font-black text-slate-800">
                        ¥{route.totalPrice.toLocaleString()}
                      </div>
                      <div className="text-[9px] text-slate-400 font-semibold mt-0.5">
                        運賃 ¥{route.basicFare.toLocaleString()} {route.expressFare > 0 && `+ 特急 ¥${route.expressFare.toLocaleString()}`}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => startBooking(route)}
                      className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all shadow-sm flex items-center justify-center gap-1"
                    >
                      予約する
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Seat preference */}
        {bookingStep === 'seats' && selectedRoute && (
          <div className="space-y-5">
            <div className="text-xs text-slate-500 font-medium leading-relaxed">
              ご希望の座席位置、号車をご選択ください。ご指定に合わせた最良の座席を割り振ります。
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Seat selection */}
              <div className="space-y-3">
                <div className="text-xs font-black text-slate-800 flex items-center gap-1">
                  <Armchair className="w-4 h-4 text-slate-400" />
                  座席位置のご希望
                </div>
                <div className="space-y-2">
                  {[
                    { id: 'no_pref', label: '座席位置を希望しない', desc: '通路側・窓側問わず空席を優先確保' },
                    { id: 'window', label: '窓側（A席 / E席）', desc: '車窓からの景色を楽しみたい方向け' },
                    { id: 'aisle', label: '通路側（B席 / C席 / D席）', desc: '離着席がスムーズで自由度の高い席' },
                  ].map((seat) => (
                    <button
                      key={seat.id}
                      type="button"
                      onClick={() => setSelectedSeatType(seat.id as any)}
                      className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all flex items-start gap-3 ${
                        selectedSeatType === seat.id
                          ? 'bg-blue-50/50 border-blue-600 text-blue-600'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                        selectedSeatType === seat.id
                          ? 'border-blue-600 text-blue-600'
                          : 'border-slate-300'
                      }`}>
                        {selectedSeatType === seat.id && <span className="w-2 h-2 bg-blue-600 rounded-full" />}
                      </span>
                      <div>
                        <div>{seat.label}</div>
                        <div className="text-[10px] text-slate-400 font-medium mt-0.5">{seat.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Carriage / car preference */}
              <div className="space-y-3">
                <div className="text-xs font-black text-slate-800 flex items-center gap-1">
                  <Train className="w-4 h-4 text-slate-400" />
                  号車・設備タイプ
                </div>
                <div className="space-y-2">
                  {[
                    { id: '3', label: '普通車指定席（3号車～7号車）', desc: '一般的なリクライニング指定席。禁煙' },
                    { id: '10', label: 'グリーン車（10号車・11号車）', desc: 'ゆとりある上質な2列掛け高級座席（別途割増）', disabled: true },
                    { id: '8', label: 'オフィス車両 (S-Work) （8号車）', desc: 'Shinkansen車内で仕事を快適に行える席。禁煙' },
                  ].map((car) => (
                    <button
                      key={car.id}
                      type="button"
                      disabled={car.disabled}
                      onClick={() => setSelectedCar(car.id)}
                      className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all flex items-start gap-3 ${
                        car.disabled ? 'opacity-40 cursor-not-allowed' : ''
                      } ${
                        selectedCar === car.id
                          ? 'bg-blue-50/50 border-blue-600 text-blue-600'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                        selectedCar === car.id
                          ? 'border-blue-600 text-blue-600'
                          : 'border-slate-300'
                      }`}>
                        {selectedCar === car.id && <span className="w-2 h-2 bg-blue-600 rounded-full" />}
                      </span>
                      <div>
                        <div>{car.label}</div>
                        <div className="text-[10px] text-slate-400 font-medium mt-0.5">{car.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setBookingStep('routes')}
                className="h-10 px-5 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 font-bold rounded-lg text-xs transition-all"
              >
                戻る
              </button>
              <button
                type="button"
                onClick={handleSeatConfirm}
                className="h-10 px-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs transition-all"
              >
                次へ（お支払い方法の指定）
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Checkout and Credit Card payment */}
        {bookingStep === 'checkout' && selectedRoute && (
          <form onSubmit={handleCheckoutSubmit} className="space-y-5 text-xs">
            <div className="space-y-3">
              <div className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-slate-400" />
                お支払い方法のご指定
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'jwest', label: '登録済みの J-WESTカード', desc: 'ポイント3倍！最もお得な決済' },
                  { id: 'visa', label: '一般クレジットカード (VISA/Master)', desc: 'お持ちの登録済みカード決済' },
                  { id: 'convenience', label: 'コンビニ決済 / 駅窓口支払い', desc: '乗車日3日前までに現金等でお支払い' },
                ].map((pay) => (
                  <button
                    key={pay.id}
                    type="button"
                    onClick={() => setPaymentMethod(pay.id)}
                    className={`text-left p-3 rounded-xl border font-bold transition-all flex items-start gap-3 ${
                      paymentMethod === pay.id
                        ? 'bg-blue-50/50 border-blue-600 text-blue-600'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      paymentMethod === pay.id
                        ? 'border-blue-600 text-blue-600'
                        : 'border-slate-300'
                    }`}>
                      {paymentMethod === pay.id && <span className="w-2 h-2 bg-blue-600 rounded-full" />}
                    </span>
                    <div>
                      <div>{pay.label}</div>
                      <div className="text-[10px] text-slate-400 font-medium mt-0.5">{pay.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Price breakdown confirmation */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-150 space-y-2">
              <div className="font-extrabold text-slate-900 text-sm">金額内訳</div>
              <div className="space-y-1 font-semibold text-slate-500">
                <div className="flex justify-between">
                  <span>乗車券 (運賃) [おとな {adults}人]</span>
                  <span>¥{(selectedRoute.basicFare * adults).toLocaleString()}</span>
                </div>
                {children > 0 && (
                  <div className="flex justify-between">
                    <span>乗車券 (運賃) [こども {children}人]</span>
                    <span>¥{(Math.floor(selectedRoute.basicFare/2) * children).toLocaleString()}</span>
                  </div>
                )}
                {selectedRoute.expressFare > 0 && (
                  <div className="flex justify-between">
                    <span>特急券 (指定席・{selectedCar}号車・{selectedSeatType === 'window' ? '窓側' : selectedSeatType === 'aisle' ? '通路側' : '希望なし'}) [おとな {adults}人]</span>
                    <span>¥{(selectedRoute.expressFare * adults).toLocaleString()}</span>
                  </div>
                )}
                {selectedRoute.expressFare > 0 && children > 0 && (
                  <div className="flex justify-between">
                    <span>特急券 (指定席) [こども {children}人]</span>
                    <span>¥{(Math.floor(selectedRoute.expressFare/2) * children).toLocaleString()}</span>
                  </div>
                )}
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between items-baseline font-black">
                <span className="text-slate-800 text-sm">ご請求総額 (税込)</span>
                <span className="text-xl text-slate-900 font-mono">
                  ¥{selectedRoute.totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 font-medium leading-relaxed bg-amber-50 p-3 rounded-lg border border-amber-200/50 flex gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>「決済を確定する」ボタンを押すと、クレジットカード会社に請求が承認されます。e5489での変更は発車時刻まで、お受け取り前なら何度でも可能です。</span>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setBookingStep('seats')}
                className="h-11 px-5 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 font-bold rounded-lg text-xs transition-all"
                disabled={isProcessing}
              >
                戻る
              </button>
              <button
                type="submit"
                className="h-11 px-6 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-lg text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm shadow-blue-100"
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    発券手続き中...
                  </>
                ) : (
                  <>
                    <HeartHandshake className="w-4 h-4" />
                    予約・決済を確定する
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Booked Ticket view */}
        {bookingStep === 'ticket' && selectedRoute && (
          <div className="space-y-5 text-center text-xs animate-fade-in">
            <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6 max-w-sm mx-auto space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <div>
                <h4 className="font-black text-slate-900 text-base">特急券・乗車券の予約が完了しました</h4>
                <p className="text-slate-500 font-semibold leading-relaxed mt-1 text-[11px]">
                  ご乗車当日、以下のデジタル乗車証のQRコードを改札にタッチするか、黄色の「みどりの券売機」できっぷを発行してご乗車ください。
                </p>
              </div>
            </div>

            {/* Digital Ticket Representation */}
            <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 max-w-xs mx-auto shadow-xl relative overflow-hidden flex flex-col justify-between font-mono gap-4 text-left">
              {/* Ticket Top */}
              <div className="flex justify-between items-start border-b border-white/10 pb-3">
                <span className="font-sans font-black text-xs text-blue-400 flex items-center gap-1">
                  <Ticket className="w-3.5 h-3.5" />
                  e5489 スマート乗車券
                </span>
                <span className="text-[9px] text-white/50 font-sans">WEST-JAPAN</span>
              </div>

              {/* Ticket details */}
              <div className="space-y-2.5">
                <div className="text-[10px] text-white/40 font-bold uppercase tracking-wider font-sans">乗車列車・区間</div>
                <div className="flex justify-between items-center">
                  <span className="text-base font-black tracking-tight">{from}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-400 mx-2" />
                  <span className="text-base font-black tracking-tight">{to}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-white/5 font-sans font-semibold">
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase font-bold">列車種別</span>
                    <span className="text-white">{selectedRoute.trainName.split('(')[0]}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase font-bold">座席・号車</span>
                    <span className="text-white">{selectedCar}号車 / {selectedSeatType === 'window' ? '窓側席' : selectedSeatType === 'aisle' ? '通路側席' : '普通席'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] font-sans font-semibold">
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase font-bold">ご乗車日時</span>
                    <span className="text-white font-mono text-xs">{selectedRoute.departureTime}発</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase font-bold">お支払額</span>
                    <span className="text-white font-mono text-xs">¥{selectedRoute.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* QR Code section */}
              <div className="bg-white p-3 rounded-xl border border-white/10 flex items-center justify-between gap-4">
                <QrCode className="w-16 h-16 text-slate-900 shrink-0" />
                <div className="font-sans font-semibold text-slate-500 text-[10px] leading-relaxed">
                  <div className="font-black text-slate-800 text-xs">改札直通タッチ</div>
                  <span>このQRコードをチケット対応改札にかざして、チケットレス乗車が可能です。</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="border-t border-white/10 pt-2.5 text-[9px] text-white/40 flex justify-between tracking-wider font-sans font-bold">
                <span>予約番号: {bookedTicketId.split('-')[1]}</span>
                <span>領収書対応</span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl transition-all"
              >
                発券を完了して戻る
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
