import { api } from "./axiosConfig"
import type { MutateData } from "./models"

export const fetchContragents = async (token: string) => {
    try {
        const response = await api.get(`contragents/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchWarehouses = async (token: string) => {
    try {
        const response = await api.get(`warehouses/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchPboxes = async (token: string) => {
    try {
        const response = await api.get(`payboxes/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchOrganizations = async (token: string) => {
    try {
        const response = await api.get(`organizations/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchPriceTypes = async (token: string) => {
    try {
        const response = await api.get(`price_types/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const fetchNomenclature = async (token: string) => {
    try {
        const response = await api.get(`nomenclature/?token=${token}`)
        return response.data
    } catch(err) {
        console.log(err)
    }
}

export const mutateRequest = async (data: MutateData, token: string) => {
    try {
        const response = await api.post(`docs_sales/?token=${token}`, data)
        return response.data
    } catch(err) {
        console.log(err)
    }
}
