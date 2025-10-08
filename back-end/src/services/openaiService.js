import openai from "../config/openai.js"
import logger from "../utils/logger.js"

export const generateChatResponse = async (messages, options = {}) => {
    try {
        const response = await openai.chat.completions.create({
            model: options.model || "openai/gpt-oss-20b",
            messages,
            temperature: options.temperature || 0.7,
            max_tokens: options.maxTokens || 2000,
        })

        return response.choices[0].message.content
    } catch (error) {
        logger.error("OpenAI API Error:", error)
        throw new Error("Failed to generate AI response")
    }
}

export const analyzeCivicIssue = async (description, category) => {
    try {
        const prompt = `Analyze this civic issue and provide:
1. Severity assessment (low/medium/high/urgent)
2. Suggested department to handle it
3. Estimated resolution time
4. Any safety concerns

Category: ${category}
Description: ${description}`

        const response = await generateChatResponse([
            { role: "system", content: "You are a civic issue analysis assistant." },
            { role: "user", content: prompt },
        ])

        return response
    } catch (error) {
        logger.error("Civic issue analysis error:", error)
        throw error
    }
}

export const generateUtilityInsights = async (usageData) => {
    try {
        const prompt = `Based on this utility usage data, provide insights and recommendations:
${JSON.stringify(usageData, null, 2)}

Please provide:
1. Usage trends
2. Cost-saving recommendations
3. Comparison to average usage
4. Environmental impact`

        const response = await generateChatResponse([
            {
                role: "system",
                content: "You are a utility usage analysis assistant.",
            },
            { role: "user", content: prompt },
        ])

        return response
    } catch (error) {
        logger.error("Utility insights error:", error)
        throw error
    }
}
