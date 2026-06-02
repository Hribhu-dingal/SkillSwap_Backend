const Review = require("../model/review");
const { User } = require("../model/user");

const updateUserReputation = async (userId) => {
  const reviews = await Review.find({
    reviewee: userId,
  });

  if (!reviews.length) {
    return;
  }

  const total = reviews.reduce((sum, review) => sum + review.rating, 0);

  const average = total / reviews.length;

  await User.findByIdAndUpdate(userId, {
    reputation: average.toFixed(1),
  });

  return average;
};

module.exports = {
  updateUserReputation,
};
