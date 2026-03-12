'use client';

import React, { useState } from 'react';
import { Button, Input, Select, Table, Tag, Modal, Steps } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Filter, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

interface TradeRecord {
  tradeId: string;
  bondCode: string;
  direction: 'Buy' | 'Sell';
  volume: number;
  dealPrice: string;
  counterparty: string;
  status: 'Pending' | 'Confirmed' | 'Rejected';
  settlement: string;
  isApprovalRequired?: boolean;
}

const mockTrades: TradeRecord[] = [
  {
    tradeId: 'TRD-20260312-01',
    bondCode: '04245.HK',
    direction: 'Buy',
    volume: 5000,
    dealPrice: '2.845%',
    counterparty: 'HK Central Bank',
    status: 'Pending',
    settlement: 'T+2',
    isApprovalRequired: true,
  },
  {
    tradeId: 'TRD-20260312-02',
    bondCode: '02823.HK',
    direction: 'Sell',
    volume: 1000,
    dealPrice: '98.5500',
    counterparty: '机构 B',
    status: 'Confirmed',
    settlement: 'T+0',
  },
];

export default function TradesDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns: ColumnsType<TradeRecord> = [
    { title: '交易编号', dataIndex: 'tradeId', key: 'tradeId', render: (text) => <span className="font-mono text-slate-800 font-medium">{text}</span> },
    { title: '券码', dataIndex: 'bondCode', key: 'bondCode', render: (text) => <span className="text-sky-600 font-bold">{text}</span> },
    { 
      title: '交易方向', 
      dataIndex: 'direction', 
      key: 'direction',
      render: (dir) => (
        <Tag color={dir === 'Buy' ? 'success' : 'error'} className="font-bold border-none bg-opacity-20 text-sm">
          {dir === 'Buy' ? '买入 B' : '卖出 S'}
        </Tag>
      )
    },
    { title: '成交金额(万)', dataIndex: 'volume', key: 'volume', render: (vol) => <span className="font-mono">{vol.toLocaleString()}</span> },
    { title: '成交价格', dataIndex: 'dealPrice', key: 'dealPrice', render: (price) => <span className="font-mono text-slate-900">{price}</span> },
    { title: '结算周期', dataIndex: 'settlement', key: 'settlement', render: (s) => <Tag className="bg-slate-100 text-slate-600 border-none">{s}</Tag> },
    { title: '对手方', dataIndex: 'counterparty', key: 'counterparty' },
    { 
      title: '状态', 
      dataIndex: 'status', 
      key: 'status',
      render: (status, record) => {
        if (status === 'Confirmed') return <span className="text-green-600 flex items-center gap-1"><CheckCircle2 size={14}/> 已确认</span>;
        if (status === 'Pending') return (
          <div className="flex flex-col gap-1">
             <span className="text-yellow-600 flex items-center gap-1 animate-pulse">待确认 (Pending)</span>
             {record.isApprovalRequired && <span className="text-xs bg-red-100 text-red-600 px-1 rounded inline-block w-max border border-red-200">需风控审批</span>}
          </div>
        );
        return <span className="text-red-600">已拒绝</span>;
      }
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => {
        if (record.status === 'Pending') {
          return <Button size="small" type="primary" className="bg-sky-600 border-none shadow-sm" onClick={() => setIsModalOpen(true)}>去确认</Button>;
        }
        return <Button size="small" type="text" className="text-sky-600 hover:text-sky-700 hover:bg-sky-50" icon={<FileText size={14}/>}>查回执</Button>;
      }
    }
  ];

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
          成交确认管理 (Trade Approvals & Confirmations)
        </h1>
        <div className="flex items-center gap-3">
          <Button type="primary" className="bg-slate-800 hover:bg-slate-700 border-none" icon={<FileText size={16}/>}>
            导出全部回执 (Export Receipts)
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-4 shadow-sm">
        <Input placeholder="输入交易编号 / 券码" className="w-64" />
        <Select defaultValue="all" className="w-32" options={[
          { value: 'all', label: '全部状态' },
          { value: 'pending', label: '待确认' },
          { value: 'confirmed', label: '已确认' }
        ]} />
        <Button type="text" icon={<Filter size={16} />} className="text-slate-600">
          高级过滤
        </Button>
      </div>

      {/* Data Table */}
      <div className="flex-1 bg-white border border-slate-200 rounded-lg shadow-sm p-4 overflow-auto">
         <Table 
            columns={columns} 
            dataSource={mockTrades} 
            pagination={false}
            rowClassName="hover:bg-slate-50 transition-colors"
         />
      </div>

      {/* Approval Modal */}
      <Modal 
        title={<span className="text-slate-900 font-bold">审核与成交确认 (Trade Confirmation)</span>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="reject" danger variant="outlined" color="danger">拒绝此交易</Button>,
          <Button key="submit" type="primary" className="bg-green-600 hover:bg-green-500 border-none" onClick={() => setIsModalOpen(false)}>同意并锁定券源</Button>
        ]}
        width={700}
      >
        <div className="py-4 flex flex-col gap-6">
           <Steps
             current={1}
             size="small"
             items={[
               { title: '交易员报价', description: '已完成' },
               { title: '主管审核', description: '待审批 (超限额)' },
               { title: '正式确认', description: '双方互签' },
             ]}
           />
           <div className="bg-slate-50 p-4 rounded border border-slate-200 text-sm grid grid-cols-2 gap-y-3">
              <span className="text-slate-500">方向: <span className="text-green-600 font-bold ml-1">买入</span></span>
              <span className="text-slate-500">交易对手: <span className="text-slate-900 font-medium ml-1">HK Central Bank</span></span>
              <span className="text-slate-500">金额: <span className="text-slate-900 font-mono font-medium ml-1">5,000 万</span></span>
              <span className="text-slate-500">成交价: <span className="text-slate-900 font-mono font-medium ml-1">2.845%</span></span>
              <span className="text-slate-500">清算方式: <span className="text-slate-900 font-medium ml-1">DVP全额清算 (T+2)</span></span>
           </div>
           
           <div className="flex p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800 text-xs">
              <span className="font-bold mr-2">系统风控拦截提示:</span>
              这笔交易超出了单日 2,000 万限额配置，需双签审核。
           </div>
        </div>
      </Modal>
    </div>
  );
}
