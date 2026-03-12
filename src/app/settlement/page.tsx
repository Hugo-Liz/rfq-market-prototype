'use client';

import React from 'react';
import { Card, Table, Tag, Button, Progress, Steps, Avatar } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Network, DatabaseZap, CheckCircle2, ShieldCheck, Banknote } from 'lucide-react';

interface SettlementRecord {
  id: string;
  type: 'CCASS' | 'On-Chain';
  status: 'Pending' | 'Clearing' | 'Settled';
  amount: string;
  date: string;
}

const data: SettlementRecord[] = [
  { id: 'SETL-7A8B', type: 'CCASS', status: 'Pending', amount: 'HKD 50,000,000', date: 'T+2 (2026-03-14)' },
  { id: 'SETL-9F22', type: 'On-Chain', status: 'Clearing', amount: 'USDC 1,000,000', date: 'T+0 (即时)' },
  { id: 'SETL-1C44', type: 'CCASS', status: 'Settled', amount: 'HKD 15,000,000', date: 'T+1 (2026-03-13)' },
];

export default function SettlementDashboard() {
  const columns: ColumnsType<SettlementRecord> = [
    { title: '结算单号', dataIndex: 'id', key: 'id', render: text => <span className="font-mono text-sky-600 font-bold">{text}</span> },
    { 
      title: '清算通道', 
      dataIndex: 'type', 
      key: 'type',
      render: (type) => (
        <Tag className={type === 'CCASS' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-purple-50 text-purple-600 border-purple-200'} icon={type === 'CCASS' ? <Banknote size={12} className="inline mr-1"/> : <Network size={12} className="inline mr-1"/>}>
          {type === 'CCASS' ? '香港 CCASS' : '链上智能合约 (Web3)'}
        </Tag>
      )
    },
    { title: '结算金额', dataIndex: 'amount', key: 'amount', render: text => <span className="font-mono font-medium">{text}</span> },
    { title: '交收日期', dataIndex: 'date', key: 'date', render: text => <span className="text-slate-600">{text}</span> },
    { 
      title: '当前状态', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => {
        if (status === 'Pending') return <span className="text-yellow-600 animate-pulse">待对账 (Pending)</span>;
        if (status === 'Clearing') return <span className="text-blue-600"><DatabaseZap size={14} className="inline mr-1"/>清算中 (Clearing)</span>;
        return <span className="text-green-600"><CheckCircle2 size={14} className="inline mr-1"/>已交割 (Settled)</span>;
      }
    },
    { 
      title: '操作', 
      key: 'action', 
      render: (_, record) => {
        if (record.status === 'Pending') return <Button size="small" type="primary" className="bg-sky-600 shadow-sm border-none">催办/重发</Button>;
        return <Button size="small" type="default" className="text-slate-600 hover:text-sky-600">回单</Button>;
      }
    }
  ];

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
          清算与结算 (Clearance & Settlement)
        </h1>
        <Button type="primary" className="bg-slate-800 hover:bg-slate-700 border-none">
          生成监管对账单
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* CCASS Channel */}
        <Card variant="borderless" className="bg-white border border-slate-200 shadow-sm flex flex-col justify-between h-40">
           <div className="flex items-center gap-3 border-b border-slate-100 pb-2 mb-2">
              <Avatar className="bg-blue-100 text-blue-600" shape="square" icon={<Banknote size={20} />} />
              <div className="flex flex-col">
                 <span className="font-bold text-slate-900 text-lg">系统直连 CCASS</span>
                 <span className="text-slate-500 text-xs">传统债券中央结算</span>
              </div>
           </div>
           <div className="flex items-center gap-4 mt-2">
             <div className="flex-1">
                <span className="text-xs text-slate-500 mb-1 block">T+2 净额交割成功率</span>
                <Progress percent={99.8} strokeColor="#0ea5e9" size={['100%', 12]} className="w-full" />
             </div>
             <div className="flex flex-col text-right">
                <span className="text-2xl font-bold font-mono text-slate-900">12 笔</span>
                <span className="text-xs text-slate-500">今日完成</span>
             </div>
           </div>
        </Card>
        
        {/* Web3 Channel */}
        <Card variant="borderless" className="bg-white border border-slate-200 shadow-sm flex flex-col justify-between h-40">
           <div className="flex items-center gap-3 border-b border-slate-100 pb-2 mb-2">
              <Avatar className="bg-purple-100 text-purple-600" shape="square" icon={<Network size={20} />} />
              <div className="flex flex-col">
                 <span className="font-bold text-slate-900 text-lg">链上智能合约结算</span>
                 <span className="text-slate-500 text-xs">香港 Web3 资产跨链交收 (Polygon)</span>
              </div>
              <Tag color="purple" className="border-none bg-purple-50 text-purple-600 ml-auto font-bold mx-0">DVP 即时</Tag>
           </div>
           
           <Steps
              size="small"
              className="mt-3"
              current={1}
              items={[
                { title: '资产映射锁定' },
                { title: '跨链执行中' },
                { title: '资金划转完成' },
              ]}
           />
        </Card>
      </div>

      {/* Main Table */}
      <div className="flex-1 bg-white border border-slate-200 rounded-lg shadow-sm p-4 overflow-auto">
         <div className="font-bold text-slate-700 mb-3 flex items-center gap-2">
           <ShieldCheck size={16} className="text-green-500" />
           进行中的交收任务记录
         </div>
         <Table 
            columns={columns} 
            dataSource={data} 
            pagination={false}
            rowClassName="hover:bg-slate-50 transition-colors"
         />
      </div>
    </div>
  );
}
