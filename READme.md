CityConnect – Smart City Full Stack Application

CityConnect is a modern Smart City Management Platform built with Next.js (Frontend) and Express.js (Backend).
It provides a centralized hub for digital city services, allowing residents to manage utilities, transport, civic reports, and local events — all in one place.
Admins can efficiently manage data, send reminders, and oversee civic operations through a powerful admin dashboard.

🎥 Demo Video:https://www.awesomescreenshot.com/video/45063294?key=0e616b4b986d9b7696b2d8c0291dbaa4

Key Features

🧠 AI Assistant

Integrated AI assistant helps users find city services, schedules, and updates through chat-like interactions.

🚌 Transportation Management

View public transport schedules and route information.

Admins can add, update, and delete transport routes directly from the dashboard.

⚡ Utilities & Payment

Residents can pay for electricity, water, and other utilities seamlessly using Chapa payment gateway.

Admins can upload a CSV file containing user emails and due dates.

The system automatically reads the file and sends payment reminder emails via Nodemailer.

🏛️ Civic Reporting

Citizens can report civic issues (e.g., broken roads, waste problems) with image uploads powered by Cloudinary.

Reports are sent to the admin panel, where the admin can update their status (e.g., pending, resolved).

📅 Events & Occasions

Discover community events and Ethiopian public holidays.

Admins can create, update, and remove events through the dashboard.

🔐 Secure Authentication

OTP verification is implemented during user registration for enhanced security.

Token-based authentication using JWT ensures secure API communication.

🧑‍💼 Admin Dashboard

Intuitive dashboard with:

Route management for public transport.

CSV upload for utility reminders.

Civic report monitoring and status updates.

Event and announcement management.

Fully responsive and designed using Tailwind CSS + shadcn/ui.

🏗️ Tech Stack

🖥️ Frontend

Next.js 14
Tailwind CSS
shadcn/ui
Lucide Icons
Recharts
Zod
Next Themes
Vercel Analytics

Backend

Express.js
MongoDB + Mongoose
JWT Authentication
Nodemailer
Cloudinary
Chapa Payment API
csv parser
dotenv
