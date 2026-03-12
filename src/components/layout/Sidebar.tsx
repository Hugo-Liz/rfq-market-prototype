'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'antd';
import { 
  Building2, 
  Briefcase, 
  TrendingUp, 
  Settings,
  ShieldCheck,
  Globe
} from 'lucide-react';
import type { MenuProps } from 'antd';

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: 'group',
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    type,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem(<Link href="/buyer">买方工作台</Link>, '/buyer', <Building2 size={16} />),
  getItem(<Link href="/market-maker">做市商工作台</Link>, '/market-maker', <Briefcase size={16} />),
  getItem(<Link href="/trades">成交确认</Link>, '/trades', <TrendingUp size={16} />),
  getItem(<Link href="/settlement">清算结算</Link>, '/settlement', <Globe size={16} />),
  getItem(<Link href="/compliance">合规风控</Link>, '/compliance', <ShieldCheck size={16} />),
  getItem(<span className="text-slate-400">设置 (尚未开放)</span>, '/settings', <Settings size={16} />),
];

export default function Sidebar() {
  const pathname = usePathname();
  
  // Default to buyer if on home
  const activeKey = pathname === '/' ? '/buyer' : pathname;

  return (
    <div className="w-64 h-full bg-white border-r border-slate-200 flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-slate-200">
        <div className="flex items-center gap-2 text-sky-500 font-bold text-lg tracking-wider">
          <TrendingUp className="text-sky-500" />
          <span>RFQ MARKET HK</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <Menu
          mode="inline"
          selectedKeys={[activeKey]}
          items={items}
          className="bg-transparent border-none text-slate-700"
        />
      </div>
      
      <div className="p-4 border-t border-slate-200 text-xs text-slate-500 text-center">
        v1.0.0 Prototype
      </div>
    </div>
  );
}
