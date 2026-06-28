
const express = require("express");
const passport = require("passport");
const OAuth2Strategy = require("passport-oauth2");

const app = express();
app.use(express.json());


passport.use(
  new OAuth2Strategy(
    {
      authorizationURL: "https://example.com/oauth/authorize",
      tokenURL: "https://example.com/oauth/token",
      clientID: "your-client-id",
      clientSecret: "your-client-secret",
      callbackURL: "http://localhost:3000/auth/callback",
    },
    (accessToken, refreshToken, profile, done) => {
      // Here you would look up or create a user in your database
      const user = { accessToken, profile };
      return done(null, user);
    }
  )
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

app.use(passport.initialize());


function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized — please log in first" });
}



function isAuthorized(req, res, next) {
  if (req.user && req.user.profile && req.user.profile.roles.includes("write")) {
    return next();
  }
  res.status(403).json({ message: "Forbidden — you don't have write access" });
}


let variable = "Initial Value";


app.get("/auth", passport.authenticate("oauth2"));


app.get(
  "/auth/callback",
  passport.authenticate("oauth2", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("/");
  }
);

app.get("/read", isAuthenticated, (req, res) => {
  res.json({ variable });
});


app.post("/write", isAuthenticated, isAuthorized, (req, res) => {
  variable = req.body.value;
  res.json({ message: "Value updated", newValue: variable });
});

app.listen(3000, () => {
  console.log("Section 4 running on http://localhost:3000");
  console.log("(OAuth URLs are placeholders — focus on the middleware structure)");
});