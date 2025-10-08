import axios from "axios"
import logger from "../utils/logger.js"

const greenButtonApi = axios.create({
    baseURL: process.env.GREEN_BUTTON_BASE_URL,
    headers: {
        Authorization: `Bearer ${process.env.GREEN_BUTTON_API_KEY}`,
    },
})

export const getUsageData = async (accountId, startDate, endDate) => {
    try {
        const response = await greenButtonApi.get(`/accounts/${accountId}/usage`, {
            params: {
                start: startDate,
                end: endDate,
            },
        })
        return response.data
    } catch (error) {
        logger.error("Green Button API Error (getUsageData):", error.message)
        throw new Error("Failed to fetch usage data")
    }
}

export const getBillingData = async (accountId) => {
    try {
        const response = await greenButtonApi.get(`/accounts/${accountId}/billing`)
        return response.data
    } catch (error) {
        logger.error("Green Button API Error (getBillingData):", error.message)
        throw new Error("Failed to fetch billing data")
    }
}

export const getAccountInfo = async (accountId) => {
    try {
        const response = await greenButtonApi.get(`/accounts/${accountId}`)
        return response.data
    } catch (error) {
        logger.error("Green Button API Error (getAccountInfo):", error.message)
        throw new Error("Failed to fetch account info")
    }
}
