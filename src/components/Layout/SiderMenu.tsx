// src/components/Layout/SiderMenu.tsx
import { Menu } from 'antd';
import {
  HomeOutlined,
  SettingOutlined,
  ExperimentOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLayout } from '../../context/LayoutContext';

const items = [
  { key: '/home', icon: <HomeOutlined />, label: '系统首页' },
  { key: '/hotel', icon: <SettingOutlined />, label: '酒店设定' },
  { key: '/test', icon: <ExperimentOutlined />, label: '测试专用',childre:[
    { key: '/hotel', icon: <SettingOutlined />, label: '酒店设定' },
  ] 
},
];

export default function SiderMenu() {
  const { collapsed } = useLayout();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          height: 64,
          background: '#001529',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 18,
          fontWeight: 'bold',
        }}
      >
        {collapsed ? 'AD' : 'Ant Design Pro'}
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={items.map(item => ({
          ...item,
          onClick: () => navigate(item.key),
        }))}
      />
    </div>
  );
}