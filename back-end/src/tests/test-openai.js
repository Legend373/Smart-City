import dotenv from "dotenv"
import OpenAI from "openai"

dotenv.config()

const testOpenAI = async () => {
    console.log("\n=== Testing OpenAI/Groq API ===\n")

    try {
        // The API key appears to be from Groq (gsk_ prefix)
        const client = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
            baseURL: "https://api.groq.com/openai/v1",
        })

        console.log("1. Testing chat completion...")
        const completion = await client.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "user",
                    content: "Say 'Hello from CityConnect!' in exactly 5 words.",
                },
            ],
            max_tokens: 50,
        })

        const response = completion.choices[0].message.content
        console.log(`   ✅ AI Response: ${response}`)
        console.log(`   Model: ${completion.model}`)
        console.log(`   Tokens used: ${completion.usage.total_tokens}`)

        console.log("\n✅ OpenAI/Groq API test completed successfully\n")
        return true
    } catch (error) {
        console.error(`❌ OpenAI/Groq API test failed: ${error.message}`)
        if (error.response) {
            console.error(`   Status: ${error.response.status}`)
            console.error(`   Data:`, error.response.data)
        }
        return false
    }
}

export default testOpenAI
