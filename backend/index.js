const isProduction = process.env.NODE_ENV === 'production';

if (!isProduction) {
    require('dotenv').config();
}

const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const passport = require('passport');
const LocalStrategy = require('passport-local');

const { UserModel } = require('./models/UserModel');

const { ExpressError } = require('./utils/ExpressError');

const fundsRouter = require('./routes/fundsRouter');
const holdingsRouter = require('./routes/holdingsRouter');
const ordersRouter = require('./routes/ordersRouter');
const usersRouter = require('./routes/usersRouter');
const watchlistRouter = require('./routes/watchlistRouter');

const PORT = process.env.PORT || 8080;
const url = process.env.MONGO_URL;

if (!url || !process.env.SECRET) {
    console.error("Missing required environment variables: MONGO_URL or SECRET");
    process.exit(1);
}

const app = express();

if (isProduction) {
    app.set("trust proxy", 1);
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const store = MongoStore.create({
    mongoUrl: url,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 60 * 60,
});

store.on("error", (err) => {
    console.log("Error in Mongo Session Store", err);
});

const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,

    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
    }
};

app.use(session(sessionOptions));

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(UserModel.authenticate()));
passport.serializeUser(UserModel.serializeUser());
passport.deserializeUser(UserModel.deserializeUser());

async function main() {
    await mongoose.connect(url);
}

main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

// -----------------------------------------------------------------------------------


app.use("/api/funds", fundsRouter);
app.use("/api/holdings", holdingsRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/users", usersRouter);
app.use("/api/watchlist", watchlistRouter);


// -----------------------------------------------------------------------------------
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, customMsg = "Something went wrong!" } = err;
    console.log(err.message);

    res.status(statusCode).json({ customMsg });
});

app.listen(PORT, () => {
    console.log("Server is listening.");
});
