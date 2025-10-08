import OpenAI from "openai"

const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://api.groq.com/openai/v1",
})

export default openai
