import { useQuery } from "@tanstack/react-query";
import { Form, Select } from "antd";
import { queryClient } from "../api/queryClient";
import type {  fetchError, FetchPboxes } from "../api/models";
import { fetchPboxes } from "../api/api";
import { useAppSelector } from "../api/hooks";
import { selectToken } from "../entities/tokenSlice";

export const PboxeSelect = () => {
    const token = useAppSelector(selectToken)
    
    const {isSuccess, data, error} = useQuery<FetchPboxes, fetchError>({
        queryKey: ['pboxes'],
        queryFn: () => fetchPboxes(token.value)
        }, queryClient)  

    return <Form.Item name="pboxes" label="Счета" rules={[{required: true, message: 'Введите счет'}]}>
        <Select>
           {isSuccess ? data.result.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                    {item.name}
                </Select.Option>
           )) : <Select.Option value="" disables>
            {error?.message}
           </Select.Option> }                 
        </Select>
    </Form.Item>
}