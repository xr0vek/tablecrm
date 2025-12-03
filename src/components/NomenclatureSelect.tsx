import { useQuery } from "@tanstack/react-query";
import { Form, Select } from "antd";
import { queryClient } from "../api/queryClient";
import type {  fetchError, FetchNomenclature } from "../api/models";
import { fetchNomenclature } from "../api/api";
import { useAppSelector } from "../api/hooks";
import { selectToken } from "../entities/tokenSlice";

export const NomenclatureSelect = () => {
    const token = useAppSelector(selectToken)
    
    const {isSuccess, data, error} = useQuery<FetchNomenclature, fetchError>({
        queryKey: ['nomenclature'],
        queryFn:() => fetchNomenclature(token.value)
        }, queryClient)  

    return <Form.Item name="nomenclature" label="Товары" rules={[{required: true, message: 'Введите товар'}]}>
        <Select>
           {isSuccess ? data.result.map((item) => (
                <Select.Option key={item.id} value={JSON.stringify([{
                    price: 0,
                    quantity: 1,
                    unit: 116,
                    discount: 0,
                    sum_discounted: 0,
                    nomenclature: item.id
                }])}>
                    {item.name}
                </Select.Option>
           )) : <Select.Option value="" disables>
            {error?.message}
           </Select.Option> }                 
        </Select>
    </Form.Item>
}