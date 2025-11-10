// src/components/Layout/Header.tsx
import { Avatar, Dropdown, Space, Button } from 'antd';
import { DownOutlined, UserOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { useLayout } from '../../context/LayoutContext';

const items = [
  { key: '1', label: '个人中心' },
  { key: '2', label: '退出登录' },
];

export default function Header() {
  const { collapsed, toggleCollapsed } = useLayout();

  return (
    <div
      style={{
        height: 64,
        background: '#fff',
        padding: '0 24px',
        borderBottom: '1px solid #f0f0f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* 左侧折叠按钮 */}
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={toggleCollapsed}
        style={{ fontSize: 18 }}
      />

      {/* 右侧用户下拉 */}
      <Dropdown menu={{ items }} trigger={['click']}>
        <a onClick={(e) => e.preventDefault()} style={{ color: '#000' }}>
          <Space>
            <Avatar icon={<UserOutlined />} />
            Admin
            <DownOutlined />
          </Space>
        </a>
      </Dropdown>
    </div>
  );
}