import jwt from 'jsonwebtoken';
import { sendInvitationMail } from '../services/sendVerificationMail.js';
import Project from '../models/Project.js';
import User from '../models/User.js';
import { config } from '../config/config.js';

export const inviteUsers = async (req, res, next) => {
  console.log(req);
  const email = req.body.email;
  const projectId = req.body.projectId;

  const user = await User.findOne({ email });

  if (user?.projects?.includes(projectId)) {
    return res.status(400).json({
      success: false,
      message: 'User is already invited to this project',
    });
  }

  const token = jwt.sign({ email, projectId }, config.INVITE_USER_TOKEN_KEY, {
    expiresIn: config.INVITE_USER_TOKEN_EXPIRATION_TIME,
  });

  console.log('invitation-token',token);

  await sendInvitationMail(email, token);

  return res.status(200).json({
    success: true,
    message: 'Invite email sent successfully',
  });
};

export const acceptUsersInvite = async (req, res, next) => {
  console.log(req.query);
  const { token } = req.query;

  if (!token) {
    return res.status(400).json({ message: 'No token provided' });
  }

  try {
    const decodedInvite = jwt.verify(token, config.INVITE_USER_TOKEN_KEY);
    const { email: inviteEmail, projectId } = decodedInvite;
    console.log(projectId);
    const authToken = req.header('Authorization')?.replace('Bearer', '').trim();

    if (!authToken) { // so when there is nt token we can make user go to login 
      return res.redirect(
        `/login?redirectTo=${encodeURIComponent(req.originalUrl)}`
      );
    }

    const decodedAuth = jwt.verify(authToken, config.JWT_ACCESS_KEY);
    const loggedInEmail = decodedAuth.email;
    const loggedInUserId = decodedAuth.userId;

    console.log('Invite Email:', inviteEmail);
    console.log('logged-in User Id:', loggedInUserId);
    console.log('Logged-in Email:', loggedInEmail);
    console.log('Are they equal?', inviteEmail === loggedInEmail);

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

    if (!user.projects.includes(projectId)) {
      user.projects.push(projectId);
      await user.save();
    }

    const memberExists = project.members.some(
      (m) => String(m.user) === String(user._id)
    );

    if (!memberExists) {
      project.members.push({
        user: user._id,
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
      message: 'Invalid or expired invite token',
    });
  }
};
