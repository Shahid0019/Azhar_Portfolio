const adminNotificationEmail = ({
  name,
  email,
  number,
  projectType,
  message,
}) => ({
  subject: `New Inquiry // ${projectType.toUpperCase()} - ${name}`,
  html: `
    <div style="background-color: #f5f5f5; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1a1a1a; line-height: 1.6;">
      
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 4px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
        
        <div style="background-color: #0a0a0a; padding: 40px 30px; text-align: center;">
          <p style="margin: 0; color: #c8a97e; font-size: 10px; letter-spacing: 4px; text-transform: uppercase; font-weight: 600;">
            Obsidian Visuals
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

module.exports = adminNotificationEmail;