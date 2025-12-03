import { api } from "./axiosConfig"
import type { MutateData } from "./models"
import { token } from "./token"

export const fetchContragents = async () => {
    try {
        const response = await api.get(`contragents/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchWarehouses = async () => {
    try {
        const response = await api.get(`warehouses/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchPboxes = async () => {
    try {
        const response = await api.get(`payboxes/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchOrganizations = async () => {
    try {
        const response = await api.get(`organizations/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchPriceTypes = async () => {
    try {
        const response = await api.get(`price_types/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchNomenclature = async () => {
    try {
        const response = await api.get(`nomenclature/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const mutateRequest = async (data: MutateData) => {
    console.log(data)
    try {
        const response = await api.post(`docs_sales/?token=${token}`, data, {withCredentials: false})
        return response.data
    } catch(err) {
        console.log(err)
    }
}
