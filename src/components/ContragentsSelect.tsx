import { useQuery } from "@tanstack/react-query";
import { Form, Select } from "antd";
import { queryClient } from "../api/queryClient";
import { fetchContragents } from "../api/api";
import type { FetchContragents, fetchError } from "../api/models";
import { useAppSelector } from "../api/hooks";
import { selectToken } from "../entities/tokenSlice";

export const ContragentsSelect = () => {
    const token = useAppSelector(selectToken)
    
    const {isSuccess, data, error} = useQuery<FetchContragents, fetchError>({
        queryKey: ['contragents'],
        queryFn: () => fetchContragents(token.value)
        }, queryClient)  

    return <Form.Item name="contragent" label="Клиент" rules={[{required: true, message: 'Введите клиента'}]}>
        <Select showSearch optionFilterProp="children" filterOption={(input, option) => {
                    if (!option?.children) return false;
                    return option.children
                        .toString()
                        .toLowerCase()
                        .includes(input.toLowerCase());
                }}>
           {isSuccess ? data.result.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                    {item.phone} {item.name}
                </Select.Option>
           )) : <Select.Option value="" disables>
            {error?.message}
           </Select.Option> }                 
        </Select>
    </Form.Item>
}