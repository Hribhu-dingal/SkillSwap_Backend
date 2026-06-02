const { RtcTokenBuilder, RtcRole } = require("agora-token");

const generateAgoraToken = (channelName, uid) => {
  const appId = process.env.AGORA_APP_ID;

  const appCertificate = process.env.AGORA_APP_CERTIFICATE;

  const role = RtcRole.PUBLISHER;

  const expirationTime = 3600;

  const currentTimestamp = Math.floor(Date.now() / 1000);

  const privilegeExpiredTs = currentTimestamp + expirationTime;

  return RtcTokenBuilder.buildTokenWithUid(
    appId,
    appCertificate,
    channelName,
    uid,
    role,
    privilegeExpiredTs,
  );
};

module.exports = {
  generateAgoraToken,
};
