import { Card, Typography } from 'antd';
import React from 'react';

const { Title } = Typography;

export default function HomePage() {
  return (
    <Card>
      <Title level={2}>欢迎使用 Ant Design Pro 管理系统</Title>
      <p>当前页面：系统首页</p>
      <p>React 版本：{React.version}</p>
    </Card>
  );
}