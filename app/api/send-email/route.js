import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const { to, senderName } = await req.json();

    const htmlPath = path.join(process.cwd(), "public", "index.html");
    const htmlContent = fs.readFileSync(htmlPath, "utf-8");

    const personalizedHTML = htmlContent.replace(
      "OPTIMER SEO",
      `OPTIMER SEO • Sent by ${senderName}`
    );

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: {
        name: senderName,
        address: process.env.EMAIL_USER,
      },
      to,
      subject: "Google Business Profile Optimization Proposal",
      html: personalizedHTML,
    });

    return Response.json({ message: "✅ Proposal sent successfully!" });
  } catch (error) {
    console.error(error);
    return Response.json(
      { message: "❌ Failed to send email." },
      { status: 500 }
    );
  }
}
