'use client';

import React, { useState } from 'react';
import { Button, Input, Select, Tabs, Tag } from 'antd';
import { Plus, Filter, RefreshCcw } from 'lucide-react';
import InquiryList from '@/components/buyer/InquiryList';
import InquiryForm from '@/components/buyer/InquiryForm';

export default function BuyerDashboard() {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('active');

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
          买方询价工作台
          <span className="text-xs px-2 py-0.5 rounded bg-slate-50 text-slate-600 border border-slate-300">
            多账户聚合视图
          </span>
        </h1>
        <div className="flex items-center gap-3">
          <Button 
            className="bg-slate-50 border-slate-300 text-slate-700 hover:text-sky-400 hover:border-sky-500"
            icon={<RefreshCcw size={16} />}
          >
            刷新
          </Button>
          <Button 
            type="primary" 
            className="bg-sky-600 hover:bg-sky-500 border-none shadow-[0_0_15px_rgba(14,165,233,0.3)] flex items-center gap-2"
            icon={<Plus size={16} />}
            onClick={() => setIsFormVisible(true)}
          >
            发起新询价
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-4 shadow-sm">
        <Input 
          placeholder="券码 / 名称" 
          className="w-48 bg-slate-50 border-slate-300 text-slate-800" 
        />
        <Select 
          placeholder="券种" 
          className="w-32 [&_.ant-select-selector]:bg-slate-50 [&_.ant-select-selector]:border-slate-300 [&_.ant-select-selection-item]:text-slate-800"
          options={[
            { value: 'hk_gb', label: '港元国债' },
            { value: 'hk_corp', label: '香港企业债' },
            { value: 'offshore_rmb', label: '离岸人民币债' }
          ]}
        />
        <Select 
          placeholder="状态" 
          className="w-32 [&_.ant-select-selector]:bg-slate-50 [&_.ant-select-selector]:border-slate-300 [&_.ant-select-selection-item]:text-slate-800"
          options={[
            { value: 'all', label: '全部状态' },
            { value: 'pending', label: '待回复' },
            { value: 'replied', label: '已回复' },
            { value: 'done', label: '已成交' }
          ]}
        />
        <Button 
          type="text" 
          icon={<Filter size={16} />} 
          className="text-slate-600 hover:text-slate-800"
        >
          高级筛选
        </Button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          className="px-4 pt-2 [&_.ant-tabs-nav]:mb-0 [&_.ant-tabs-tab]:text-slate-600 [&_.ant-tabs-tab-active_.ant-tabs-tab-btn]:text-sky-400 [&_.ant-tabs-ink-bar]:bg-sky-500"
          items={[
            { key: 'active', label: '活跃询价 (12)' },
            { key: 'drafts', label: '草稿箱 (3)' },
            { key: 'history', label: '历史记录' },
          ]}
        />
        <div className="flex-1 p-0 overflow-auto">
          <InquiryList status={activeTab} />
        </div>
      </div>

      {/* Forms and Modals */}
      <InquiryForm visible={isFormVisible} onClose={() => setIsFormVisible(false)} />
    </div>
  );
}
