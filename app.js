const express = require('express');
require('dotenv').config();

// const sendMail = require('./src/helper/send_mail');

const pageRoute = require('./src/routes/pageRoute');




const path = require('path')  

const app = express();


const port = process.env.APP_PORT || 9050;  

// Middleware to parse JSON requests
app.use(express.json());


const nodemailer = require("nodemailer");

// Gmail transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
    }
});

// Contact form email function
app.post("/send-message", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields."
            });
        }

        await transporter.sendMail({
            from: `"Apertus Hub" <${process.env.GMAIL_USER}>`,
            to: process.env.GMAIL_USER,
            replyTo: email,
            subject: subject,
            text: `
                New Portfolio Contact Message

                Name: ${name}
                Email: ${email}
                Subject: ${subject}

                Project Details:
                ${message}
            `
        });

        return res.status(200).json({
            success: true,
            message: "Your message has been sent successfully!"
        });

    } catch (error) {
        console.error("Email sending error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send your message. Please try again."
        });
    }
});


app.use('/', pageRoute);

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, '/public')));



app.listen(port, () => {
  console.log(`app listening at ${port}`);
});