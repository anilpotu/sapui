export const privacyShield = (req, res, next) => {
  const authenticatedUserId = req.user?.id;
  const claimedUserId =
    req.params.userId || req.body.userId || req.query.userId || req.params.id;

  if (claimedUserId && claimedUserId !== authenticatedUserId) {
    return res.status(403).json({ message: 'Privacy Shield: access denied' });
  }

  req.contextUserId = authenticatedUserId;
  return next();
};
