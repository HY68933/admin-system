import { Card, Form, Input, Button } from 'antd';

export default function HotelSettings() {
  return (
    <Card title="酒店设定">
      <Form layout="vertical">
        <Form.Item label="酒店名称">
          <Input placeholder="请输入酒店名称" />
        </Form.Item>
        <Form.Item label="地址">
          <Input.TextArea rows={3} placeholder="请输入地址" />
        </Form.Item>
        <Form.Item>
          <Button type="primary">保存设置</Button>
        </Form.Item>
      </Form>
    </Card>
  );
}