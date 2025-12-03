import { Form, Input } from "antd"

export const TokenSelect = () => {
    return <Form.Item name="token" label="Токен" rules={[{required: true, message: 'Введите токен'}]}>
        <Input placeholder="Токен"/>
    </Form.Item>
}