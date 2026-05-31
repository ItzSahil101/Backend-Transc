require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
    try {
      const info = await transporter.sendMail({
        from: `"Backend-Transc" <${process.env.EMAIL_USER}>`, // sender address
        to, // list of receivers
        subject, // Subject line
        text, // plain text body
        html, // html body
      });
  
      console.log('Message sent: %s', info.messageId);
      console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    } catch (error) {
      console.error('Error sending email:', error);
    }
  };

  async function sendRegistrationEmail(userEmail, name) {
    const subject = '🎉 Welcome to Backend-Transc!';
  
    const text = `
  Hello ${name},
  
  Thank you for registering with Backend-Transc.
  We're excited to have you on board!
  
  Explore the platform and start your journey with us.
  
  Best regards,
  The Backend-Transc Team
  `;
  
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Welcome Email</title>
    </head>
  
    <body style="margin:0; padding:0; background-color:#f4f7fb; font-family:Arial, sans-serif;">
  
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f7fb; padding:40px 0;">
        <tr>
          <td align="center">
  
            <!-- Main Container -->
            <table width="600" cellpadding="0" cellspacing="0"
              style="background:#ffffff; border-radius:18px; overflow:hidden; box-shadow:0 8px 25px rgba(0,0,0,0.08);">
  
              <!-- Header -->
              <tr>
                <td
                  style="
                    background: linear-gradient(135deg, #4f46e5, #7c3aed);
                    padding:50px 30px;
                    text-align:center;
                    color:white;
                  "
                >
                  <h1 style="margin:0; font-size:36px;">
                    Welcome 🚀
                  </h1>
  
                  <p style="margin-top:15px; font-size:18px; opacity:0.95;">
                    Thanks for joining Backend-Transc
                  </p>
                </td>
              </tr>
  
              <!-- Content -->
              <tr>
                <td style="padding:45px 35px; color:#333333;">
  
                  <h2 style="margin-top:0; font-size:28px; color:#111827;">
                    Hello ${name},
                  </h2>
  
                  <p style="font-size:16px; line-height:1.8; color:#4b5563;">
                    We're thrilled to have you as part of our growing community.
                    Your account has been successfully created and you're now ready
                    to explore everything Backend-Transc has to offer.
                  </p>
  
                  <!-- Feature Box -->
                  <table width="100%" cellpadding="0" cellspacing="0"
                    style="
                      background:#f9fafb;
                      border-radius:12px;
                      margin:30px 0;
                      padding:20px;
                      border:1px solid #e5e7eb;
                    "
                  >
                    <tr>
                      <td style="padding:10px 0; font-size:15px; color:#374151;">
                        ✅ Modern Backend Architecture
                      </td>
                    </tr>
  
                    <tr>
                      <td style="padding:10px 0; font-size:15px; color:#374151;">
                        ⚡ Fast & Secure APIs
                      </td>
                    </tr>
  
                    <tr>
                      <td style="padding:10px 0; font-size:15px; color:#374151;">
                        🔥 Powerful Developer Experience
                      </td>
                    </tr>
                  </table>
  
                  <p style="font-size:16px; line-height:1.8; color:#4b5563;">
                    If you have any questions, feedback, or need assistance,
                    our team is always here to help.
                  </p>
  
                  <!-- Button -->
                  <table cellpadding="0" cellspacing="0" style="margin:35px auto;">
                    <tr>
                      <td align="center">
                        <a href="https://yourwebsite.com"
                          style="
                            background: linear-gradient(135deg, #4f46e5, #7c3aed);
                            color:white;
                            text-decoration:none;
                            padding:16px 32px;
                            border-radius:10px;
                            display:inline-block;
                            font-size:16px;
                            font-weight:bold;
                            box-shadow:0 4px 14px rgba(79,70,229,0.4);
                          "
                        >
                          Explore Platform
                        </a>
                      </td>
                    </tr>
                  </table>
  
                </td>
              </tr>
  
              <!-- Footer -->
              <tr>
                <td
                  style="
                    background:#111827;
                    color:#9ca3af;
                    text-align:center;
                    padding:30px 20px;
                    font-size:14px;
                  "
                >
  
                  <h3 style="color:white; margin-top:0;">
                    Backend-Transc
                  </h3>
  
                  <p style="margin:10px 0;">
                    Building modern backend experiences.
                  </p>
  
                  <!-- Social Icons -->
                  <p style="margin:20px 0;">
                    <a href="#" style="text-decoration:none; margin:0 10px; color:#ffffff;">🌐</a>
                    <a href="#" style="text-decoration:none; margin:0 10px; color:#ffffff;">🐦</a>
                    <a href="#" style="text-decoration:none; margin:0 10px; color:#ffffff;">💼</a>
                    <a href="#" style="text-decoration:none; margin:0 10px; color:#ffffff;">📸</a>
                  </p>
  
                  <p style="margin-top:20px; font-size:12px; color:#6b7280;">
                    © ${new Date().getFullYear()} Backend-Transc.
                    All rights reserved.
                  </p>
  
                </td>
              </tr>
  
            </table>
  
          </td>
        </tr>
      </table>
  
    </body>
    </html>
    `;
  
    await sendEmail(userEmail, subject, text, html);
  }

async function sendTransactionEmail(
  userEmail,
  name,
  amount,
  transactionId,
  balance
) {
  const subject = "✅ Transaction Successful";

  const text = `
Hello ${name},

Your transaction has been completed successfully.

Transaction ID: ${transactionId}
Amount: Rs. ${amount}
Current Balance: Rs. ${balance}

Thank you for using Backend-Transc.
`;

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Transaction Successful</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0"
style="background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 8px 25px rgba(0,0,0,0.08);">

<tr>
<td style="background:#16a34a;padding:50px 30px;text-align:center;color:white;">

<h1 style="margin:0;font-size:38px;">
✅ Transaction Successful
</h1>

<p style="margin-top:15px;font-size:18px;">
Your payment has been processed successfully
</p>

</td>
</tr>

<tr>
<td style="padding:45px 35px;color:#333333;">

<h2 style="margin-top:0;font-size:28px;color:#111827;">
Hello ${name},
</h2>

<p style="font-size:16px;line-height:1.8;color:#4b5563;">
Your transaction has been completed successfully and recorded in our system.
</p>

<table width="100%" cellpadding="0" cellspacing="0"
style="background:#f0fdf4;border-radius:12px;margin:30px 0;padding:20px;border:1px solid #bbf7d0;">

<tr>
<td style="padding:10px 0;font-size:15px;color:#374151;">
💳 <strong>Transaction ID:</strong> ${transactionId}
</td>
</tr>

<tr>
<td style="padding:10px 0;font-size:15px;color:#374151;">
💰 <strong>Amount:</strong> Rs. ${amount}
</td>
</tr>

<tr>
<td style="padding:10px 0;font-size:15px;color:#374151;">
🏦 <strong>Current Balance:</strong> Rs. ${balance}
</td>
</tr>

<tr>
<td style="padding:10px 0;font-size:15px;color:#374151;">
📅 <strong>Date:</strong> ${new Date().toLocaleString()}
</td>
</tr>

</table>

<p style="font-size:16px;line-height:1.8;color:#4b5563;">
Thank you for trusting Backend-Transc for your banking transactions.
</p>

</td>
</tr>

<tr>
<td style="background:#111827;color:#9ca3af;text-align:center;padding:30px 20px;font-size:14px;">

<h3 style="color:white;margin-top:0;">
Backend-Transc
</h3>

<p style="margin:10px 0;">
Secure Banking • Reliable Transactions
</p>

<p style="margin-top:20px;font-size:12px;color:#6b7280;">
© ${new Date().getFullYear()} Backend-Transc. All rights reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`;

  await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionFailureEmail(
  userEmail,
  name,
  amount,
  reason
) {
  const subject = "❌ Transaction Failed";

  const text = `
Hello ${name},

Your transaction could not be completed.

Amount: Rs. ${amount}
Reason: ${reason}

Please try again later.

Backend-Transc Team
`;

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Transaction Failed</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0"
style="background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 8px 25px rgba(0,0,0,0.08);">

<tr>
<td style="background:#dc2626;padding:50px 30px;text-align:center;color:white;">

<h1 style="margin:0;font-size:38px;">
❌ Transaction Failed
</h1>

<p style="margin-top:15px;font-size:18px;">
We couldn't complete your transaction
</p>

</td>
</tr>

<tr>
<td style="padding:45px 35px;color:#333333;">

<h2 style="margin-top:0;font-size:28px;color:#111827;">
Hello ${name},
</h2>

<p style="font-size:16px;line-height:1.8;color:#4b5563;">
Unfortunately, your transaction could not be processed.
</p>

<table width="100%" cellpadding="0" cellspacing="0"
style="background:#fef2f2;border-radius:12px;margin:30px 0;padding:20px;border:1px solid #fecaca;">

<tr>
<td style="padding:10px 0;font-size:15px;color:#374151;">
💰 <strong>Amount:</strong> Rs. ${amount}
</td>
</tr>

<tr>
<td style="padding:10px 0;font-size:15px;color:#374151;">
⚠️ <strong>Reason:</strong> ${reason}
</td>
</tr>

<tr>
<td style="padding:10px 0;font-size:15px;color:#374151;">
📅 <strong>Date:</strong> ${new Date().toLocaleString()}
</td>
</tr>

</table>

<p style="font-size:16px;line-height:1.8;color:#4b5563;">
No funds were transferred. Please review the issue and try again.
</p>

</td>
</tr>

<tr>
<td style="background:#111827;color:#9ca3af;text-align:center;padding:30px 20px;font-size:14px;">

<h3 style="color:white;margin-top:0;">
Backend-Transc
</h3>

<p style="margin:10px 0;">
Secure Banking • Reliable Transactions
</p>

<p style="margin-top:20px;font-size:12px;color:#6b7280;">
© ${new Date().getFullYear()} Backend-Transc. All rights reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`;

  await sendEmail(userEmail, subject, text, html);
}


  module.exports = {
    sendRegistrationEmail,
    sendTransactionEmail,
    sendTransactionFailureEmail
  }