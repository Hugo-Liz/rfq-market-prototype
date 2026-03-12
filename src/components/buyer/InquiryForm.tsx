'use client';

import React from 'react';
import { Drawer, Form, Input, Select, InputNumber, Button, Switch, Radio, Divider, Typography } from 'antd';
import { Send, Clock, ShieldAlert, Globe } from 'lucide-react';

const { Text } = Typography;
const { Option } = Select;

interface InquiryFormProps {
  visible: boolean;
  onClose: () => void;
}

export default function InquiryForm({ visible, onClose }: InquiryFormProps) {
  const [form] = Form.useForm();

  const handleFinish = (values: Record<string, unknown>) => {
    console.log('Sending inquiry:', values);
    // Simulate API call
    setTimeout(() => {
      onClose();
      form.resetFields();
    }, 500);
  };

  return (
    <Drawer
      title={
        <div className="flex bg-white items-center justify-between text-slate-900">
          <span className="text-lg font-bold tracking-wide">发起新询价 (New RFQ)</span>
          <span className="px-2 py-0.5 rounded text-xs bg-sky-500/20 text-sky-400 border border-sky-500/30 mr-8">
            匿名模式 (Anonymous)
          </span>
        </div>
      }
      placement="right"
      size="large"
      onClose={onClose}
      open={visible}
      styles={{
        header: { backgroundColor: '#f1f5f9', borderBottom: '1px solid #e2e8f0' },
        body: { backgroundColor: '#f1f5f9', padding: '24px' },
        footer: { backgroundColor: '#f1f5f9', borderTop: '1px solid #e2e8f0' },
        mask: { backgroundColor: 'rgba(2, 6, 23, 0.7)' }
      }}
      closeIcon={<span className="text-slate-600 hover:text-slate-900 transition-colors text-xl">×</span>}
      footer={
        <div className="flex justify-between items-center px-4 py-2">
          <div className="text-slate-600 text-xs flex items-center gap-1.5">
            <ShieldAlert size={14} className="text-yellow-500" />
            <Text className="text-slate-600">将推送至 12 家活跃香港做市商</Text>
          </div>
          <div className="flex gap-2">
            <Button onClick={onClose} className="bg-transparent border-slate-400 text-slate-700 hover:text-slate-900 hover:border-slate-500">
              取消 (Cancel)
            </Button>
            <Button 
              type="primary" 
              onClick={() => form.submit()} 
              icon={<Send size={16} />}
              className="bg-sky-600 hover:bg-sky-500 border-none shadow-[0_0_15px_rgba(14,165,233,0.4)] px-6"
            >
              发送询价 (Send RFQ)
            </Button>
          </div>
        </div>
      }
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ direction: 'buy', settlement: 'T+2', validity: '10m', isAnonymous: true, priceType: 'yield' }}
        className="[&_.ant-form-item-label_label]:text-slate-700 [&_.ant-form-item-label_label]:font-medium"
      >
        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="bond" label="券种代买/名称 (Bond)" rules={[{ required: true }]}>
            <Select 
              showSearch 
              placeholder="搜索 e.g. 04245.HK"
              className="[&_.ant-select-selector]:bg-slate-50 [&_.ant-select-selector]:border-slate-300 h-10"
              dropdownStyle={{ backgroundColor: '#e2e8f0', color: '#f1f5f9' }}
            >
              <Option value="04245.HK">04245.HK - HKSAR 2.500% 2026</Option>
              <Option value="02823.HK">02823.HK - iShares A50 ETF</Option>
            </Select>
          </Form.Item>

          <Form.Item name="direction" label="方向 (Direction)">
            <Radio.Group className="w-full flex [&_.ant-radio-button-wrapper]:flex-1 [&_.ant-radio-button-wrapper]:text-center">
              <Radio.Button value="buy" className="ant-radio-button-checked:bg-green-600/20 ant-radio-button-checked:border-green-500 ant-radio-button-checked:text-green-400 !bg-slate-50 !border-slate-300 !text-slate-600 hover:!text-green-400 font-bold transition-all">Buy (买入)</Radio.Button>
              <Radio.Button value="sell" className="ant-radio-button-checked:bg-red-600/20 ant-radio-button-checked:border-red-500 ant-radio-button-checked:text-red-400 !bg-slate-50 !border-slate-300 !text-slate-600 hover:!text-red-400 font-bold transition-all">Sell (卖出)</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-2">
          <Form.Item name="volume" label="交易量 (Volume - 万券/份)" rules={[{ required: true }]}>
            <InputNumber 
              className="w-full bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500" 
              placeholder="e.g. 5,000"
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value?.replace(/\$\s?|(,*)/g, '') as unknown as number}
            />
          </Form.Item>

          <Form.Item label="意向价格 (Target Price)">
            <Input.Group compact className="flex">
              <Form.Item name="priceType" noStyle>
                <Select className="w-24 [&_.ant-select-selector]:bg-slate-50 [&_.ant-select-selector]:border-slate-300 border-r-0">
                  <Option value="yield">收益率</Option>
                  <Option value="clean">净价</Option>
                </Select>
              </Form.Item>
              <Form.Item name="priceValue" noStyle>
                <Input 
                  className="w-full bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500" 
                  placeholder="如 BMK + 15bp" 
                />
              </Form.Item>
            </Input.Group>
          </Form.Item>
        </div>

        <Divider className="border-slate-200 my-4" />

        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="settlement" label="结算周期 (Settlement)">
            <Select className="[&_.ant-select-selector]:bg-slate-50 [&_.ant-select-selector]:border-slate-300">
              <Option value="T+0">T+0 (当日结算)</Option>
              <Option value="T+1">T+1 (次日结算)</Option>
              <Option value="T+2">T+2 (标准结算)</Option>
            </Select>
          </Form.Item>

          <Form.Item name="validity" label="有效期 (Validity)">
            <Select 
              className="[&_.ant-select-selector]:bg-slate-50 [&_.ant-select-selector]:border-slate-300"
              suffixIcon={<Clock className="text-slate-600 w-4 h-4" />}
            >
              <Option value="30s">30 秒 (30 Secs)</Option>
              <Option value="1m">1 分钟 (1 Min)</Option>
              <Option value="5m">5 分钟 (5 Mins)</Option>
              <Option value="30m">30 分钟 (30 Mins)</Option>
            </Select>
          </Form.Item>
        </div>

        <Form.Item name="clearance" label="清算方式 (Clearance Method)">
          <Radio.Group className="text-slate-700">
            <Radio value="net" className="text-slate-700">多边净额清算</Radio>
            <Radio value="gross" className="text-slate-700">全额清算 (DVP)</Radio>
          </Radio.Group>
        </Form.Item>

        <Divider className="border-slate-200 my-4" />

        <div className="flex items-center justify-between bg-slate-50/50 p-4 rounded-lg border border-slate-300/50">
          <div className="flex flex-col">
            <span className="text-slate-800 font-medium flex items-center gap-2">
              <Globe size={16} className="text-sky-400" /> 
              匿名询价 (Anonymous Mode)
            </span>
            <span className="text-slate-500 text-xs mt-1">
              开启后，做市商将仅看到您的机构评级，无法看到您的真实身份。
            </span>
          </div>
          <Form.Item name="isAnonymous" valuePropName="checked" className="mb-0">
            <Switch className="bg-slate-200 [&.ant-switch-checked]:bg-sky-500" />
          </Form.Item>
        </div>

        <Form.Item name="remarks" label="备注 (Remarks)" className="mt-4">
          <Input.TextArea 
            rows={3} 
            className="bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500 hover:border-sky-500 focus:border-sky-500"
            placeholder="结算要求、券源偏好等（如：不可交割特定批次债券）"
          />
        </Form.Item>

      </Form>
    </Drawer>
  );
}
