import sendEmail from "utils/sendEmail";

const sendEmailEndpoint = async (req: any, res: any) => {
    const { email, name, message, subject } = req.body;
    //TODO: change this to your own email

    const content = {
        to: "letkiwspin@gmail.com",
        from: "hello@grzegorz-ratajczak.pl",
        subject,
        html: `Imię: ${name} <br /> Email: ${email} <br /> Wiadomość: ${message}`,
    };

    try {
        const response = await sendEmail(content.to, content.from, content.subject, content.html);
        res.status(200).json({ message: response });
    } catch (error) {
        res.status(400).json({ message: "Wystąpił błąd" });
    }
};

export default sendEmailEndpoint;
