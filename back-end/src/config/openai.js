import OpenAI from "openai"

const openai = new OpenAI({

    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
})

export default openai
