'use client';

import React from 'react';
import { Table, Tag, Button, Progress, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Clock, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

interface InquiryRecord {
  key: string;
  bondCode: string;
  bondName: string;
  direction: 'Buy' | 'Sell';
  volume: number;
  priceType: 'Yield' | 'CleanPrice';
  value: string;
  settlement: string;
  status: 'Pending' | 'Replied' | 'Done' | 'Expired';
  timeRemaining?: number; // seconds
  responses: number;
  totalMakers: number;
  createdAt: string;
}

const mockData: InquiryRecord[] = [
  {
    key: '1',
    bondCode: '04245.HK',
    bondName: 'HKSAR 2.500% 2026',
    direction: 'Buy',
    volume: 5000, // 万
    priceType: 'Yield',
    value: 'BMK + 15bp',
    settlement: 'T+2',
    status: 'Replied',
    timeRemaining: 120, // 2 mins
    responses: 3,
    totalMakers: 5,
    createdAt: '10:45:22'
  },
  {
    key: '2',
    bondCode: '02823.HK',
    bondName: 'iShares A50 ETF',
    direction: 'Sell',
    volume: 1000,
    priceType: 'CleanPrice',
    value: '98.5500',
    settlement: 'T+0',
    status: 'Pending',
    timeRemaining: 45, // 45s
    responses: 0,
    totalMakers: 3,
    createdAt: '10:50:11'
  },
  {
    key: '3',
    bondCode: 'XS201863...9',
    bondName: 'CGB 2.850% 2027',
    direction: 'Buy',
    volume: 15000,
    priceType: 'Yield',
    value: '2.845%',
    settlement: 'T+2',
    status: 'Done',
    responses: 5,
    totalMakers: 5,
    createdAt: '09:15:00'
  }
];

export default function InquiryList({ status }: { status: string }) {
  const columns: ColumnsType<InquiryRecord> = [
    {
      title: '券码/简称',
      dataIndex: 'bondCode',
      key: 'bondCode',
      render: (text, record) => (
        <div className="flex flex-col">
          <span className="text-sky-400 font-medium font-mono">{text}</span>
          <span className="text-slate-600 text-xs truncate max-w-[120px]" title={record.bondName}>
            {record.bondName}
          </span>
        </div>
      )
    },
    {
      title: '方向',
      dataIndex: 'direction',
      key: 'direction',
      render: (dir) => (
        <Tag color={dir === 'Buy' ? 'success' : 'error'} className="font-bold border-none rounded bg-opacity-20">
          {dir === 'Buy' ? '买入 B' : '卖出 S'}
        </Tag>
      )
    },
    {
      title: '交易量 (万)',
      dataIndex: 'volume',
      key: 'volume',
      render: (vol) => <span className="font-mono text-slate-800">{vol.toLocaleString()}</span>,
      sorter: (a, b) => a.volume - b.volume,
    },
    {
      title: '意向价格/收益率',
      dataIndex: 'value',
      key: 'value',
      render: (val, record) => (
        <div className="flex items-center gap-1.5 font-mono text-slate-700">
          {val}
          <span className="text-slate-500 text-xs hidden lg:inline">({record.priceType === 'Yield' ? 'Y' : 'P'})</span>
        </div>
      )
    },
    {
      title: '结算',
      dataIndex: 'settlement',
      key: 'settlement',
      render: (text) => <Tag className="bg-slate-50 border-none text-slate-600">{text}</Tag>
    },
    {
      title: '状态 / 响应',
      key: 'status',
      render: (_, record) => {
        if (record.status === 'Pending') {
          return (
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
              </span>
              <span className="text-yellow-500 text-sm">寻价中</span>
              <span className="text-slate-500 text-xs font-mono ml-2">[{record.responses}/{record.totalMakers}]</span>
            </div>
          );
        }
        if (record.status === 'Replied') {
          return (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-400" />
              <span className="text-sky-400 text-sm font-medium">收到报价</span>
              <Tag className="ml-1 bg-sky-500/20 text-sky-300 border-none font-bold rounded-full px-2 shadow-[0_0_8px_rgba(14,165,233,0.3)]">
                {record.responses} 份
              </Tag>
            </div>
          );
        }
        if (record.status === 'Done') {
          return (
            <div className="flex items-center gap-1.5 text-green-500">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm">已成交</span>
            </div>
          );
        }
        return <span className="text-slate-500">已过期</span>;
      }
    },
    {
      title: '倒计时',
      key: 'timer',
      width: 140,
      render: (_, record) => {
        if (!record.timeRemaining || ['Done', 'Expired'].includes(record.status)) return <span className="text-slate-600">-</span>;
        
        const percent = (record.timeRemaining / 300) * 100; // Assuming 5m max
        const isUrgent = record.timeRemaining < 60;
        
        return (
          <div className="flex items-center gap-2 w-full">
            <Progress 
              percent={percent} 
              showInfo={false} 
              size="small" 
              strokeColor={isUrgent ? '#ef4444' : '#0ea5e9'}
              railColor="#e2e8f0"
              className="w-16 flex-shrink-0"
            />
            <span className={`font-mono text-xs w-12 ${isUrgent ? 'text-red-400 animate-pulse' : 'text-slate-600'}`}>
              {Math.floor(record.timeRemaining / 60)}:{(record.timeRemaining % 60).toString().padStart(2, '0')}
            </span>
          </div>
        );
      }
    },
    {
      title: '操作',
      key: 'action',
      align: 'right',
      render: (_, record) => {
        if (record.status === 'Replied') {
          return (
            <Button size="small" type="primary" className="bg-sky-600 hover:bg-sky-500 border-none" icon={<ArrowRight size={14} />}>
              对比报价
            </Button>
          );
        }
        if (record.status === 'Pending') {
          return (
            <Button size="small" danger ghost className="border-red-500/50 hover:bg-red-500/10 hover:border-red-500">
              撤回
            </Button>
          );
        }
        return <Button size="small" type="text" className="text-slate-600 hover:text-sky-400">详情</Button>;
      }
    }
  ];

  return (
    <Table 
      columns={columns} 
      dataSource={mockData} 
      pagination={false}
      rowClassName="hover:bg-slate-50/50 cursor-pointer transition-colors"
      className="custom-light-table border-t border-slate-200"
      size="middle"
    />
  );
}
