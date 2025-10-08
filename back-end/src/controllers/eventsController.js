import Event from "../models/Event.js"
import { searchEvents, getEvent as getEventbriteEvent, getEventsByCategory } from "../services/eventbriteService.js"
import logger from "../utils/logger.js"

export const searchCityEvents = async (req, res) => {
    try {
        const { query, location, category } = req.query

        let events
        if (category) {
            events = await getEventsByCategory(category, location)
        } else {
            events = await searchEvents(query, location)
        }

        res.status(200).json({
            success: true,
            data: events,
        })
    } catch (error) {
        logger.error("Search events error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const getEventDetails = async (req, res) => {
    try {
        const { eventId } = req.params

        const event = await getEventbriteEvent(eventId)

        res.status(200).json({
            success: true,
            data: event,
        })
    } catch (error) {
        logger.error("Get event details error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const saveEvent = async (req, res) => {
    try {
        const userId = req.user.id
        const { eventId, status } = req.body

        // Check if event exists in database
        let event = await Event.findOne({ eventId })

        if (!event) {
            // Fetch event details from Eventbrite and save
            const eventDetails = await getEventbriteEvent(eventId)

            event = await Event.create({
                eventId,
                title: eventDetails.name.text,
                description: eventDetails.description.text,
                category: eventDetails.category_id,
                location: {
                    venue: eventDetails.venue?.name,
                    address: eventDetails.venue?.address?.localized_address_display,
                    latitude: eventDetails.venue?.latitude,
                    longitude: eventDetails.venue?.longitude,
                },
                startDate: eventDetails.start.utc,
                endDate: eventDetails.end.utc,
                organizer: {
                    name: eventDetails.organizer?.name,
                },
                ticketInfo: {
                    isFree: eventDetails.is_free,
                    url: eventDetails.url,
                },
                images: [eventDetails.logo?.url],
            })
        }

        // Add user to attendees
        const attendeeIndex = event.attendees.findIndex((a) => a.userId.toString() === userId)

        if (attendeeIndex > -1) {
            event.attendees[attendeeIndex].status = status
        } else {
            event.attendees.push({ userId, status })
        }

        await event.save()

        res.status(200).json({
            success: true,
            data: event,
        })
    } catch (error) {
        logger.error("Save event error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const getUserEvents = async (req, res) => {
    try {
        const userId = req.user.id
        const { status } = req.query

        const query = { "attendees.userId": userId }
        if (status) {
            query["attendees.status"] = status
        }

        const events = await Event.find(query).sort({ startDate: 1 })

        res.status(200).json({
            success: true,
            data: events,
        })
    } catch (error) {
        logger.error("Get user events error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const removeUserFromEvent = async (req, res) => {
    try {
        const userId = req.user.id
        const { eventId } = req.params

        const event = await Event.findOne({ eventId })

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found",
            })
        }

        event.attendees = event.attendees.filter((a) => a.userId.toString() !== userId)

        await event.save()

        res.status(200).json({
            success: true,
            message: "Removed from event",
        })
    } catch (error) {
        logger.error("Remove user from event error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}
