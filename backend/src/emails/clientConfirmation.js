const clientConfirmationEmail = ({
  name,
  projectType,
}) => ({
  subject: `Inquiry Received // ${projectType.toUpperCase()}`,
  html: `
    <div style="background-color: #000000; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f0f0f0; line-height: 1.6;">

      <div style="max-width: 600px; margin: 0 auto; background-color: #0a0a0a; border: 1px solid #1a1a1a; overflow: hidden;">

        <div style="padding: 50px 40px 30px; text-align: center; border-bottom: 1px solid #1a1a1a;">
          <p style="margin: 0; color: #c8a97e; font-size: 10px; letter-spacing: 4px; text-transform: uppercase; font-weight: 600;">
            Shahid Ajaz // Cinematography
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
            <strong style="color: #ffffff; font-weight: 500; display: inline-block; margin-top: 8px;">Shahid Ajaz</strong><br/>
            <span style="font-size: 11px; color: #c8a97e; letter-spacing: 1px; text-transform: uppercase;">Cinematographer & Creative Director</span>
          </p>
        </div>

        <div style="background-color: #050505; padding: 24px; text-align: center; border-top: 1px solid #1a1a1a;">
          <p style="margin: 0; font-size: 9px; color: #555555; letter-spacing: 2px; text-transform: uppercase;">
            © ${new Date().getFullYear()} Shahid Ajaz. All Rights Reserved.
          </p>
        </div>

      </div>
    </div>
  `,
});

module.exports = clientConfirmationEmail;