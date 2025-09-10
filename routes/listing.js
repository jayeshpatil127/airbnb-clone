const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
   
    upload.single("listing[image]"),
     validateListing,
    wrapAsync(listingController.createListing)
  );

  // ✅ New route: form to create new listing
router.get("/new", isLoggedIn, listingController.renderNewform );

// router.route("/:id")
//   .get(wrapAsync(listingController.showListing))
//   .put(
//     isLoggedIn,
//     isOwner,
//     upload.single("listing[image]"),
//     validateListing,
//     wrapAsync(listingController.updateListing)
//   )
//   .delete(
//     isLoggedIn,
//     isOwner,
//     wrapAsync(listingController.destroyListing)
//   );

// // ✅ Edit route: form to edit existing listing
// router.get("/:id/edit", 
//   isLoggedIn,
//     isOwner, 
//   wrapAsync(listingController.renderEditForm)
// );

// ✅ Edit route: must come BEFORE /:id
router.get("/:id/edit", 
  isLoggedIn,
  isOwner, 
  wrapAsync(listingController.renderEditForm)
);

router.route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
  );




module.exports = router;















// const express = require("express");
// const router = express.Router();
// const wrapAsync = require("../utils/wrapAsync.js");
// const ExpressError = require("../utils/ExpressError.js");
// const { ListingSchema, reviewSchema } = require("../schema.js");
// const Listing = require("../models/listing");
// const {isLoggedIn} = require("../middleware.js");




// const validateListing = (req, res, next) => {
//   let { error } = ListingSchema.validate(req.body);

//   if (error) {
//     let errMsg = error.details.map((el) => el.message).join(",");
//     throw new ExpressError(400, errMsg);
//   } else {
//     next();
//   }
// };




// //index route show all listings
// router.get("/", wrapAsync(async (req, res) => {
//   const allListing = await Listing.find({});
//   res.render("listings/index", { allListing });

//   }));

//   //New route (show from to create new listing) 
//   router.get("/new", isLoggedIn, (req, res) => {
//   res.render("listings/new.ejs")
// });
// //show route (show individual listing)
// router.get("/:id", wrapAsync(async (req, res) => {
//   let {id} = req.params;
//   const listing = await Listing.findById(id).populate("reviews").populate("owner");
//   if(!listing) {
//      req.flash("error", " Listing you requested for does not exist!");
//      res.redirect("/listings");

//   }
//   console.log(listing);
//   res.render("listings/show.ejs", { listing });
// }));


// //create route(create new listing and save DB)
// router.post("/",  isLoggedIn,validateListing, wrapAsync(async (req, res, next) => {
//   const newListing = new Listing(req.body.listing); 
//   await newListing.save();
//   req.flash("success", " New Listing created!");
//   res.redirect("/listings");
//    })
//   );


// //Edit route
// router.get("/:id/edit", isLoggedIn, wrapAsync(async (req, res) => {
//    let { id } = req.params;
//   const listing = await Listing.findById(id);
//     if(!listing) {
//      req.flash("error", " Listing you requested for does not exist!");
//      res.redirect("/listings");

//   }
//   res.render("listings/edit.ejs", { listing })
// }));

// //update route
// /*app.put("/listings/:id", async (req, res) => {
//   let { id } = req.params;
//  await listing.findByIdAndupdate(id, { ...req.body.listing})
//   res.redirect("/listings");
// })*/

// router.put("/:id", isLoggedIn, validateListing, wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//    req.flash("success", " Listing Updated!");
//   res.redirect("/listings");
// }));

// // delete route
// router.delete("/:id", isLoggedIn, wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   let deletedListing = await Listing.findByIdAndDelete(id);
//   console.log(deletedListing);
//   req.flash("success", " Listing Deleted!");
//   res.redirect("/listings");
// }))

// module.exports = router;