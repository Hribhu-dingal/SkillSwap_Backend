const Streak = require("../model/streak");

const { creditTokens } = require("./wallet.service");

const updateUserStreak = async (userId) => {
  let streak = await Streak.findOne({
    user: userId,
  });

  if (!streak) {
    streak = await Streak.create({
      user: userId,
    });
  }

  const today = new Date();

  const lastActive = streak.lastActiveDate;

  if (!lastActive) {
    streak.currentStreak = 1;
  } else {
    const diff = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));

    if (diff === 1) {
      streak.currentStreak += 1;
    } else if (diff > 1) {
      streak.currentStreak = 1;
    }
  }

  streak.lastActiveDate = today;

  if (streak.currentStreak > streak.longestStreak) {
    streak.longestStreak = streak.currentStreak;
  }

  await streak.save();

  // reward every 7 days

  if (streak.currentStreak % 7 === 0) {
    await creditTokens({
      userId,
      amount: 20,
      source: "streak",
      description: "7-day learning streak reward",
    });
  }

  return streak;
};

module.exports = {
  updateUserStreak,
};
