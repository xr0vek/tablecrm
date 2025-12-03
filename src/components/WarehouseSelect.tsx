import { useQuery } from "@tanstack/react-query";
import { Form, Select } from "antd";
import { queryClient } from "../api/queryClient";
import type { FetchContragents, fetchError } from "../api/models";
import { fetchWarehouses } from "../api/api";

export const WarehouseSelect = () => {
    const {isSuccess, data, error} = useQuery<FetchContragents, fetchError>({
        queryKey: ['warehouse'],
        queryFn: fetchWarehouses
        }, queryClient)  

    return <Form.Item name="warehouse" label="Склады" rules={[{required: true, message: 'Введите склад'}]}>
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