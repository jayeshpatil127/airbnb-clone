  const Listing = require("./models/listing");
  const Review = require("./models/review");
  const ExpressError = require("./utils/ExpressError.js");
  const { ListingSchema, reviewSchema } = require("./schema.js");


  //  Middleware: Check if user is logged in
  module.exports.isLoggedIn = (req, res, next) => {
      if (!req.isAuthenticated()) {
          // Save the page user was trying to visit before login
          req.session.redirectUrl = req.originalUrl;
          req.flash("error", "You must be logged in to access this page!");
          return res.redirect("/login");
      }
      next();
  };

  //  Middleware: Save redirect URL after login
  module.exports.saveRedirectUrl = (req, res, next) => {
      if (req.session.redirectUrl) {
          res.locals.redirectUrl = req.session.redirectUrl;
          delete req.session.redirectUrl; // clear it after using
      } else {
          res.locals.redirectUrl = "/listings"; // fallback default
      }
      next();
  };


  module.exports.isOwner = async (req, res, next) => {
      let { id } = req.params;
      let listing = await Listing.findById(id);

      // Agar listing exist nahi karti
      if (!listing) {
          req.flash("error", "Listing not found!");
          return res.redirect("/listings");
      }

      // Agar logged-in user owner nahi hai
      if (!listing.owner.equals(res.locals.currUser._id)) {
          req.flash("error", "You are not owner of this listing!");
          return res.redirect(`/listings/${id}`);  //  backticks use karo
      }

      next(); // important, warna request ruk jayegi
  };

  //  Validate Listing Middleware
  module.exports.validateListing = (req, res, next) => {
    let { error } = ListingSchema.validate(req.body);
    if (error) {
      let errMsg = error.details.map((el) => el.message).join(",");
      throw new ExpressError(400, errMsg);
    } else {
      next();
    }
  };

  // Validate review
  module.exports.validateReview = (req, res, next) => {
      console.log(req.params.id);
    let { error } = reviewSchema.validate(req.body);
    if (error) {
      let errMsg = error.details.map((el) => el.message).join(",");
      throw new ExpressError(400, errMsg);
    } else {
      next();
    }
  };

  // const Review = require("../models/review");
  // const Listing = require("../models/listing");

  module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewId } = req.params; // listing ID and review ID
    const review = await Review.findById(reviewId);

    if (!review) {
      req.flash("error", "Review not found");
      return res.redirect(`/listings/${id}`);
    }

    // Check if current user is the author
    if (!review.author.equals(req.user._id)) {
      req.flash("error", "You are not the author of this review");
      return res.redirect(`/listings/${id}`);
    }

    next();
  };



// module.exports.isReviewAuthor = async (req, res, next) => {
//     let { id, reviewid } = req.params;
//     let review = await Listing.findById(reviewId);

    
//     if (!review.auther.equals(res.locals.currUser._id)) {
//         req.flash("error", "you are not the auther of this Review");
//         // return res.redirect("/listings");
//         return res.redirect(`/listings/${id}`); 
//     }

    
//     next(); 
// };