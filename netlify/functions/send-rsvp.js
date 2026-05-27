exports.handler = async function (event) {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ message: "Method not allowed" }),
        };
    }

    try {
        const { name, guests, phone, message } = JSON.parse(event.body);

        if (!name || !guests || !phone) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    message: "Name, guests and phone are required",
                }),
            };
        }

        const botToken = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = process.env.TELEGRAM_CHAT_ID;

        if (!botToken || !chatId) {
            return {
                statusCode: 500,
                body: JSON.stringify({
                    message: "Telegram bot token or chat id is missing",
                }),
            };
        }

        const telegramMessage = `
💍 New Wedding RSVP

Name: ${name}
Number of Guests: ${guests}
Phone Number: ${phone}
Optional: ${message || "No message"}
`;

        const telegramResponse = await fetch(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: telegramMessage,
                }),
            }
        );

        if (!telegramResponse.ok) {
            return {
                statusCode: 500,
                body: JSON.stringify({
                    message: "Telegram message was not sent",
                }),
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "RSVP sent successfully",
            }),
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Something went wrong",
            }),
        };
    }
};