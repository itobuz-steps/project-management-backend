import { Types } from 'mongoose';
import User from '../models/User.ts';
import mailSender from '../utils/mailSender.ts';

type ObjectIdLike = string | Types.ObjectId;

export interface EmailPayload {
  title: string;
  message?: string;
  body?: string;
}

export async function sendEmailNotification(
  assigneeId: ObjectIdLike,
  payload: EmailPayload
): Promise<void> {
  try {
    const receiver = await User.findById(assigneeId);

    if (!receiver?.email) {
      throw new Error('Receiver not found or email missing');
    }

    const emailBody =
      payload.body ?? payload.message ?? 'You have a new notification';

    const mailResponse = await mailSender(
      receiver.email,
      payload.title,
      emailBody
    );

    console.log('Email has been sent successfully', mailResponse);
  } catch (error) {
    console.error('Error occurred while sending email notification:', error);
    throw error;
  }
}
