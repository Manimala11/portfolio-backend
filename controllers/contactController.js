const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");
 const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
const createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }
     if (!email.includes("@")) {
      return res.status(400).json({ message: "Invalid email address" });
    }

    const newContact = await Contact.create({
      name,
      email,
      message,
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New message from ${name}`,
      html: `
            <h3>New Contact Message</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong> ${message}</p>
        `,
    });

    res.status(201).json({
      message: "Message sent successfully",
      data: newContact,
    });
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

module.exports = { createContact, getContacts };
