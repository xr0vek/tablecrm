import { useQuery } from "@tanstack/react-query";
import { Form, Select } from "antd";
import { queryClient } from "../api/queryClient";
import {  fetchPriceTypes } from "../api/api";
import type { fetchError, FetchPriceTypes } from "../api/models";
import { useAppSelector } from "../api/hooks";
import { selectToken } from "../entities/tokenSlice";

export const PriceTypeSelect = () => {
    const token = useAppSelector(selectToken)
    
    const {isSuccess, data, error} = useQuery<FetchPriceTypes, fetchError>({
        queryKey: ['pricetype'],
        queryFn:() => fetchPriceTypes(token.value)
        }, queryClient)  

    return <Form.Item name="pryseType" label="Типы цен" rules={[{required: true, message: 'Введите тип цены'}]}>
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