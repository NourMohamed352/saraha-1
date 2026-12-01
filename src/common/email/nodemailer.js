import nodemailer, {createTransport} from "nodemailer";

const transporter = createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.NODEMAILER_MAIL,
        pass: process.env.NODEMAIL_PASSWORD
    },
});

export async function sendEmail(to,subject,html) {
   await transporter.sendMail({
        to:to,
        from:`"sarah-1" <${process.env.NODEMAILER_MAIL}>`,
        subject:subject,
        html:html,
   })
}