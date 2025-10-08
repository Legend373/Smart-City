import dotenv from "dotenv"
import testDatabaseConnection from "./test-database.js"
import testMBTA from "./test-mbta.js"
import testEIA from "./test-eia.js"
import testEventbrite from "./test-eventbrite.js"
import testOpenAI from "./test-openai.js"

dotenv.config()

const runAllTests = async () => {
    console.log("\n")
    console.log("╔════════════════════════════════════════════════════════════╗")
    console.log("║                                                            ║")
    console.log("║          CityConnect Backend Test Suite                   ║")
    console.log("║                                                            ║")
    console.log("╚════════════════════════════════════════════════════════════╝")

    const results = {
        database: false,
        mbta: false,
        eia: false,
        eventbrite: false,
        openai: false,
        auth: false,
    }

    // Test 1: Database Connection
    results.database = await testDatabaseConnection()

    // Test 2: MBTA API
    results.mbta = await testMBTA()

    // Test 3: EIA API
    results.eia = await testEIA()

    // Test 4: Eventbrite API
    results.eventbrite = await testEventbrite()

    // Test 5: OpenAI/Groq API
    results.openai = await testOpenAI()

    // Test 6: Authentication (requires server to be running)
    console.log("\n⚠️  Note: Authentication tests require the server to be running")
    console.log("   Start the server with: npm start")
    console.log("   Then run: npm run test:auth\n")

    // Summary
    console.log("\n")
    console.log("╔════════════════════════════════════════════════════════════╗")
    console.log("║                     Test Summary                           ║")
    console.log("╚════════════════════════════════════════════════════════════╝")
    console.log("")

    const tests = [
        { name: "Database Connection", status: results.database },
        { name: "MBTA API", status: results.mbta },
        { name: "EIA API", status: results.eia },
        { name: "Eventbrite API", status: results.eventbrite },
        { name: "OpenAI/Groq API", status: results.openai },
    ]

    tests.forEach((test) => {
        const icon = test.status ? "✅" : "❌"
        const status = test.status ? "PASSED" : "FAILED"
        console.log(`   ${icon} ${test.name.padEnd(25)} ${status}`)
    })

    const passedTests = tests.filter((t) => t.status).length
    const totalTests = tests.length

    console.log("")
    console.log(`   Total: ${passedTests}/${totalTests} tests passed`)
    console.log("")

    if (passedTests === totalTests) {
        console.log("   🎉 All tests passed! Backend is ready to use.")
    } else {
        console.log("   ⚠️  Some tests failed. Please check the logs above.")
    }

    console.log("")

    process.exit(passedTests === totalTests ? 0 : 1)
}

runAllTests()
