'use client';

import React from 'react';
import { Form, Input, Select, InputNumber, Button, Switch, Divider } from 'antd';
import { Send, CheckCircle2, ShieldX } from 'lucide-react';

interface QuoteFormProps {
  inquiryId: string;
  onClose: () => void;
}

const { Option } = Select;

export default function QuoteForm({ inquiryId, onClose }: QuoteFormProps) {
  const [form] = Form.useForm();

  const handleFinish = (values: Record<string, unknown>) => {
    console.log('Submitting quote for', inquiryId, ':', values);
    onClose();
  };

  return (
    <div className="w-full h-full flex flex-col p-2">
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
        <div>
           <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
             提供报价 (Submit Quote)
           </h2>
           <p className="text-slate-500 text-xs mt-1 font-mono">
             回复询价 ID: <span className="text-sky-400 font-bold">{inquiryId}</span> | 券码: 04245.HK
           </p>
        </div>
        <div className="flex flex-col items-end text-xs">
           <span className="text-slate-600">对手方: <span className="text-sky-400 font-medium">机构 A - 匿名</span></span>
           <span className="text-slate-500 mt-1">剩余时长: <span className="text-red-400 font-mono font-bold animate-pulse">00:45</span></span>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ volume: 5000, priceType: 'yield', isPartial: true }}
        className="flex-1 overflow-y-auto pr-2 [&_.ant-form-item-label_label]:text-slate-600 [&_.ant-form-item-label_label]:font-medium [&_.ant-form-item]:mb-4"
      >
        <div className="bg-slate-50/30 p-4 rounded-lg border border-slate-300/50 mb-6">
           <div className="flex justify-between text-sm mb-2">
             <span className="text-slate-600">买方意向:</span>
             <span className="text-green-400 font-bold">买入 (Buy) 5,000 万</span>
           </div>
           <div className="flex justify-between text-sm">
             <span className="text-slate-600">意向价格:</span>
             <span className="text-slate-800 font-mono">BMK + 15bp</span>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="price" label="我的报价 (My Price)" rules={[{ required: true }]}>
            <Input.Group compact className="flex">
              <Form.Item name="priceType" noStyle>
                <Select className="w-24 [&_.ant-select-selector]:bg-slate-50 [&_.ant-select-selector]:border-slate-300 border-r-0">
                  <Option value="yield">收益率</Option>
                  <Option value="clean">净价</Option>
                </Select>
              </Form.Item>
              <Form.Item name="priceValue" noStyle rules={[{ required: true }]}>
                <Input 
                  className="w-full bg-slate-50 border-slate-300 text-slate-900 font-mono focus:border-sky-500" 
                  placeholder="如: 2.85%" 
                />
              </Form.Item>
            </Input.Group>
          </Form.Item>

          <Form.Item name="volume" label="可成交量 (Available Vol)" rules={[{ required: true }]}>
            <InputNumber 
              className="w-full bg-slate-50 border-slate-300 text-slate-900 font-mono" 
              placeholder="5,000"
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value?.replace(/\$\s?|(,*)/g, '') as unknown as number}
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <Form.Item name="validity" label="报价有效期 (Validity)">
             <Select className="[&_.ant-select-selector]:bg-slate-50 [&_.ant-select-selector]:border-slate-300 text-slate-800">
               <Option value="10s">10 秒 (10s)</Option>
               <Option value="30s">30 秒 (30s) - 同步询价</Option>
               <Option value="1m">1 分钟 (1m)</Option>
             </Select>
           </Form.Item>

           <Form.Item name="settlementCheck" label="合规结算校验 (Settlement)">
              <div className="h-8 flex items-center bg-green-500/10 border border-green-500/20 px-3 rounded text-green-400 text-sm">
                 <CheckCircle2 size={14} className="mr-1.5" />
                 T+2 符合监管要求
              </div>
           </Form.Item>
        </div>

        <Divider className="border-slate-200 my-2" />

        <div className="flex items-center justify-between py-2">
          <span className="text-slate-700">允许买方部分成交 (Allow Partial)</span>
          <Form.Item name="isPartial" valuePropName="checked" className="mb-0">
            <Switch className="bg-slate-200 [&.ant-switch-checked]:bg-sky-500" />
          </Form.Item>
        </div>
        
        <Form.Item name="remarks" label="备注说明 (Remarks)" className="mt-2">
          <Input 
            className="bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500"
            placeholder="如: 仅限 CCASS 交割..."
          />
        </Form.Item>

      </Form>

      <div className="mt-auto pt-4 border-t border-slate-200 flex justify-between gap-3">
         <Button 
            className="flex-1 bg-transparent border-red-500/50 text-red-400 hover:text-red-300 hover:border-red-400 hover:bg-red-500/10"
            icon={<ShieldX size={16} />}
         >
            拒绝回复 (Reject)
         </Button>
         <Button 
            type="primary" 
            onClick={() => form.submit()} 
            className="flex-1 bg-sky-600 hover:bg-sky-500 border-none font-bold text-base h-10 shadow-[0_0_15px_rgba(14,165,233,0.3)]"
            icon={<Send size={16}/>}
         >
            提交报价 (Quote)
         </Button>
      </div>
    </div>
  );
}
