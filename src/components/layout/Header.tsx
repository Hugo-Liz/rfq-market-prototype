'use client';

import React, { useState, useEffect } from 'react';
import { Bell, Search, User } from 'lucide-react';
import { Badge, Input, Dropdown, Avatar } from 'antd';
import type { MenuProps } from 'antd';

const userMenuItems: MenuProps['items'] = [
  {
    key: '1',
    label: '个人设置',
  },
  {
    key: '2',
    label: '退出登录',
  },
];

export default function Header() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    // Update time every second
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('zh-HK', { hour12: false }) + ' HK TZN');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
      {/* Search Bar - Aesthetic purpose mostly */}
      <div className="w-[300px]">
        <Input 
          prefix={<Search className="text-slate-500 w-4 h-4" />} 
          placeholder="搜索券码、名称 (e.g., 04245.HK)" 
          className="bg-slate-50 border-slate-300 text-slate-800 hover:border-sky-500 focus:border-sky-500"
        />
      </div>

      <div className="flex items-center gap-6">
        {/* Market Status & Time */}
        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-green-500/10 border border-green-500/20 text-green-400">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            Market Open
          </div>
          <div className="font-mono text-slate-700 bg-slate-50 px-3 py-1 rounded border border-slate-300">
            {time}
          </div>
        </div>

        {/* Notifications */}
        <div className="cursor-pointer hover:text-sky-400 transition-colors text-slate-700">
          <Badge count={3} size="small" className="[&_.ant-badge-count]:bg-sky-500">
            <Bell className="w-5 h-5" />
          </Badge>
        </div>

        {/* User Profile */}
        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
          <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1.5 rounded-lg transition-colors">
            <Avatar icon={<User className="w-4 h-4" />} className="bg-sky-600" size="small" />
            <span className="text-sm font-medium text-slate-800">Trader_HK_01</span>
          </div>
        </Dropdown>
      </div>
    </header>
  );
}
