import { generateChatResponse, analyzeCivicIssue, generateUtilityInsights } from "../services/openaiService.js"
import logger from "../utils/logger.js"

export const chat = async (req, res) => {
    try {
        const { messages, options } = req.body

        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({
                success: false,
                message: "Messages array is required",
            })
        }

        const response = await generateChatResponse(messages, options)

        res.status(200).json({
            success: true,
            data: { response },
        })
    } catch (error) {
        logger.error("Chat error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const analyzeCivic = async (req, res) => {
    try {
        const { description, category } = req.body

        if (!description || !category) {
            return res.status(400).json({
                success: false,
                message: "Description and category are required",
            })
        }

        const analysis = await analyzeCivicIssue(description, category)

        res.status(200).json({
            success: true,
            data: { analysis },
        })
    } catch (error) {
        logger.error("Civic analysis error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const getUtilityInsights = async (req, res) => {
    try {
        const { usageData } = req.body

        if (!usageData) {
            return res.status(400).json({
                success: false,
                message: "Usage data is required",
            })
        }

        const insights = await generateUtilityInsights(usageData)

        res.status(200).json({
            success: true,
            data: { insights },
        })
    } catch (error) {
        logger.error("Utility insights error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}
