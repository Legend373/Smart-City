import axios from "axios"
import logger from "../utils/logger.js"

const eventbriteApi = axios.create({
    baseURL: process.env.EVENTBRITE_BASE_URL,
    headers: {
        Authorization: `Bearer ${process.env.EVENTBRITE_API_KEY}`,
    },
})

export const searchEvents = async (query, location) => {
    try {
        const response = await eventbriteApi.get("/events/search/", {
            params: {
                q: query,
                "location.address": location,
                expand: "venue,organizer",
            },
        })
        return response.data
    } catch (error) {
        logger.error("Eventbrite API Error (searchEvents):", error.message)
        throw new Error("Failed to search events")
    }
}

export const getEvent = async (eventId) => {
    try {
        const response = await eventbriteApi.get(`/events/${eventId}/`, {
            params: {
                expand: "venue,organizer,ticket_classes",
            },
        })
        return response.data
    } catch (error) {
        logger.error("Eventbrite API Error (getEvent):", error.message)
        throw new Error("Failed to fetch event")
    }
}

export const getEventsByCategory = async (categoryId, location) => {
    try {
        const response = await eventbriteApi.get("/events/search/", {
            params: {
                categories: categoryId,
                "location.address": location,
                expand: "venue,organizer",
            },
        })
        return response.data
    } catch (error) {
        logger.error("Eventbrite API Error (getEventsByCategory):", error.message)
        throw new Error("Failed to fetch events by category")
    }
}
