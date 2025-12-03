import { Button, Form } from "antd"
import { TokenSelect } from "./TokenSelect"
import { useAppDispatch } from "../api/hooks"
import { setToken } from "../entities/tokenSlice"

export const TokenForm = () => {
    const dispatch = useAppDispatch()

    const [form] = Form.useForm()
    const onFinish = (value: {token: string}) => {
        dispatch(setToken(value.token))
    }
    return (
        <Form form={form} name="token" onFinish={onFinish} layout="vertical">
            <TokenSelect/>
            <Form.Item>
                <Button type="primary" htmlType="submit">Продолжить</Button>
            </Form.Item>
        </Form>
    )
}