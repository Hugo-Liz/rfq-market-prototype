'use client';

import React from 'react';
import { ConfigProvider, theme } from 'antd';
import type { ThemeConfig } from 'antd';

const lightTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimary: '#0ea5e9', // Tailwind sky-500
    colorInfo: '#0ea5e9',
    colorSuccess: '#22c55e', // Tailwind green-500
    colorWarning: '#eab308', // Tailwind yellow-500
    colorError: '#ef4444', // Tailwind red-500
    colorBgBase: '#f8fafc',
    colorBgContainer: '#ffffff',
    colorBgElevated: '#ffffff',
    colorTextBase: '#0f172a', // slate-900
    wireframe: false,
    borderRadius: 6,
  },
  components: {
    Table: {
      colorBgContainer: '#ffffff',
      colorTextHeading: '#475569', // slate-600
      colorBorderSecondary: '#e2e8f0', // slate-200
    },
    Menu: {
      colorBgContainer: '#ffffff',
      itemHoverBg: '#f1f5f9', // slate-100
      itemSelectedBg: '#e0f2fe', // sky-100
      itemSelectedColor: '#0ea5e9',
    },
  },
};

export default function AntdThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConfigProvider theme={lightTheme}>
      {children}
    </ConfigProvider>
  );
}
