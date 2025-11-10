// src/components/Layout/index.tsx
import { Layout, theme } from 'antd';
import SiderMenu from './SiderMenu';
import Header from './Header';
import { Outlet } from 'react-router-dom';
import { useLayout } from '../../context/LayoutContext';


export default function AdminLayout() {
  const { collapsed, setCollapsed } = useLayout();
  const {
    token: { colorBgMask },
  } = theme.useToken();

  const siderWidth = collapsed ? 80 : 256;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout.Sider
        collapsed={collapsed}
        width={256}
        collapsedWidth={0}
        style={{
          background: '#001529',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 1000, // 高于遮罩
          transition: 'width 0.2s',
        }}
      >
        <SiderMenu />
      </Layout.Sider>
      {/* 遮罩层：只覆盖内容区 */}
      {!collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            position: 'fixed',
            top: 0,
            left: siderWidth, // 从菜单右侧开始
            right: 0,
            bottom: 0,
            background: colorBgMask,
            zIndex: 998, // 低于菜单，高于背景
            cursor: 'pointer',
            transition: 'all 0.3s',
          }}
        />
      )}

      {/* 主布局 */}
      <Layout style={{ marginLeft: siderWidth, transition: 'margin-left 0.2s' }}>
        <Header />
        <Outlet />
      </Layout>
    </Layout>
  );
}