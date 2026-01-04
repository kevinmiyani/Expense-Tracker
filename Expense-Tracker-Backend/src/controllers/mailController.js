const fs = require("fs");
const path = require("path");
const nodemailer = require('nodemailer');
const User = require('../models/users');
require("dotenv").config();

function getMailTemplate() {
    const filePath = path.join(__dirname, "..", "mail", "template.html");
    const template = fs.readFileSync(filePath, "utf-8");
    return template;
}

exports.sendMail = async (req, res) => {
    try {
        let template = getMailTemplate();

        const { link, desc } = req?.body;

        template = template.replace(`%UPDATE_LINK_HERE%`, link);
        template = template.replace(`%UPDATE_DESC_HERE%`, desc);

        const transporter = nodemailer.createTransport({
          service: "gmail",
          host: "smtp.gmail.com",
          port: 587,
          secure: true,
          auth: {
            user: process.env.SENDEE_MAIL_ID || '',
            pass: process.env.SENDEE_MAIL_PASS || '',
          },
        });

        const users = await User.find({}, { email: 1, _id: 0 }).sort({ createdAt: -1 });

        users.map((user) => {
            if (user?.email) {
                const mailOptions = {
                    from: process.env.SENDEE_MAIL_ID || '',
                    to: user?.email,
                    subject: 'Expense Tracker App Update',
                    html: template,
                };

                transporter.sendMail(mailOptions, function (error, info) {
                    if (error) {
                        console.log(error);
                    } else {
                        console.log('Email sent: ' + info.response);
                    }
                });
            }
        })

        res.status(200).json({ data: { link, desc, users }, message: 'Success', status: true });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'An error occurred while sending mail', status: false, message: 'Failed', });
    }
}