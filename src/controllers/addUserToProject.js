import jwt from 'jsonwebtoken';
import tokenGenerator from '../utils/tokenGenerator.js';
import { sendInvitationMail } from '../services/sendVerificationMail.js';
import Project from '../models/Project.js';
import User from '../models/User.js';

export const inviteUsers = async (email, projectId) => {
  const user = User.findOne({ email });

  if (!user) {
    await User.create({
      email,
      inviteStatus: 'pending',
    });
  }

  // invite token
  const token = tokenGenerator(user._id, '12345', '1d'); // kept this harcded need to use ENV for thi

  // now this token is needed to be sent to the user via email
  await sendInvitationMail(email, token);

  user.inviteStatus = 'pending';
  await user.save;

  return { success: true, message: 'Invitation sent successfully!' };
};

const acceptUsersInvite = async (req, res, next) => {
  const { token } = req.query;

  if (!token) {
    res.status(400).json({
      message: 'No token provided',
    });

    const jwtToken = req.header('Authorization')?.replace('Bearer', '');

    if (!jwtToken) {
      return res.redirect(
        `/login?=redirectTo=${encodeURIComponent(req.originalUrl)}`
      ); // trying to redirect to the  login if no token present
    }
  }

  try {
    const decoded = jwt.verify(token, INVITE_USER_TOKEN_EXPIRATION); // this is invite token decded

    const { userId, projectId } = decoded;

    const decodedJwt = jwt.verify(jwtToken, process.env.JWT_SECRET); // Decode the user's JWT token to check if the user is same as that trying to log in
    if (decodedJwt.userId !== userId) {
      return res.status(403).json({ message: 'You cannot accept this invite' }); // frbudden
    }

    const user = User.findOne({ userId });
    const Project = Project.findOne({ projectId });

    if (!user || !!project) {
      return res.status(404).json({
        success: false,
        message: 'project or user not found',
      });
    }

    user.role = 'member';
    user.inviteStatus = 'accepted';
    user.projects.push(projectId);
    await user.save();

    Project.members.push({ user: userId, role: 'member' });
    await Project.save();

    res.json({
      success: true,
      message: 'User successfully added to the project!',
    });
  } catch (error) {}
};
