import jwt from 'jsonwebtoken';
import { sendInvitationMail } from '../services/sendVerificationMail.js';
import Project from '../models/Project.js';
import User from '../models/User.js';
import { config } from '../config/config.js';

export const inviteUsers = async (req, res, next) => {
  const email = req.body.email;
  const projectId = req.body.projectId;

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      email,
      inviteStatus: 'pending',
    });
  }
  const token = jwt.sign(
    { userId: user._id, projectId: projectId },
    config.INVITE_USER_TOKEN_KEY,
    { expiresIn: config.INVITE_USER_TOKEN_EXPIRATION_TIME }
  );

  console.log(`Token generated is : ${token}`);
  await sendInvitationMail(email, token);

  user.inviteStatus = 'pending';
  await user.save();

  return { success: true, message: 'Invitation sent successfully!' };
};

export const acceptUsersInvite = async (req, res, next) => {
  const { token } = req.query;

  if (!token) {
    res.status(400).json({
      message: 'No token provided',
    });
  }

  try {
    const inviteTokenDecoded = jwt.verify(token, config.INVITE_USER_TOKEN_KEY);
    console.log(inviteTokenDecoded);
    const { userId, projectId } = inviteTokenDecoded;

    const authToken = req.header('Authorization')?.replace('Bearer', '').trim();
    console.log(authToken);
    if (!authToken) {
      return res.redirect(
        `/login?redirectTo=${encodeURIComponent(req.originalUrl)}`
      );
    }
    const authTokenDecoded = jwt.verify(authToken, config.JWT_ACCESS_KEY);

    if (authTokenDecoded.userId !== userId) {
      return res.status(403).json({ message: 'You cannot accept this invite' });
    }

    const user = await User.findOne({ _id: userId });
    const project = await Project.findOne({ _id: projectId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project  not found',
      });
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.inviteStatus = 'accepted';
    user.projects.push(projectId);
    await user.save();

    project.members.push({ user: userId });
    await project.save();

    res.json({
      success: true,
      message: 'User successfully added to the project!',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
