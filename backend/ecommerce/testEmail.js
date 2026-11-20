require("dotenv").config();

const { sendEmail } = require("./services/emailService");

async function test() {
    try {
        await sendEmail(
            process.env.EMAIL_USER,
            "Nodemailer Test",
            "<h1>Hello!</h1><p>Your Nodemailer integration is working.</p>"
        );

        console.log("Email sent successfully!");
    } catch (error) {
        console.error("Email sending failed:", error);
    }
}

test(); 