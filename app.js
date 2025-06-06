if(process.env.NODE_ENV !=="production"){
    require('dotenv').config() //config function helps to use the variables in this file
}
console.log(process.env.SECRET)
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Campground=require('./models/campground');
const ejsMate = require('ejs-mate');
const session = require('express-session');
const flash = require('connect-flash');
const ExpressError = require('./utils/ExpressError');
const userRoutes = require('./routes/user');
const campgroundRoutes = require('./routes/campground');
const reviewRoutes = require('./routes/review');
const User = require('./models/user');
const passport = require('passport');
const LocalStrategy = require('passport-local');
// const dbUrl = process.env.DB_URL
const dbUrl = 'mongodb://127.0.0.1:27017/yelp-camp'

const MongoStore = require('connect-mongo');
// mongodb://127.0.0.1:27017/yelp-camp
const app = express();
mongoose.connect(dbUrl)
.then(() => {
    console.log("Mongo Connection Open!!!");
})
.catch((err)=>{
    console.log("OH NO ERROR!!");
    console.log(err);
})
const methodOverride = require('method-override');
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname,'public')));
app.engine('ejs',ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname,'views'));

const store = MongoStore.create({
    mongoUrl: dbUrl,
    touchAfter: 24 * 60 * 60,
    crypto: {
        secret: 'thisshouldbeabettersecret!'
    }
});

store.on("error", function(e){
    console.log("SESSION STORE ERROR", e)
})

const sessionConfig = {
    store,
    name: 'session',
    httpOnly : true,
    secret : 'thisshouldbeabettersecret',
    resave : false,
    saveUninitialized : true,
    cookie: {
        expires : Date.now() + 1000*60*60*24*7,
        maxAge : 1000*60*60*24*7
    }
}
app.use(session(sessionConfig));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next) => {
    res.locals.currentuser = req.user;
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
})
app.use('/',userRoutes)
app.use('/campgrounds', campgroundRoutes)
app.use('/campgrounds/:id/review', reviewRoutes)

app.get('/', (req,res) => {
    res.render('home');
})



app.get('/makeground', async (req,res) => {
    let camp = new Campground({title : 'My Backyard', description : 'Very good'});
    await camp.save();
    // camp = Campground.find({});
    res.send(camp);
})

app.all('*',(req,res,next) => {
    next(new ExpressError('Page Not Found',404));
})
app.use((err,req,res,next) => {
    const {statusCode=500 , message='Something Went Wrong!!'} = err;
    res.status(statusCode).render('error', {err});
})

app.listen(3000, () => {
    console.log('Serving on port 3000!');
})