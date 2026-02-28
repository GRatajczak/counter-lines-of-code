import sendEmail from "utils/sendEmail";

const sendEmailEndpoint = async (req: any, res: any) => {
    const { email, name, message, course, people, date, phoneNumber } =
        req.body;
    //TODO: change this to your own email
    const content = {
        to: "letkiwspin@gmail.com",
        from: "hello@grzegorz-ratajczak.pl",
        subject: `Wiadomość z formularza z kursu ${course}`,
        html: `Imię: ${name} <br /> Email: ${email} <br /> Data: ${date} <br/> Ilość osób: ${people} <br /> Wiadomość: ${message} <br /> Numer telefonu: ${phoneNumber} `,
    };

    try {
        const response = await sendEmail(
            content.to,
            content.from,
            content.subject,
            content.html
        );

        res.status(200).json({ message: response });
    } catch (error) {
        res.status(400).json({ message: "Wystąpił błąd" });
    }
};

export default sendEmailEndpoint;
