import { Form, Input } from "antd"

export const TokenSelect = () => {
    return <Form.Item name="token" label="Токен">
        <Input placeholder="Токен"/>
    </Form.Item>
}