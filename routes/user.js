const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");


const userController = require("../controllers/users");



// Signup form
router.get("/signup", userController.renderSignupForm);
// Signup logic

router.post("/signup", wrapAsync(userController.signup)
);


// Login form
router.get("/login", userController.renderLoginForm);

// Login logic
router.post(
    "/login",
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userController.login
);

router.get("/logout", userController.logout);



// // Login form
// router.get("/login", (req, res) => {
//     res.render("users/login.ejs");
// });

// // Login logic
// router.post(
//     "/login",
//     saveRedirectUrl,
//     passport.authenticate("local", {
//         failureRedirect: "/login",
//         failureFlash: true,
//     }),
//     (req, res) => {
//         req.flash("success", "Welcome to Wanderlust! You are logged in!");
//         let redirectUrl = res.locals.redirectUrl || "/listings";
//         res.redirect(redirectUrl);
//     }
// );

module.exports = router;



// const express = require("express");
// const { register } = require("../models/user");
// const router = express.Router();


// router.get("/signup", (req, res) => {
//     res.render("users/signup.ejs");
// });


// router.post("/signup", async(req, res) => {
// let {username, email, password} = req.body; 
// const newUser = new UserActivation({email, username});
// const registerdUser = await UserActivation.register(newUser, password);
// console.log(registerdUser);
// req.flash("success", "  Welcome to wanderlust!");
// res.redirect("/listings");
// });


// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const User = require("../models/user");   // ✅ yaha User import karo
// const wrapAsync = require("../utils/wrapAsync");
// const passport = require("passport");
// const { saveRedirectUrl } = require("../middleware");


// router.get("/signup", (req, res) => {
//     res.render("users/signup.ejs");
// });

// router.post("/signup", wrapAsync(async (req, res) => {
//      try {

//     let { username, email, password } = req.body; 
//     const newUser = new User({ email, username });   // ✅ User use karo
//     const registeredUser = await User.register(newUser, password);  // ✅ User.register()
//     console.log(registeredUser);
//     req.login(registeredUser, (err) => {
//         if(err) {
//             return next(err);
//         }
//          req.flash("success", "Welcome to Wanderlust!");
//          res.redirect(res,localsName.redirect);
//     })
  
//      } catch(e) {
//         req.flash("error", e.massage);
//         res.redirect("/signup");
//      }
// })
// );
//     router.get("/login", (req, res) => {
//      res.render("users/login.ejs");
// });
    
//      router.post(
//         "/login",
//         saveRedirectUrl,
//         passport.authenticate("local", {
//             failureRedirect: "/login",
//             failureFlash: true,
//         }),

//         async (req, res) => {
//         res.flash("success", "Welcome to wanderlust ! you are logged in!");
//         let redirectUrl = res.locals.RedirectUrl || "listing";
//         res.redirect(redirectUrl);
//         }
//      );

    //  router.get("/logout", (req, res, next) => {
    //     req.logOut((err) => {
    //     if(err){
    //         next(err);
    //     }
    //     req.flash("success", "you are logged out!");
    //     req.redirect("/listings");

    //     });
    //  });

     



  
   module.exports = router;

