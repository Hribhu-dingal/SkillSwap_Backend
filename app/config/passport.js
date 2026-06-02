const passport = require("passport");

const GoogleStrategy =
  require("passport-google-oauth20").Strategy;

const { User } =
  require("../model/user");



passport.use(
  new GoogleStrategy(
    {
      clientID:
        process.env.GOOGLE_CLIENT_ID,

      clientSecret:
        process.env.GOOGLE_CLIENT_SECRET,

      callbackURL:
        "http://localhost:3015/api/auth/google/callback",
    },

    async (
      accessToken,
      refreshToken,
      profile,
      done
    ) => {

      try {

        const existingUser =
          await User.findOne({
            email:
              profile.emails[0].value,
          });



        if (existingUser) {
          return done(null, existingUser);
        }



        const newUser =
          await User.create({
            name: profile.displayName,

            email:
              profile.emails[0].value,

            googleId: profile.id,

            image:
              profile.photos[0].value,

            isVerified: true,
          });



        return done(null, newUser);

      } catch (error) {

        return done(error, null);

      }
    }
  )
);



module.exports = passport;