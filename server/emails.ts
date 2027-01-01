import { Resend } from 'resend';

type Inquiry = Record<'name' | 'email' | 'number' | 'projectType' | 'message', string>;

// Visitors type these values, so they must not reach the email as HTML.
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const adminNotification = ({
  name,
  email,
  number,
  projectType,
  message,
}: Inquiry) => ({
  html: `
    <div style="background-color: #f5f5f5; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1a1a1a; line-height: 1.6;">
      
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 4px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
        
        <div style="background-color: #0a0a0a; padding: 40px 30px; text-align: center;">
          <p style="margin: 0; color: #c8a97e; font-size: 10px; letter-spacing: 4px; text-transform: uppercase; font-weight: 600;">
            Azhar Ahmad
          </p>
          <h2 style="margin: 15px 0 0; color: #ffffff; font-size: 24px; font-weight: 300; letter-spacing: 2px;">
            NEW INQUIRY
          </h2>
        </div>

        <div style="padding: 40px 30px;">
          <p style="margin: 0 0 30px; font-size: 14px; color: #666666;">
            A new project inquiry has been submitted through the portfolio access portal. The client details are as follows:
          </p>

          <table width="100%" cellpadding="0" cellspacing="0" style="font-size: 14px; text-align: left; border-collapse: collapse;">
            <tr>
              <td style="padding: 16px 0; border-bottom: 1px solid #eeeeee; color: #888888; width: 130px; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">
                Client Name
              </td>
              <td style="padding: 16px 0; border-bottom: 1px solid #eeeeee; font-weight: 500; color: #111111;">
                ${name}
              </td>
            </tr>
            <tr>
              <td style="padding: 16px 0; border-bottom: 1px solid #eeeeee; color: #888888; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">
                Email Address
              </td>
              <td style="padding: 16px 0; border-bottom: 1px solid #eeeeee; font-weight: 500;">
                <a href="mailto:${email}" style="color: #0a0a0a; text-decoration: none;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 16px 0; border-bottom: 1px solid #eeeeee; color: #888888; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">
                Phone Number
              </td>
              <td style="padding: 16px 0; border-bottom: 1px solid #eeeeee; font-weight: 500; color: #111111;">
                <a href="tel:${number}" style="color: #0a0a0a; text-decoration: none;">${number}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 16px 0; border-bottom: 1px solid #eeeeee; color: #888888; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">
                Project Type
              </td>
              <td style="padding: 16px 0; border-bottom: 1px solid #eeeeee; font-weight: 500; color: #111111;">
                ${projectType}
              </td>
            </tr>
          </table>

          <div style="margin-top: 40px;">
            <p style="margin: 0 0 12px; color: #888888; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">
              Project Details & Message
            </p>
            <div style="background-color: #fcfcfc; border: 1px solid #eeeeee; border-left: 3px solid #c8a97e; padding: 24px; font-size: 15px; color: #333333; font-style: italic; border-radius: 0 4px 4px 0;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
        </div>

        <div style="background-color: #fafafa; padding: 24px; text-align: center; border-top: 1px solid #eeeeee;">
          <p style="margin: 0; font-size: 10px; color: #999999; letter-spacing: 1.5px; text-transform: uppercase;">
            Secure Automated Notification // Do Not Share
          </p>
        </div>

      </div>
    </div>
  `,
});

const clientConfirmation = ({
  name,
  projectType,
}: Inquiry) => ({
  html: `
    <div style="background-color: #000000; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f0f0f0; line-height: 1.6;">

      <div style="max-width: 600px; margin: 0 auto; background-color: #0a0a0a; border: 1px solid #1a1a1a; overflow: hidden;">

        <div style="padding: 50px 40px 30px; text-align: center; border-bottom: 1px solid #1a1a1a;">
          <p style="margin: 0; color: #c8a97e; font-size: 10px; letter-spacing: 4px; text-transform: uppercase; font-weight: 600;">
            Azhar Ahmad // Cinematography
          </p>
          <h1 style="margin: 20px 0 0; color: #ffffff; font-size: 24px; font-weight: 300; letter-spacing: 2px; text-transform: uppercase;">
            Inquiry Received
          </h1>
        </div>

        <div style="padding: 40px;">
          <p style="margin: 0 0 20px; font-size: 15px; color: #cccccc;">
            Dear ${name},
          </p>

          <p style="margin: 0 0 20px; font-size: 15px; color: #999999; line-height: 1.8;">
            Thank you for reaching out regarding your upcoming <strong style="color: #ffffff; font-weight: 500;">${projectType}</strong> project. Your inquiry has been successfully received and logged in my studio system.
          </p>

          <p style="margin: 0 0 30px; font-size: 15px; color: #999999; line-height: 1.8;">
            I personally review every brief to ensure visual and narrative alignment. You can expect a response within 24 to 48 hours to discuss next steps, availability, and our creative vision.
          </p>

          <hr style="border: none; border-top: 1px solid #1a1a1a; margin: 30px 0;" />

          <p style="margin: 0 0 10px; font-size: 15px; color: #cccccc;">
            Looking forward to crafting something exceptional together.
          </p>

          <p style="margin: 0; font-size: 15px; color: #999999;">
            Best regards,<br/>
            <strong style="color: #ffffff; font-weight: 500; display: inline-block; margin-top: 8px;">Azhar Ahmad</strong><br/>
            <span style="font-size: 11px; color: #c8a97e; letter-spacing: 1px; text-transform: uppercase;">Cinematographer & Creative Director</span>
          </p>
        </div>

        <div style="background-color: #050505; padding: 24px; text-align: center; border-top: 1px solid #1a1a1a;">
          <p style="margin: 0; font-size: 9px; color: #555555; letter-spacing: 2px; text-transform: uppercase;">
            © ${new Date().getFullYear()} Azhar Ahmad. All Rights Reserved.
          </p>
        </div>

      </div>
    </div>
  `,
});

export async function sendContactEmails(inquiry: Inquiry) {
  const { RESEND_API_KEY, RESEND_FROM, CONTACT_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_EMAIL) return; // email is optional, inquiries are in the admin panel

  const resend = new Resend(RESEND_API_KEY);
  const { name, email, number, projectType, message } = inquiry;
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    number: escapeHtml(number),
    projectType: escapeHtml(projectType),
    message: escapeHtml(message),
  };

  const mails = [
    {
      from: RESEND_FROM || 'onboarding@resend.dev',
      to: CONTACT_EMAIL,
      replyTo: email,
      ...adminNotification(safe),
      subject: `New Inquiry // ${projectType.toUpperCase()} - ${name}`,
    },
  ];

  // Resend only delivers to other people from a verified domain.
  if (RESEND_FROM) {
    mails.push({
      from: RESEND_FROM,
      to: email,
      replyTo: CONTACT_EMAIL,
      ...clientConfirmation(safe),
      subject: `Inquiry Received // ${projectType.toUpperCase()}`,
    });
  }

  for (const { error } of await Promise.all(mails.map((mail) => resend.emails.send(mail)))) {
    if (error) console.error('[API] Contact email rejected', error);
  }
}
