const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 25,
  secure: false, // Use true for port 465, false for port 587
  auth: {
    user: "1e5fdaaea217ad",
    pass: "d57b6696195dc7",
  },
});

function buildAccountPasswordTemplate(username, password) {
  return `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden;">
            <div style="background: #0f766e; color: #fff; padding: 16px 20px;">
                <h2 style="margin: 0; font-size: 20px;">Tao tai khoan thanh cong</h2>
            </div>
            <div style="padding: 20px; color: #111827; line-height: 1.6;">
                <img src="cid:welcome-banner" alt="Welcome" style="width: 100%; border-radius: 8px; margin-bottom: 16px;" />
                <p style="margin: 0 0 12px 0;">Xin chao <strong>${username}</strong>,</p>
                <p style="margin: 0 0 12px 0;">Tai khoan cua ban da duoc tao tu he thong import.</p>
                <p style="margin: 0 0 8px 0;"><strong>Mat khau tam thoi:</strong> <span style="font-family: monospace; background: #f3f4f6; padding: 4px 8px; border-radius: 6px;">${password}</span></p>
                <p style="margin: 0;">Vui long dang nhap va doi mat khau ngay sau lan dang nhap dau tien.</p>
            </div>
        </div>
    `;
}

module.exports = {
  sendMail: async (to, url) => {
    const info = await transporter.sendMail({
      from: "Admin@hahah.com",
      to: to,
      subject: "request resetpassword email",
      text: "click vao day de reset", // Plain-text version of the message
      html: "click vao <a href=" + url + ">day</a> de reset", // HTML version of the message
    });

    console.log("Message sent:", info.messageId);
  },
  sendAccountPasswordMail: async (to, username, password) => {
    const info = await transporter.sendMail({
      from: "Admin@hahah.com",
      to: to,
      subject: "Tai khoan moi cua ban",
      text: `Tai khoan ${username} da duoc tao. Mat khau tam thoi: ${password}`,
      html: buildAccountPasswordTemplate(username, password),
      attachments: [
        {
          filename: "welcome-banner.jpg",
          path: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=700&q=60",
          cid: "welcome-banner",
        },
      ],
    });

    console.log("Account mail sent:", info.messageId);
  },
};
