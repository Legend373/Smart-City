// CSV Parser utility for parsing bill CSV files

export const parseCSV = async (csvData) => {
    try {
        const lines = csvData.trim().split("\n")
        if (lines.length < 2) throw new Error("CSV must contain header and at least one data row")

        const headers = lines[0].split(",").map((h) => h.trim())

        const requiredHeaders = [
            "userId",
            "userEmail",
            "utilityType",
            "amount",
            "dueDate",
            "billingPeriodStart",
            "billingPeriodEnd",
        ]
        const missingHeaders = requiredHeaders.filter((h) => !headers.includes(h))
        if (missingHeaders.length > 0) throw new Error(`Missing required headers: ${missingHeaders.join(", ")}`)

        const bills = []

        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(",").map((v) => v.trim())
            if (values.length !== headers.length) {
                console.warn(`Skipping row ${i + 1}: column count mismatch`)
                continue
            }

            const row = {}
            headers.forEach((header, index) => {
                row[header] = values[index]
            })

            const bill = {
                userId: row.userId,
                userEmail: row.userEmail,
                utilityType: row.utilityType.toLowerCase(),
                amount: parseFloat(row.amount),
                dueDate: new Date(row.dueDate),
                billingPeriod: {
                    start: new Date(row.billingPeriodStart),
                    end: new Date(row.billingPeriodEnd),
                },
                usage: row.usage ? parseFloat(row.usage) : undefined,
                unit: row.unit || undefined,
                status: "pending",
                reminderSent: false,
            }

            const validTypes = ["electricity", "water", "gas", "internet", "waste"]
            if (!validTypes.includes(bill.utilityType)) {
                console.warn(`Skipping row ${i + 1}: invalid utility type "${bill.utilityType}"`)
                continue
            }

            if (isNaN(bill.amount) || bill.amount <= 0) {
                console.warn(`Skipping row ${i + 1}: invalid amount "${row.amount}"`)
                continue
            }

            if (isNaN(bill.dueDate.getTime())) {
                console.warn(`Skipping row ${i + 1}: invalid due date "${row.dueDate}"`)
                continue
            }

            bills.push(bill)
        }

        if (bills.length === 0) throw new Error("No valid bills found in CSV")
        return bills
    } catch (error) {
        console.error("[CSV Parser] Error parsing CSV:", error)
        throw error
    }
}

// Generate sample CSV for download
export const generateSampleCSV = () => {
    const headers = [
        "userId",
        "userEmail",
        "utilityType",
        "amount",
        "dueDate",
        "billingPeriodStart",
        "billingPeriodEnd",
        "usage",
        "unit",
    ]

    const sampleRows = [
        ["user123", "john.doe@example.com", "electricity", "125.50", "2025-02-15", "2025-01-01", "2025-01-31", "450", "kWh"],
        ["user456", "jane.smith@example.com", "water", "45.00", "2025-02-15", "2025-01-01", "2025-01-31", "5000", "gallons"],
        ["user789", "bob.johnson@example.com", "gas", "78.25", "2025-02-15", "2025-01-01", "2025-01-31", "120", "therms"],
    ]

    return [headers.join(","), ...sampleRows.map((row) => row.join(","))].join("\n")
}
