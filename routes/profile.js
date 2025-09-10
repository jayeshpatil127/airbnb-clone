const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("../middleware");
const profileController = require("../controllers/profile");

// Show logged-in user profile
router.get("/", isLoggedIn, profileController.showProfile);

// Edit profile form
router.get("/:id/edit", isLoggedIn, profileController.renderEditForm);

// Update profile (text only)
router.put("/:id", isLoggedIn, profileController.updateProfile);

// Delete profile
router.delete("/:id", isLoggedIn, profileController.destroyProfile);



module.exports = router;
