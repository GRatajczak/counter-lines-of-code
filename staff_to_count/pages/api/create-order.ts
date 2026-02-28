import { createOrder } from "lib/createOrder";
import { createInpostShipments } from "lib/createInpostShippment";
const crypto = require("crypto");

const createOrderEndpoint = async (req: any, res: any) => {
    try {
        let amount = 0;
        const merchantId = process.env.NEXT_PUBLIC_MERCHANT_ID;
        const CRC = process.env.NEXT_PUBLIC_CRC;
        const link: any = process.env.NEXT_PUBLIC_P24_LINK;

        const urlReturn = process.env.NEXT_PUBLIC_RETURN_URL;
        const urlStatus = process.env.NEXT_PUBLIC_STATUS_URL;
        const key = process.env.NEXT_PUBLIC_P24_KEY;

        const items = req.body.items;

        const cartResp = await createOrder(req.body.data, items);

        const sessionId = cartResp.createOrder.orderId;

        items.forEach((item: any) => (amount += item.total));

        const sign = crypto
            .createHash("sha384")
            .update(
                `{"sessionId":"${sessionId}","merchantId":${merchantId},"amount":${
                    amount * 100 + 2000
                },"currency":"PLN","crc":"${CRC}"}`,
                "utf-8"
            )
            .digest("hex");

        const registerRespo = await fetch(link, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization:
                    "Basic " +
                    Buffer.from(merchantId + ":" + key).toString("base64"),
            },
            body: JSON.stringify({
                merchantId,
                posId: merchantId,
                sessionId: String(sessionId),
                amount: amount * 100 + 2000,
                currency: "PLN",
                description: `Zamówienie ze sklepu ${sessionId}`,
                email: req.body.data.email,
                country: "PL",
                language: "pl",
                regulationAccept: req.body.data.regulationAccept,
                urlReturn,
                urlStatus,
                sign,
            }),
        });
        const data = await registerRespo.json();

        if (sessionId) {
            await createInpostShipments(sessionId, items, req);
        }

        res.status(200).json({ token: data.data.token });
    } catch (error) {
        console.log(error, "error");

        res.status(400).json({ message: "Wystąpił błąd" });
    }
};

export default createOrderEndpoint;
