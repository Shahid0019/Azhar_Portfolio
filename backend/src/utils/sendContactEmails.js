const resend = require("../config/resend");

const clientConfirmationEmail = require("../emails/clientConfirmation");
const adminNotificationEmail = require("../emails/adminNotification");

const sendContactEmails = async (data) => {
  const {
    name,
    email,
    number,
    projectType,
    message,
  } = data;

  const clientMail = clientConfirmationEmail({
    name,
    projectType,
  });

  const adminMail = adminNotificationEmail({
    name,
    email,
    number,
    projectType,
    message,
  });

  await Promise.all([
    resend.emails.send({
      from: "onboarding@resend.dev",
      to: "ajazahmad0029@gmail.com",
      subject: clientMail.subject,
      html: clientMail.html,
    }),

    resend.emails.send({
      from: "onboarding@resend.dev",
      //to: process.env.ADMIN_EMAIL,
      to: "ajazahmad0029@gmail.com",
      subject: adminMail.subject,
      html: adminMail.html,
    }),
  ]);
};

module.exports = sendContactEmails;