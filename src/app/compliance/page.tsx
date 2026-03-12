'use client';

import React from 'react';
import { Card, Table, Tag, Progress, Switch, Row, Col, Divider, Alert } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ShieldAlert, Fingerprint, ActivitySquare, Ban } from 'lucide-react';

interface AuditLog {
  id: string;
  time: string;
  user: string;
  action: string;
  target: string;
  status: 'Pass' | 'Blocked' | 'Warning';
}

const auditData: AuditLog[] = [
  { id: 'AL-001', time: '13:05:22', user: 'trader_hk01', action: '报价超限提交', target: '04245.HK', status: 'Blocked' },
  { id: 'AL-002', time: '12:45:10', user: 'system_auto', action: 'CCASS 资金清算', target: 'SETL-7A8B', status: 'Pass' },
  { id: 'AL-003', time: '11:20:00', user: 'admin_root', action: '修改交易对手信用等级', target: '机构 B', status: 'Warning' },
  { id: 'AL-004', time: '09:15:30', user: 'trader_hk02', action: '提交大额询价双签', target: 'USDC 10M', status: 'Pass' },
];

export default function ComplianceDashboard() {
  const columns: ColumnsType<AuditLog> = [
    { title: '规则命中标号', dataIndex: 'id', key: 'id', render: text => <span className="font-mono text-slate-500">{text}</span> },
    { title: '时间戳', dataIndex: 'time', key: 'time', render: text => <span className="font-mono">{text}</span> },
    { title: '操作用户', dataIndex: 'user', key: 'user' },
    { title: '动作组', dataIndex: 'action', key: 'action', render: text => <span className="font-bold text-slate-700">{text}</span> },
    { title: '操作对象', dataIndex: 'target', key: 'target', render: text => <span className="font-mono bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{text}</span> },
    { 
      title: '审计判定', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => {
        if (status === 'Pass') return <Tag color="success" className="border-none font-bold">合规 (Pass)</Tag>;
        if (status === 'Warning') return <Tag color="warning" className="border-none font-bold">警告 (Warning)</Tag>;
        return <Tag color="error" className="border-none font-bold flex items-center w-max"><Ban size={12} className="mr-1"/> 阻断 (Blocked)</Tag>;
      }
    }
  ];

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
          合规与风控核心 (Compliance & Risk Engine)
        </h1>
        <div className="text-xs bg-slate-100 text-slate-500 px-3 py-1.5 rounded-full border border-slate-200 flex items-center gap-2">
          <Fingerprint size={14} className="text-sky-500" />
          SFC (香港证监会) 数据驻留合规引擎已启动
        </div>
      </div>

      <Alert
        message={<span className="font-bold">今日交易限额预警</span>}
        description="系统检测到「机构 B」的当日可用信用敞口占用率已达 85%，单笔报价允许最大规模系统已自动削减 20%。"
        type="warning"
        showIcon
        icon={<ShieldAlert className="mt-1" />}
        className="border-yellow-200 bg-yellow-50 [&_.ant-alert-message]:text-yellow-800 [&_.ant-alert-description]:text-yellow-700"
      />

      {/* Control Panels */}
      <Row gutter={16}>
        <Col span={8}>
          <Card variant="borderless" className="bg-white border border-slate-200 shadow-sm h-48 flex flex-col justify-between">
            <h3 className="text-slate-700 font-bold mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
              <ActivitySquare size={16} className="text-sky-500" />
              全球交易敞口 (Trading Exposure)
            </h3>
            <div className="flex flex-col gap-1 mb-2 mt-4 text-xs font-bold text-slate-500 flex justify-between">
              <span>当前占用 (HKD 8.5 亿)</span>
              <span>单日额度上限 (HKD 10.0 亿)</span>
            </div>
            <Progress percent={85} status="active" strokeColor="#eab308" className="w-full" size={['100%', 12]} />
          </Card>
        </Col>

        <Col span={16}>
          <Card variant="borderless" className="bg-white border border-slate-200 shadow-sm h-48 relative overflow-hidden">
            <h3 className="text-slate-700 font-bold mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
              自动化风控策略熔断器 (Circuit Breakers)
            </h3>
            
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 pr-10">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">双签大额询价强制阻断 (&gt;$50M)</span>
                <Switch defaultChecked className="bg-slate-200 [&.ant-switch-checked]:bg-sky-500" />
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">匿名方实名制数据上报</span>
                <Switch defaultChecked className="bg-slate-200 [&.ant-switch-checked]:bg-sky-500" />
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">做市商极细价差异常检测</span>
                <Switch defaultChecked className="bg-slate-200 [&.ant-switch-checked]:bg-sky-500" />
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600 font-bold text-red-500">黑名单机构阻断网络访问</span>
                <Switch defaultChecked className="bg-slate-200 [&.ant-switch-checked]:bg-red-500" />
              </div>
            </div>

            {/* Background design */}
            <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none -mb-8 -mr-8">
               <ShieldAlert size={140} />
            </div>
          </Card>
        </Col>
      </Row>

      {/* Audit Logs */}
      <div className="flex-1 bg-white border border-slate-200 rounded-lg p-4 shadow-sm overflow-auto">
        <h3 className="text-slate-700 font-bold mb-4 flex items-center gap-2">
          实时安全审计日志 (Real-time Audit Trail)
        </h3>
        <Table 
            columns={columns} 
            dataSource={auditData} 
            pagination={false}
            rowClassName="hover:bg-slate-50 transition-colors"
            size="small"
        />
      </div>
    </div>
  );
}
