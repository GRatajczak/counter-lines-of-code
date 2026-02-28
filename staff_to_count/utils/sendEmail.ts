const sgMail = require("@sendgrid/mail");
const SENDGRID_API_KEY = process.env.NEXT_PUBLIC_SENDGRID_KEY;

sgMail.setApiKey(SENDGRID_API_KEY);
const sendEmail = async (to: string, from: string, subject: string, html: string) => {
    let reponseMsg = "";
    const msg = {
        to,
        from,
        subject,
        html,
    };
    try {
        const resp = await sgMail.send(msg);
        reponseMsg = "Wiadomość została wysłana";
        return reponseMsg;
    } catch (err) {
        console.error(err);
        reponseMsg = "Wystąpił błąd podczas wysyłania wiadomości";
        return reponseMsg;
    }
};

export default sendEmail;
