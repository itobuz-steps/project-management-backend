import nodemailer from 'nodemailer';
import type { SentMessageInfo, Transporter } from 'nodemailer';
import { config } from '../config/config.ts';

export default async function mailSender(
  email: string,
  title: string,
  body: string
): Promise<SentMessageInfo | undefined> {
  try {
    const transporter: Transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: config.MAIL_SENDER as string,
        pass: config.APP_PASSWORD as string,
      },
    });

    const info: SentMessageInfo = await transporter.sendMail({
      from: config.MAIL_SENDER,
      to: email,
      subject: title,
      html: body,
    });

    console.log('Email info:', info);
    return info;
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error(error);
    }
  }
}
