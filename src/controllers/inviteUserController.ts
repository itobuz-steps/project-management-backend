import jwt from 'jsonwebtoken';
import mongoose, { Types } from 'mongoose';
import type { Request, Response, NextFunction } from 'express';
import { sendInvitationMail } from '../services/sendVerificationMail.ts';
import Project from '../models/Project.ts';
import User from '../models/User.ts';
import { config } from '../config/config.ts';

export const inviteUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  try {
    const email = req.body.email;
    const projectId = req.body.projectId;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }
    const user = await User.findOne({ email });

    if (user) {
      const userAlreadyInProject = await Project.findOne({
        _id: project._id,
        'members.user': user._id,
      });

      if (userAlreadyInProject) {
        throw new Error('User already exists in this project');
      }
    }

    if (!config.INVITE_USER_TOKEN_KEY) {
      return res.status(500).json({
        success: false,
        message: 'Invite token secret is not configured',
      });
    }

    const inviteSecret = config.INVITE_USER_TOKEN_KEY;

    const token = jwt.sign({ email, projectId }, inviteSecret, {
      expiresIn: config.INVITE_USER_TOKEN_EXPIRATION_TIME,
    });

    await sendInvitationMail(email, token);

    return res.status(200).json({
      success: true,
      message: 'Invite email sent successfully',
    });
  } catch (error) {
    res.status(400);
    next(error as Error);
  }
};

export const acceptUsersInvite = async (
  req: Request,
  res: Response,
  _next: NextFunction
): Promise<Response> => {
  const { token } = req.query as { token?: string };

  if (!token) {
    return res.status(400).json({ message: 'No token provided' });
  }

  try {
    const inviteSecret = config.INVITE_USER_TOKEN_KEY;
    if (!inviteSecret) {
      return res.status(500).json({
        success: false,
        message: 'Invite token secret is not configured',
      });
    }

    const decodedInvite = jwt.verify(token, inviteSecret) as {
      email: string;
      projectId: string;
    };
    const { email: inviteEmail, projectId } = decodedInvite;

    const loggedInEmail = req.user?.email as string | undefined;
    const loggedInUserId = req.user?._id as string | undefined;

    if (!loggedInEmail || !loggedInUserId) {
      return res.status(401).json({
        success: false,
        message: 'User must be authenticated to accept invite',
      });
    }

    if (loggedInEmail !== inviteEmail) {
      return res.status(403).json({
        message: 'You must log in using the invited email address',
      });
    }

    const user = await User.findById(loggedInUserId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    const memberExists = project.members.some(
      (member) => String(member.user) === String(user._id)
    );

    if (!memberExists) {
      project.members.push({
        user: user._id as mongoose.Types.ObjectId,
        role: 'member',
      });
      await project.save();
    }

    return res.json({
      success: true,
      message: 'Invite accepted and user added to the project',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: (error as Error).message || 'Invalid or expired invite token',
    });
  }
};
