import axios from "axios"
import logger from "../utils/logger.js"

const mbtaApi = axios.create({
    baseURL: process.env.MBTA_BASE_URL,
    headers: {
        "x-api-key": process.env.MBTA_API_KEY,
    },
})

export const getRoutes = async (type = null) => {
    try {
        const params = type ? { "filter[type]": type } : {}
        const response = await mbtaApi.get("/routes", { params })
        return response.data
    } catch (error) {
        logger.error("MBTA API Error (getRoutes):", error.message)
        throw new Error("Failed to fetch routes")
    }
}

export const getPredictions = async (stopId, routeId = null) => {
    try {
        const params = {
            "filter[stop]": stopId,
        }
        if (routeId) {
            params["filter[route]"] = routeId
        }
        const response = await mbtaApi.get("/predictions", { params })
        return response.data
    } catch (error) {
        logger.error("MBTA API Error (getPredictions):", error.message)
        throw new Error("Failed to fetch predictions")
    }
}

export const getAlerts = async (routeId = null) => {
    try {
        const params = routeId ? { "filter[route]": routeId } : {}
        const response = await mbtaApi.get("/alerts", { params })
        return response.data
    } catch (error) {
        logger.error("MBTA API Error (getAlerts):", error.message)
        throw new Error("Failed to fetch alerts")
    }
}

export const getStops = async (routeId) => {
  try {
    const response = await mbtaApi.get("/stops", {
      params: { "filter[route]": routeId },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      logger.error("MBTA API Error (getStops):", {
        status: error.response.status,
        data: error.response.data,
      });
    } else if (error.request) {
      logger.error("MBTA API Error (getStops): No response received", error.request);
    } else {
      logger.error("MBTA API Error (getStops):", error.message);
    }
    throw new Error("Failed to fetch stops");
  }
};
