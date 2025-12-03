import { useQuery } from "@tanstack/react-query";
import { Form, Select } from "antd";
import { queryClient } from "../api/queryClient";
import type {  fetchError, fetchOrganozations } from "../api/models";
import { fetchOrganizations } from "../api/api";
import { useAppSelector } from "../api/hooks";
import { selectToken } from "../entities/tokenSlice";

export const OrganizationSelect = () => {
    const token = useAppSelector(selectToken)
    
    const {isSuccess, data, error} = useQuery<fetchOrganozations, fetchError>({
        queryKey: ['organization'],
        queryFn:() => fetchOrganizations(token.value)
        }, queryClient)  

    return <Form.Item name="organization" label="Организации" rules={[{required: true, message: 'Введите организацию'}]}>
        <Select>
           {isSuccess ? data.result.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                    {item.full_name}
                </Select.Option>
           )) : <Select.Option value="" disables>
            {error?.message}
           </Select.Option> }                 
        </Select>
    </Form.Item>
}