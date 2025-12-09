import React, { useState, useEffect } from 'react';
import { ChevronLeft, Sparkles, History, MessageSquare, ShoppingBag, ArrowUpRight, ArrowDownLeft, Coins, Wallet, UserPlus, Share2, Gift, ClipboardList, CheckCircle, Users, Layers, Info, Lock } from 'lucide-react';
import { User, PointHistory } from '../types';

interface PointsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  history: PointHistory[];
}

const PointsModal: React.FC<PointsModalProps> = ({ isOpen, onClose, user, history }) => {
  const [historyTab, setHistoryTab] = useState<'earned' | 'spent'>('earned');
  const [ruleTab, setRuleTab] = useState<'earn' | 'redeem'>('earn');

  // Prevent body scroll when page is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredHistory = history.filter(h => h.type === historyTab);

  // Calculate Totals
  const totalEarned = history.filter(h => h.type === 'earned').reduce((sum, item) => sum + item.amount, 0);
  const totalSpent = history.filter(h => h.type === 'spent').reduce((sum, item) => sum + item.amount, 0);

  const earningRules = [
    { icon: UserPlus, label: 'Register', reward: '+20 pts', color: 'text-indigo-600', bg: 'bg-indigo-100', badgeBg: 'bg-indigo-50' },
    { icon: ShoppingBag, label: 'Order', reward: '2% back', color: 'text-blue-600', bg: 'bg-blue-100', badgeBg: 'bg-blue-50' },
    { icon: MessageSquare, label: 'Review', reward: '+5 pts', color: 'text-orange-600', bg: 'bg-orange-100', badgeBg: 'bg-orange-50' },
    { icon: CheckCircle, label: 'Check-in', reward: '+1 pt', rewardLabel: 'Daily', color: 'text-emerald-600', bg: 'bg-emerald-100', badgeBg: 'bg-emerald-50' },
    { icon: Share2, label: 'Share', reward: '+10 pts', color: 'text-pink-600', bg: 'bg-pink-100', badgeBg: 'bg-pink-50' },
    { icon: Users, label: 'Referral', reward: '+50 pts', color: 'text-purple-600', bg: 'bg-purple-100', badgeBg: 'bg-purple-50' },
    { icon: Gift, label: 'Birthday', reward: '2x Pts', color: 'text-red-600', bg: 'bg-red-100', badgeBg: 'bg-red-50' },
    { icon: ClipboardList, label: 'Survey', reward: '+15 pts', color: 'text-cyan-600', bg: 'bg-cyan-100', badgeBg: 'bg-cyan-50' },
  ];

  const redemptionRules = [
    { icon: Wallet, label: 'Cash Deduction', reward: 'Offset Order', rewardLabel: 'Use as Cash', color: 'text-blue-600', bg: 'bg-blue-100', badgeBg: 'bg-blue-50' },
    { icon: Layers, label: 'Stackable', reward: 'With Coupons', rewardLabel: 'Combine', color: 'text-purple-600', bg: 'bg-purple-100', badgeBg: 'bg-purple-50' },
    { icon: Coins, label: 'Exchange Rate', reward: '1 Pt = $1 USD', rewardLabel: '1 Pt = $1', color: 'text-emerald-600', bg: 'bg-emerald-100', badgeBg: 'bg-emerald-50' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex justify-center bg-black/5">
      {/* Full Page Container - Matches App Width on Desktop */}
      <div className="w-full max-w-md h-full bg-gray-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Sticky Header */}
        <div className="bg-white px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-20">
            <button onClick={onClose} className="-ml-2 p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ChevronLeft size={24} className="text-gray-700" />
            </button>
            <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-emerald-500 fill-emerald-500" />
                <h1 className="text-base font-bold text-gray-900">My Points</h1>
            </div>
            <div className="w-8"></div> {/* Spacer for centering */}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-5">
            
            {/* Unified Balance & Stats Card */}
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl text-white mb-5 shadow-lg shadow-emerald-200/50 relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute -bottom-6 -right-6 p-4 opacity-10 rotate-12 pointer-events-none">
                    <Coins size={100} />
                </div>
                
                <div className="relative z-10 p-5">
                    {/* Top Section: Balances */}
                    <div className="flex justify-between items-start mb-4">
                    <div className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-1.5 text-emerald-100">
                                <Wallet size={14} />
                                <p className="text-[10px] font-bold uppercase tracking-wider">Available</p>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-black tracking-tighter leading-none">{user.points}</span>
                                <span className="text-sm font-medium text-emerald-100">pts</span>
                            </div>
                    </div>

                    <div className="bg-black/20 rounded-lg p-2 backdrop-blur-sm min-w-[80px]">
                            <div className="flex items-center gap-1 text-emerald-100 mb-0.5">
                                <Lock size={10} />
                                <span className="text-[9px] font-bold uppercase tracking-wider">Frozen</span>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-lg font-bold leading-none">{user.frozenPoints}</span>
                                <span className="text-[10px] text-emerald-100">pts</span>
                            </div>
                    </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-emerald-400/50 w-full mb-3"></div>

                    {/* Bottom Section: Lifetime Stats */}
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <div className="p-1 bg-emerald-400/30 rounded-md text-emerald-50">
                                <ArrowDownLeft size={14} />
                            </div>
                            <div>
                                <p className="text-[9px] font-medium text-emerald-200 uppercase leading-none mb-0.5">Lifetime Earned</p>
                                <p className="text-xs font-bold leading-none">{totalEarned}</p>
                            </div>
                        </div>
                        <div className="h-6 w-px bg-emerald-400/30"></div>
                        <div className="flex items-center gap-2">
                            <div className="p-1 bg-white/10 rounded-md text-emerald-50">
                                <ArrowUpRight size={14} />
                            </div>
                            <div>
                                <p className="text-[9px] font-medium text-emerald-200 uppercase leading-none mb-0.5">Lifetime Spent</p>
                                <p className="text-xs font-bold leading-none">{totalSpent}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rules Section (Tabs + Content) */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Program Rules</h3>
                </div>
                
                {/* Rules Tabs */}
                <div className="flex bg-gray-100 p-1 rounded-xl mb-3 border border-gray-200">
                    <button 
                        onClick={() => setRuleTab('earn')}
                        className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${ruleTab === 'earn' ? 'bg-white text-emerald-600 shadow-sm ring-1 ring-black/5' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <span>Ways to Earn</span>
                    </button>
                    <button 
                        onClick={() => setRuleTab('redeem')}
                        className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${ruleTab === 'redeem' ? 'bg-white text-emerald-600 shadow-sm ring-1 ring-black/5' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <span>Ways to Redeem</span>
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-2 animate-in fade-in duration-300">
                    {(ruleTab === 'earn' ? earningRules : redemptionRules).map((rule, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 rounded-lg border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-2">
                                <div className={`w-6 h-6 rounded-full ${rule.bg} flex items-center justify-center ${rule.color}`}>
                                    <rule.icon size={12} />
                                </div>
                                <span className="text-[11px] font-semibold text-gray-700">{rule.label}</span>
                            </div>
                            <span className={`text-[9px] font-bold ${rule.badgeBg} ${rule.color} px-1.5 py-0.5 rounded-md whitespace-nowrap`}>
                                {rule.rewardLabel || rule.reward}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* History Section */}
            <div className="pb-8">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                        <History size={14} />
                        History
                    </h3>
                    
                    {/* Tabs */}
                    <div className="flex bg-gray-100 p-0.5 rounded-lg">
                        <button 
                            onClick={() => setHistoryTab('earned')}
                            className={`px-3 py-1 text-[11px] font-medium rounded-md transition-all ${historyTab === 'earned' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Earned
                        </button>
                        <button 
                            onClick={() => setHistoryTab('spent')}
                            className={`px-3 py-1 text-[11px] font-medium rounded-md transition-all ${historyTab === 'spent' ? 'bg-white text-red-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Spent
                        </button>
                    </div>
                </div>

                <div className="space-y-2 min-h-[150px]">
                    {filteredHistory.length > 0 ? (
                        filteredHistory.map((h) => {
                            // Status logic
                            const isFrozen = h.status === 'frozen';
                            const statusColor = isFrozen ? 'text-amber-500 bg-amber-50' : (h.type === 'earned' ? 'text-emerald-600 bg-emerald-50' : 'text-gray-500 bg-gray-100');
                            const statusLabel = isFrozen ? 'Pending' : (h.type === 'earned' ? 'Success' : 'Used');

                            return (
                                <div key={h.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0 group bg-white px-3 rounded-xl shadow-sm border border-gray-50/50">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-full ${h.type === 'earned' ? (isFrozen ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600') : 'bg-red-100 text-red-500'}`}>
                                            {isFrozen ? <Lock size={16} /> : (h.type === 'earned' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-800">{h.reason}</p>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <p className="text-[11px] text-gray-400">{h.date}</p>
                                                <span className={`text-[9px] px-1.5 py-px rounded-full font-bold flex items-center gap-1 ${statusColor}`}>
                                                    {statusLabel}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`font-black text-sm ${isFrozen ? 'text-gray-400' : (h.type === 'earned' ? 'text-emerald-600' : 'text-red-500')}`}>
                                        {h.type === 'earned' ? '+' : '-'}{h.amount}
                                    </span>
                                </div>
                            )
                        })
                    ) : (
                        <div className="text-center py-12 flex flex-col items-center justify-center text-gray-400">
                             <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                                <History size={20} className="opacity-50" />
                             </div>
                             <p className="text-xs">No {historyTab} records found.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default PointsModal;