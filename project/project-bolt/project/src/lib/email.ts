import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

interface EmailData {
  toEmail: string;
  toName: string;
  jobTitle: string;
  companyName: string;
}

export async function sendApplicationConfirmation(data: EmailData) {
  // Prevent crashes if env values are missing
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.log('Missing EmailJS configuration');
    console.log(data);
    return;
  }

  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_email: data.toEmail,
        to_name: data.toName,
        job_title: data.jobTitle,
        company_name: data.companyName,
      },
      PUBLIC_KEY
    );

    console.log('Confirmation email sent successfully');
  } catch (error) {
    console.error('EmailJS Error:', error);
  }
}