const User = require("../models/user");
const Listing = require("../models/listing");
const profileController = require("../controllers/profile");

















const ExpressError = require("../utils/ExpressError");

// -------------------------
// Show Profile
// -------------------------
module.exports.showProfile = async (req, res, next) => {
  const id = req.params.id || req.user._id; // /profile/:id ya /profile
  const user = await User.findById(id);
  if (!user) {
    return next(new ExpressError(404, "User not found"));
  }
  const listings = await Listing.find({ owner: user._id });
  res.render("profile/show", { user, listings });
};

// -------------------------
// Render Edit Form
// -------------------------
module.exports.renderEditForm = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id);
  if (!user) {
    req.flash("error", "User not found!");
    return res.redirect("/listings");
  }
  res.render("profile/edit", { user });
};

// -------------------------
// Update Profile (text only, no image)
// -------------------------
module.exports.updateProfile = async (req, res) => {
  const { id } = req.params;
  const userData = req.body.user; // req.body.user expected

  if (!userData) {
    req.flash("error", "Invalid form submission!");
    return res.redirect(`/profile/${id}/edit`);
  }

  await User.findByIdAndUpdate(id, userData, { new: true });

  req.flash("success", "Profile updated!");
  res.redirect(`/profile`);
};

// -------------------------
// Delete Profile
// -------------------------
module.exports.destroyProfile = async (req, res) => {
  const { id } = req.params;
  await User.findByIdAndDelete(id);
  req.flash("success", "Profile deleted!");
  res.redirect("/listings");
};




// const ExpressError = require("../utils/ExpressError");



// Show Profile
























// module.exports.showProfile = async (req, res, next) => {
//   const id = req.params.id || req.user._id; // /profile/:id या /profile
//   const user = await User.findById(id);
//   if (!user) {
//     return next(new ExpressError(404, "User not found"));
//   }
//   const listings = await Listing.find({ owner: user._id });
//   res.render("profile/show", { user, listings }); // 👈 path updated
// };

// // Render Edit Form
// module.exports.renderEditForm = async (req, res) => {
//   const { id } = req.params;
//   const user = await User.findById(id);
//   if (!user) {
//     req.flash("error", "User not found!");
//     return res.redirect("/listings");
//   }
//   res.render("profile/edit", { user }); // 👈 path updated
// };







// // ✅ Update Profile
// module.exports.updateProfile = async (req, res) => {
//   const { id } = req.params;

//   // Agar file upload ho rahi hai to multer ka req.file exist karega
//   // Aur text fields ke liye req.body.user
//   const userData = req.body.user; 

//   if (!userData) {
//     req.flash("error", "Invalid form submission!");
//     return res.redirect(`/profile/${id}/edit`);
//   }

//   const user = await User.findByIdAndUpdate(id, userData, { new: true });

//   // Profile picture update
//   if (req.file) {
//     user.profilePic = { url: req.file.path, filename: req.file.filename };
//     await user.save();
//   }

//   req.flash("success", "Profile updated!");
//   res.redirect(`/profile`);
// };


// // ✅ Delete Profile
// module.exports.destroyProfile = async (req, res) => {
//   const { id } = req.params;
//   await User.findByIdAndDelete(id);
//   req.flash("success", "Profile deleted!");
//   res.redirect("/listings");
// };
