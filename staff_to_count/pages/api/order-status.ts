const WooCommerceRestApi = require("@woocommerce/woocommerce-rest-api").default;
const crypto = require("crypto");

const OrderStatus = async (req: any, res: any) => {
    const api = new WooCommerceRestApi({
        url: process.env.NEXT_PUBLIC_WORDPRESS_URL,
        consumerKey: process.env.WC_CONSUMER_KEY,
        consumerSecret: process.env.WC_CONSUMER_SECRET,
        version: "wc/v3",
    });
    const CRC = process.env.NEXT_PUBLIC_CRC;
    const link: any = process.env.NEXT_PUBLIC_P24_VERIFY;
    const merchantId = process.env.NEXT_PUBLIC_MERCHANT_ID;
    const key = process.env.NEXT_PUBLIC_P24_KEY;
    const { orderId, sessionId, amount, currency } = req.body;

    const sign = crypto
        .createHash("sha384")
        .update(
            `{"sessionId":"${sessionId}","orderId":${orderId},"amount":${amount},"currency":"PLN","crc":"${CRC}"}`,
            "utf-8"
        )
        .digest("hex");

    try {
        const verifyResp = await fetch(link, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Basic " + Buffer.from(merchantId + ":" + key).toString("base64"),
            },
            body: JSON.stringify({
                merchantId: merchantId,
                posId: merchantId,
                sessionId: sessionId,
                amount: amount,
                currency: currency,
                orderId: orderId,
                sign: sign,
            }),
        });
        const data = await verifyResp.json();

        if (data?.data?.status === "success") {
            await api.put(`orders/${req.body.sessionId}`, {
                isPaid: true,
                status: "processing",
            });
        }

        res.status(200).json({ message: "Jest si!" });
    } catch (error) {
        console.log(error, "error");

        res.status(400).json({ message: "Wystąpił błąd" });
    }
};

export default OrderStatus;
