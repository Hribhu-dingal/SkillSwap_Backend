const dotenv = require("dotenv").config();
const express = require("express");
const dbcon = require("./app/config/dbcon");
const path = require("path");
const http = require("http")
// const cookieParser = require('cookie-parser')
const cors = require("cors");
const passport = require("./app/config/passport");
const { initializeSocket } = require("./app/socket/socket");

// Swagger
// const swaggerJsDoc = require('swagger-jsdoc');
// const swaggerUi = require('swagger-ui-express');
// const SwaggerOptions = require('./swagger.json');
// const swaggerDocument = swaggerJsDoc(SwaggerOptions);

const app = express();
dbcon();

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use(passport.initialize());
// const isProduction = process.env.NODE_ENV === "production";

// app.use(
//   cors({
//     origin: function (origin, callback) {

//       if (!origin) return callback(null, true);

//       if (origin.startsWith("http://localhost:")) {
//         return callback(null, true);
//       }

//       return callback(new Error("Not allowed by CORS: " + origin));
//     },
//     credentials: true,
//   })
// );

app.use(express.json());
app.use(express.static("public"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));

// socket
// const server = http.createServer(app);
// initializeSocket(server);

// app.use('/form/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const AuthRoute = require("./app/routes/user/AuthRouter");
app.use(AuthRoute);

const ProfileRoute = require("./app/routes/user/ProfileRouter");
app.use(ProfileRoute);

const SkillRoute = require("./app/routes/user/SkillRouter");
app.use(SkillRoute);

const BookingRoute = require("./app/routes/user/BookingRouter");
app.use(BookingRoute);

const WalletRoute = require("./app/routes/user/WalletRouter");
app.use(WalletRoute);

const ChatRoute = require("./app/routes/user/ChatRouter");
app.use(ChatRoute);

const NotificationRoute = require("./app/routes/user/NotificationRouter");
app.use(NotificationRoute);

const ReviewRoute = require("./app/routes/user/ReviewRouter");
app.use(ReviewRoute);

const VideoSessionRoute = require("./app/routes/user/VideoSessionRouter")
app.use(VideoSessionRoute)

const AdminRoute = require('./app/routes/admin/AdminRouter')
app.use("/admin",AdminRoute)

const SuperadminRoute = require('./app/routes/superadmin/SuperadminRouter')
app.use("/superadmin",SuperadminRoute)

// socket
const server = http.createServer(app);
initializeSocket(server);

const port = 3015;

server.listen(port, () => {
  console.log(`Server running successfully at ${port}`);
});