const nodemailer = require('nodemailer');

// We will use Ethereal Email for testing purposes (it intercepts emails instead of sending real ones)
const createTransporter = async () => {
  // Generate a test account on the fly
  let testAccount = await nodemailer.createTestAccount();

  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: testAccount.user, // generated ethereal user
      pass: testAccount.pass, // generated ethereal password
    },
  });
};

const sendReservationConfirmation = async (userEmail, reservationDetails) => {
  try {
    const transporter = await createTransporter();

    const mailOptions = {
      from: '"DineFlow Reservations" <noreply@dineflow.com>',
      to: userEmail,
      subject: "Reservation Confirmed!",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 10px; overflow: hidden;">
          <div style="background-color: #3b82f6; color: white; padding: 20px; text-align: center;">
            <h1>Reservation Confirmed 🎉</h1>
          </div>
          <div style="padding: 20px;">
            <p>Hello,</p>
            <p>Your payment was successful and your table is booked!</p>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <h3>Booking Details:</h3>
              <p><strong>Restaurant:</strong> ${reservationDetails.restaurant_name}</p>
              <p><strong>Date:</strong> ${reservationDetails.date}</p>
              <p><strong>Time:</strong> ${reservationDetails.time}</p>
              <p><strong>Guests:</strong> ${reservationDetails.guests}</p>
            </div>
            <p>We look forward to hosting you!</p>
          </div>
        </div>
      `,
    };

    let info = await transporter.sendMail(mailOptions);
    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    return nodemailer.getTestMessageUrl(info);
  } catch (error) {
    console.error("Error sending email: ", error);
  }
};

module.exports = { sendReservationConfirmation };
