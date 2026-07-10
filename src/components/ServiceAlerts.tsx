import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, ChevronRight, ChevronDown, Clock, MapPin, Info, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceAlert } from '../types';

interface ServiceAlertsProps {
  alerts: ServiceAlert[];
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function ServiceAlerts({ alerts, onRefresh, isRefreshing }: ServiceAlertsProps) {
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedAlert === id) {
      setExpandedAlert(null);
    } else {
      setExpandedAlert(id);
    }
  };

  const getStatusIcon = (status: 'normal' | 'delay' | 'suspended') => {
    switch (status) {
      case 'suspended':
        return (
          <div className="w-5 h-5 bg-amber-500 rounded flex items-center justify-center text-white shrink-0">
            <AlertTriangle className="w-3.5 h-3.5 fill-white stroke-amber-500" />
          </div>
        );
      case 'delay':
        return (
          <div className="w-5 h-5 bg-red-600 rounded flex items-center justify-center text-white shrink-0">
            <span className="text-xs font-black">!</span>
          </div>
        );
      case 'normal':
        return (
          <div className="w-5 h-5 border-2 border-emerald-500 rounded-full flex items-center justify-center shrink-0">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          </div>
        );
    }
  };

  const getStatusBg = (status: 'normal' | 'delay' | 'suspended') => {
    switch (status) {
      case 'suspended': return 'hover:bg-amber-50/40';
      case 'delay': return 'hover:bg-red-50/40';
      default: return 'hover:bg-emerald-50/20';
    }
  };

  return (
    <div id="service-alerts-card" className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 transition-all hover:shadow-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <h2 id="service-alerts-title" className="text-lg font-extrabold text-slate-800 tracking-tight">運行情報</h2>
          <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
            5月20日 10:15現在
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="p-1 hover:bg-slate-100 rounded-full transition-colors group text-slate-400 hover:text-blue-600 active:scale-95 disabled:opacity-50"
            title="運行情報を更新する"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
          </button>
        </div>
        <button
          id="btn-all-alerts-link"
          type="button"
          onClick={() => window.alert('運行状況の全路線一覧を表示します（シミュレーション）')}
          className="text-xs font-bold text-blue-600 hover:underline"
        >
          運行情報の一覧へ
        </button>
      </div>

      {/* Alert List */}
      <div className="divide-y divide-slate-100">
        {alerts.map((alertItem) => {
          const isExpanded = expandedAlert === alertItem.id;
          return (
            <div key={alertItem.id} className="transition-colors">
              {/* Row Trigger */}
              <button
                type="button"
                onClick={() => toggleExpand(alertItem.id)}
                className={`w-full text-left py-3 px-1.5 flex items-center justify-between gap-4 transition-all ${getStatusBg(alertItem.status)} ${
                  isExpanded ? 'bg-slate-50/50' : ''
                }`}
              >
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  {getStatusIcon(alertItem.status)}
                  <span className="text-sm font-extrabold text-slate-800 shrink-0 tracking-tight">{alertItem.lineName}</span>
                  <span className="text-xs text-slate-600 font-medium truncate flex-1">{alertItem.statusText}</span>
                </div>
                <div className="shrink-0 text-slate-400">
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-slate-600" />
                  ) : (
                    <ChevronRight className="w-4 h-4 hover:text-slate-600" />
                  )}
                </div>
              </button>

              {/* Collapsible details */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-2 bg-slate-50/80 rounded-lg border border-slate-100/50 space-y-3 mx-1 mb-3 text-xs">
                      <p className="text-slate-700 font-semibold leading-relaxed">{alertItem.details}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-200/60">
                        {alertItem.affectedSection && (
                          <div className="flex items-start gap-2 text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                            <div>
                              <div className="font-bold text-[10px] text-slate-400 uppercase">対象区間</div>
                              <div className="font-medium">{alertItem.affectedSection}</div>
                            </div>
                          </div>
                        )}
                        {alertItem.cause && (
                          <div className="flex items-start gap-2 text-slate-600">
                            <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                            <div>
                              <div className="font-bold text-[10px] text-slate-400 uppercase">原因</div>
                              <div className="font-medium">{alertItem.cause}</div>
                            </div>
                          </div>
                        )}
                      </div>

                      {alertItem.status !== 'normal' && (
                        <div className="pt-2 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.alert('振替輸送マップ・対象区間証明の表示。');
                            }}
                            className="bg-white border border-slate-200 hover:border-blue-300 px-3 py-1.5 rounded text-[10px] font-bold text-blue-600 transition-all"
                          >
                            振替輸送のご案内
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.alert('遅延証明書の発行手続きを行います。（シミュレーション）');
                            }}
                            className="bg-white border border-slate-200 hover:border-blue-300 px-3 py-1.5 rounded text-[10px] font-bold text-red-600 transition-all"
                          >
                            遅延証明書を発行する
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
