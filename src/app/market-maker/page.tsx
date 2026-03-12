'use client';

import React, { useState } from 'react';
import { Button, Input, Select, Badge, Card, Statistic, Row, Col } from 'antd';
import { Filter, Zap, ArrowRight, Activity, TrendingUp, AlertTriangle } from 'lucide-react';
import IncomingFeed from '@/components/maker/IncomingFeed';
import QuoteForm from '@/components/maker/QuoteForm';

export default function MakerDashboard() {
  const [activeInquiryId, setActiveInquiryId] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
          做市商报价中心
          <Badge status="processing" color="#22c55e" text={<span className="text-green-500 text-xs ml-1 font-mono">Auto-Quote: ON</span>} />
        </h1>
        <div className="flex items-center gap-3">
          <Button 
            className="bg-slate-50 border-slate-300 text-slate-700 hover:text-sky-400 hover:border-sky-500"
            icon={<Filter size={16} />}
          >
            筛选券种
          </Button>
          <Button 
            type="primary" 
            danger
            className="bg-red-600/20 text-red-400 border-red-500/50 hover:bg-red-500/30 hover:border-red-400 font-bold"
            icon={<Zap size={16} />}
          >
            一键撤单 (拉避险)
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <Row gutter={16} className="mb-2">
        <Col span={6}>
          <Card variant="borderless" className="bg-white border border-slate-200 [&_.ant-statistic-title]:text-slate-600 [&_.ant-statistic-content]:text-slate-900 h-full">
            <Statistic 
              title={<span className="flex items-center gap-2"><Activity size={14}/> 待处理询价</span>} 
              value={8} 
              styles={{ content: { color: '#0ea5e9', fontWeight: 'bold' } }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card variant="borderless" className="bg-white border border-slate-200 [&_.ant-statistic-title]:text-slate-600 [&_.ant-statistic-content]:text-slate-900 h-full">
            <Statistic 
              title={<span className="flex items-center gap-2"><TrendingUp size={14}/> 今日成交量 (亿)</span>} 
              value={12.5} 
              precision={2} 
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card variant="borderless" className="bg-white border border-slate-200 [&_.ant-statistic-title]:text-slate-600 [&_.ant-statistic-content]:text-slate-900 h-full">
            <Statistic title="报价命中率" value={45} suffix="%" />
          </Card>
        </Col>
        <Col span={6}>
          <Card variant="borderless" className="bg-white border-red-900/50 bg-red-950/20 [&_.ant-statistic-title]:text-red-400/80 [&_.ant-statistic-content]:text-red-400 h-full">
            <Statistic 
              title={<span className="flex items-center gap-2"><AlertTriangle size={14}/> 即将超时警告</span>} 
              value={2} 
              styles={{ content: { color: '#ef4444' } }}
            />
          </Card>
        </Col>
      </Row>

      {/* Main Content Area: Split View */}
      <div className="flex-1 flex gap-4 overflow-hidden">
        {/* Left Side: Incoming Feed */}
        <div className="w-1/2 flex flex-col bg-white border border-slate-200 rounded-lg overflow-hidden shadow-lg">
          <div className="p-3 bg-slate-50/50 border-b border-slate-200 flex justify-between items-center text-slate-700 font-medium text-sm">
            <span>实时询价流 (Live Feed)</span>
            <Badge count={8} className="[&_.ant-badge-count]:bg-sky-500" />
          </div>
          <div className="flex-1 overflow-auto p-2">
             <IncomingFeed onSelect={(id: string) => setActiveInquiryId(id)} activeId={activeInquiryId} />
          </div>
        </div>

        {/* Right Side: Action/Quote Area */}
        <div className="w-1/2 bg-white border border-slate-200 rounded-lg flex flex-col p-4 shadow-lg relative">
           {activeInquiryId ? (
              <QuoteForm inquiryId={activeInquiryId} onClose={() => setActiveInquiryId(null)} />
           ) : (
             <div className="flex-1 flex flex-col items-center justify-center text-slate-500 gap-4">
                <ArrowRight className="w-12 h-12 text-slate-700 mx-auto" strokeWidth={1} />
                <p>在左侧选择一笔询价以进行报价</p>
                <div className="text-xs bg-slate-50 px-3 py-1 rounded text-slate-600 border border-slate-300">确保按香港市场 T+2 结算规则报价</div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
