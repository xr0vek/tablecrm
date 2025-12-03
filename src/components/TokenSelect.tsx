import { Form, Input } from "antd"
import { useAppDispatch } from "../api/hooks"
import { setToken } from "../entities/tokenSlice"

export const TokenSelect = () => {
    const dispatch = useAppDispatch()
    return <Form.Item name="token" label="Токен" initialValue={'af1874616430e04cfd4bce30035789907e899fc7c3a1a4bb27254828ff304a77'}>
        <Input placeholder="Токен" onChange={(e) => {
            if (e.target.value === '') {
                dispatch(setToken(''))
            }
        }}/>
    </Form.Item>
}