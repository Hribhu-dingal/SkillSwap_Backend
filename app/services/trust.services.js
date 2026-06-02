const TrustScore = require(
  "../model/trustScore"
);



const reduceTrustScore =
  async (
    userId,
    penalty = 5
  ) => {

    let trust =
      await TrustScore.findOne({
        user: userId,
      });

    if (!trust) {

      trust =
        await TrustScore.create({
          user: userId,
        });
    }

    trust.score -= penalty;

    trust.suspiciousActivities += 1;

    await trust.save();

    return trust;
  };



const increaseTrustScore =
  async (
    userId,
    reward = 1
  ) => {

    let trust =
      await TrustScore.findOne({
        user: userId,
      });

    if (!trust) {

      trust =
        await TrustScore.create({
          user: userId,
        });
    }

    trust.score += reward;

    if (trust.score > 100) {
      trust.score = 100;
    }

    await trust.save();

    return trust;
  };

module.exports = {
  reduceTrustScore,
  increaseTrustScore,
};