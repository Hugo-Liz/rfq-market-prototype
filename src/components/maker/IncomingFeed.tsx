'use client';

import React from 'react';
import { Badge, Button, Tag } from 'antd';
import { Clock, ShieldAlert } from 'lucide-react';

interface FeedItem {
  id: string;
  bondCode: string;
  bondName: string;
  direction: 'Buy' | 'Sell';
  volume: number;
  timeRemaining: number;
  isAnonymous: boolean;
  buyerName: string;
  isUrgent?: boolean;
}

const mockFeed: FeedItem[] = [
  {
    id: 'REQ-1001',
    bondCode: '04245.HK',
    bondName: 'HKSAR 2.500% 2026',
    direction: 'Buy',
    volume: 5000,
    timeRemaining: 45, // Urgent
    isAnonymous: true,
    buyerName: '机构 A - 匿名',
    isUrgent: true,
  },
  {
    id: 'REQ-1002',
    bondCode: '02823.HK',
    bondName: 'iShares A50 ETF',
    direction: 'Sell',
    volume: 1000,
    timeRemaining: 180,
    isAnonymous: false,
    buyerName: 'HK Investment Capital',
  },
  {
    id: 'REQ-1003',
    bondCode: 'XS201863...9',
    bondName: 'CGB 2.850% 2027',
    direction: 'Buy',
    volume: 15000,
    timeRemaining: 300,
    isAnonymous: true,
    buyerName: '机构 B - 匿名',
  }
];

export default function IncomingFeed({ onSelect, activeId }: { onSelect: (id: string) => void, activeId: string | null }) {
  return (
    <div className="flex flex-col gap-2">
      {mockFeed.map((item) => (
        <div 
          key={item.id}
          onClick={() => onSelect(item.id)}
          className={`
            p-3 rounded-lg border cursor-pointer transition-all relative overflow-hidden group
            ${activeId === item.id 
              ? 'bg-slate-50 border-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.2)]' 
              : 'bg-white border-slate-300 hover:border-slate-500 hover:bg-slate-50/80'
            }
            ${item.isUrgent ? 'border-l-4 border-l-red-500' : 'border-l-4 border-l-sky-500'}
          `}
        >
          {/* Header Row */}
          <div className="flex justify-between items-start mb-2">
            <div className="flex flex-col">
              <span className="font-mono text-sky-400 font-bold tracking-wide text-sm">{item.bondCode}</span>
              <span className="text-slate-600 text-xs truncate max-w-[150px]">{item.bondName}</span>
            </div>
            <div className="flex flex-col items-end">
               <Tag color={item.direction === 'Buy' ? 'success' : 'error'} className="font-bold border-none bg-opacity-20 mr-0 mb-1">
                 {item.direction === 'Buy' ? '买入 B' : '卖出 S'}
               </Tag>
               <span className="font-mono text-slate-800 text-sm font-bold">{item.volume.toLocaleString()} 万</span>
            </div>
          </div>

          {/* Footer Info */}
          <div className="flex justify-between items-center text-xs mt-3 relative z-10">
            <div className="flex items-center gap-1.5 text-slate-600">
               {item.isAnonymous ? (
                 <Badge status="default" text={<span className="text-slate-600 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-300">{item.buyerName}</span>} />
               ) : (
                 <span className="text-slate-700 font-medium">{item.buyerName}</span>
               )}
            </div>
            
            <div className={`flex items-center gap-1 font-mono ${item.isUrgent ? 'text-red-400 animate-pulse font-bold' : 'text-slate-600'}`}>
               <Clock size={12} />
               {Math.floor(item.timeRemaining / 60)}:{(item.timeRemaining % 60).toString().padStart(2, '0')}
            </div>
          </div>

          {/* Urgent background glow effect */}
          {item.isUrgent && (
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none group-hover:bg-red-500/10 transition-colors"></div>
          )}
        </div>
      ))}
    </div>
  );
}
