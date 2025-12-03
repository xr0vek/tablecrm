import { useQuery } from "@tanstack/react-query";
import { Form, Select } from "antd";
import { queryClient } from "../api/queryClient";
import type {  fetchError, FetchPboxes } from "../api/models";
import { fetchPboxes } from "../api/api";

export const PboxeSelect = () => {
    const {isSuccess, data, error} = useQuery<FetchPboxes, fetchError>({
        queryKey: ['pboxes'],
        queryFn: fetchPboxes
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