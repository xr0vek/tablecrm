import { Form, Button, Space } from 'antd';
import { ContragentsSelect } from './ContragentsSelect';
import { WarehouseSelect } from './WarehouseSelect';
import { PboxeSelect } from './PboxeSelect';
import { OrganizationSelect } from './OrganizationSelect';
import { PriceTypeSelect } from './PriceTypeSelect';
import { NomenclatureSelect } from './NomenclatureSelect';
import { useMutation } from '@tanstack/react-query';
import { mutateRequest } from '../api/api';
import { queryClient } from '../api/queryClient';
import type { MutateData, Nomenclature, Value } from '../api/models';



export const OrderForm = () => {
    const {mutate} = useMutation({
        mutationFn: (requestData: MutateData) => mutateRequest(requestData)
    }, queryClient)

    const [form] = Form.useForm()
    const onFinish = (value: Value) => {  
        const nomenclature : Nomenclature = JSON.parse(value.nomenclature)
        const mutateData: MutateData = [{
            priority: 0,
            dated: Date.now(),
            operation:"Заказ",
            tax_included:true,
            tax_active:true,
            goods: nomenclature,
            settings: {
            },
            loyality_card_id: 55394,
            warehouse: value.warehouse,
            contragent: value.contragent,
            paybox: value.pboxes,
            organization: value.organization,
            status: false,
            paid_rubles: 1,
            paid_lt: 0
        }]
        mutate(mutateData)
    }
   
    return (
        <Form onFinish={onFinish} form={form} name="orderForm" layout='vertical'>
            <ContragentsSelect/>
            <WarehouseSelect/>
            <PboxeSelect/>
            <OrganizationSelect/>
            <PriceTypeSelect/>
            <NomenclatureSelect/>
            <Form.Item>
                <Space>
                    <Button type="primary" htmlType="submit">
                        Создать продажу
                    </Button>
                </Space>
            </Form.Item>
            <Form.Item>
                <Button type='default'>
                    Создать и провести
                </Button>
            </Form.Item>
         </Form>
    )
}