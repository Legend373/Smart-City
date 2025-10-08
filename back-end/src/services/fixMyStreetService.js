import axios from "axios"
import logger from "../utils/logger.js"

const open311Api = axios.create({
    baseURL: process.env.OPEN311_BASE_URL,
    params: {
        api_key: process.env.OPEN311_API_KEY,
    },
})

export const submitServiceRequest = async (requestData) => {
    try {
        const response = await open311Api.post("/requests.json", {
            service_code: requestData.serviceCode,
            description: requestData.description,
            lat: requestData.latitude,
            long: requestData.longitude,
            address_string: requestData.address,
            email: requestData.email,
            first_name: requestData.firstName,
            last_name: requestData.lastName,
            phone: requestData.phone,
            media_url: requestData.mediaUrl,
        })
        return response.data
    } catch (error) {
        logger.error("Open311 API Error (submitServiceRequest):", error.message)
        throw new Error("Failed to submit service request")
    }
}

export const getServiceRequest = async (serviceRequestId) => {
    try {
        const response = await open311Api.get(`/requests/${serviceRequestId}.json`)
        return response.data
    } catch (error) {
        logger.error("Open311 API Error (getServiceRequest):", error.message)
        throw new Error("Failed to fetch service request")
    }
}

export const getServiceList = async () => {
    try {
        const response = await open311Api.get("/services.json")
        return response.data
    } catch (error) {
        logger.error("Open311 API Error (getServiceList):", error.message)
        throw new Error("Failed to fetch service list")
    }
}

export const getServiceRequests = async (params = {}) => {
    try {
        const response = await open311Api.get("/requests.json", { params })
        return response.data
    } catch (error) {
        logger.error("Open311 API Error (getServiceRequests):", error.message)
        throw new Error("Failed to fetch service requests")
    }
}
