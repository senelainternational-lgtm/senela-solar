import nodemailer from 'nodemailer';

class EnquiryError extends Error {
  constructor(statusCode, message, errors) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

function readEnquiry(body = {}) {
  const enquiry = {
    name: String(body.name ?? '').trim(),
    email: String(body.email ?? '').trim(),
    phone: String(body.phone ?? '').trim(),
    company: String(body.company ?? '').trim(),
    service: String(body.service ?? '').trim(),
    message: String(body.message ?? '').trim(),
    source: String(body.source ?? 'website').trim().slice(0, 80),
  };
  const errors = {};

  if (enquiry.name.length < 2 || enquiry.name.length > 120) {
    errors.name = 'Enter a name between 2 and 120 characters.';
  }

  if (
    enquiry.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)
  ) {
    errors.email = 'Enter a valid email address.';
  }

  const phoneDigits = enquiry.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = 'Enter a valid phone number.';
  }

  if (!enquiry.service || enquiry.service.length > 120) {
    errors.service = 'Choose a service.';
  }

  if (enquiry.message.length < 10 || enquiry.message.length > 5000) {
    errors.message = 'Enter a message between 10 and 5000 characters.';
  }

  if (enquiry.company.length > 160) {
    errors.company = 'Company name must be 160 characters or fewer.';
  }

  if (Object.keys(errors).length) {
    throw new EnquiryError(400, 'Please check the enquiry details.', errors);
  }

  return enquiry;
}

function createTransporter() {
  const requiredSettings = [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASS',
    'MAIL_FROM',
    'CONTACT_TO',
  ];
  const missingSettings = requiredSettings.filter((key) => !process.env[key]);

  if (missingSettings.length) {
    throw new EnquiryError(500, 'Email delivery is not configured.');
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: /^(true|1|yes)$/i.test(process.env.SMTP_SECURE || ''),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function handleEnquiryRequest(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  try {
    const enquiry = readEnquiry(req.body);
    const transporter = createTransporter();

    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.CONTACT_TO,
      replyTo: enquiry.email,
      subject: 'New website enquiry',
      text: [
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Phone: ${enquiry.phone}`,
        `Company: ${enquiry.company || 'Not provided'}`,
        `Service: ${enquiry.service}`,
        `Source: ${enquiry.source || 'website'}`,
        '',
        'Message:',
        enquiry.message,
      ].join('\n'),
    });

    return res.status(200).json({
      email_sent: true,
      message: 'Your enquiry was sent successfully.',
    });
  } catch (error) {
    if (error instanceof EnquiryError) {
      return res.status(error.statusCode).json({
        message: error.message,
        ...(error.errors ? { errors: error.errors } : {}),
      });
    }

    console.error('Enquiry email delivery failed.');
    return res.status(502).json({
      message: 'Unable to send your enquiry right now. Please try again later.',
    });
  }
}