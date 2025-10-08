import Bill from "../models/Bill.js";
import { sendBillReminderEmail } from "../services/emailService.js";
import { parseCSV } from "../utils/csvParser.js";

// Get all bills (admin)
export const getAllBills = async (req, res) => {
    try {
        const bills = await Bill.find().sort({ createdAt: -1 });
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: "Error fetching bills", error });
    }
};

// Get bills by user
export const getUserBills = async (req, res) => {
    try {
        const { userId } = req.params;
        const bills = await Bill.find({ userId }).sort({ dueDate: -1 });
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: "Error fetching user bills", error });
    }
};

// Upload CSV and create bills
export const uploadBillsCSV = async (req, res) => {
    try {
        const { csvData } = req.body;
        if (!csvData) return res.status(400).json({ message: "CSV data is required" });

        const bills = await parseCSV(csvData);
        const createdBills = await Bill.insertMany(bills);

        // Send reminder emails
        await Promise.all(
            createdBills.map(async (bill) => {
                try {
                    await sendBillReminderEmail(bill);
                    bill.reminderSent = true;
                    await bill.save();
                } catch (error) {
                    console.error(`Failed to send email for bill ${bill.id}:`, error);
                }
            })
        );

        res.status(201).json({
            message: `${createdBills.length} bills created and reminders sent`,
            bills: createdBills,
        });
    } catch (error) {
        res.status(500).json({ message: "Error uploading bills", error });
    }
};

// Create single bill
export const createBill = async (req, res) => {
    try {
        const bill = new Bill(req.body);
        await bill.save();

        try {
            await sendBillReminderEmail(bill);
            bill.reminderSent = true;
            await bill.save();
        } catch (error) {
            console.error("Failed to send reminder email:", error);
        }

        res.status(201).json(bill);
    } catch (error) {
        res.status(500).json({ message: "Error creating bill", error });
    }
};

// Update bill
export const updateBill = async (req, res) => {
    try {
        const { id } = req.params;
        const bill = await Bill.findByIdAndUpdate(id, req.body, { new: true });

        if (!bill) return res.status(404).json({ message: "Bill not found" });
        res.json(bill);
    } catch (error) {
        res.status(500).json({ message: "Error updating bill", error });
    }
};

// Mark bill as paid
export const markBillAsPaid = async (req, res) => {
    try {
        const { id } = req.params;
        const { paymentMethod, chapaPaymentRef } = req.body;

        const bill = await Bill.findByIdAndUpdate(
            id,
            {
                status: "paid",
                paidAt: new Date(),
                paymentMethod,
                stripePaymentIntentId: chapaPaymentRef, // can store Chapa ref here
            },
            { new: true }
        );

        if (!bill) return res.status(404).json({ message: "Bill not found" });
        res.json(bill);
    } catch (error) {
        console.error("Error marking bill as paid:", error);
        res.status(500).json({ message: "Error marking bill as paid", error });
    }
};

// Delete bill
export const deleteBill = async (req, res) => {
    try {
        const { id } = req.params;
        const bill = await Bill.findByIdAndDelete(id);

        if (!bill) return res.status(404).json({ message: "Bill not found" });
        res.json({ message: "Bill deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting bill", error });
    }
};

// Get bill statistics
export const getBillStats = async (req, res) => {
    try {
        const totalBills = await Bill.countDocuments();
        const pendingBills = await Bill.countDocuments({ status: "pending" });
        const paidBills = await Bill.countDocuments({ status: "paid" });
        const overdueBills = await Bill.countDocuments({ status: "overdue" });

        const totalAmountResult = await Bill.aggregate([{ $group: { _id: null, total: { $sum: "$amount" } } }]);
        const paidAmountResult = await Bill.aggregate([{ $match: { status: "paid" } }, { $group: { _id: null, total: { $sum: "$amount" } } }]);

        res.json({
            totalBills,
            pendingBills,
            paidBills,
            overdueBills,
            totalAmount: totalAmountResult[0]?.total || 0,
            paidAmount: paidAmountResult[0]?.total || 0,
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching bill stats", error });
    }
};
import axios from "axios";

export const initializeChapaPayment = async (req, res) => {
    try {
        // Extract user info and payment details from frontend
        const { amount, email, first_name, last_name, phone_number, tx_ref, callback_url, return_url, title, description } = req.body;

        // Basic validation
        if (!amount || !email || !first_name || !last_name || !tx_ref) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Prepare the payload (matches Chapa API format)
        const payload = {
            amount,
            currency: "ETB",
            email,
            first_name,
            last_name,
            phone_number,
            tx_ref,
            callback_url,
            return_url,
            customization: {
                title,
                description,
            },
        };

        // Send request to Chapa API
        const response = await axios.post(
            "https://api.chapa.co/v1/transaction/initialize",
            payload,
            {
                headers: {
                    Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
                    "Content-Type": "application/json",
                },
            }
        );

        // Extract payment link
        const checkoutUrl = response.data?.data?.checkout_url;

        if (!checkoutUrl) {
            return res.status(400).json({ message: "Failed to get checkout link", chapaResponse: response.data });
        }
        console.log("Chapa API response:", response.data);
        // Send payment link back to frontend
        res.status(200).json({
            message: "Payment initialized successfully",
            checkout_url: checkoutUrl,
            chapaResponse: response.data,
        });


    } catch (error) {
        console.error("Chapa payment initialization error:", error.response?.data || error.message);
        res.status(500).json({
            message: "Failed to initialize payment",
            error: error.response?.data || error.message,
        });
    }
};

