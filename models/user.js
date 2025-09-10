// const mangoose = require("mangoose");
// const Schema = mangoose.Schema;
// const passportLocalMangoose = require("passport-local-mangoose")


// const userSchema = new Schema({ 
//     email: {
//         type: String,
//         required: true,
//     }
// });

// userSchema.plugin(passportLocalMangoose);

// module.exports = mangoose.module('user', userSchema);
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({ 
    email: {
        type: String,
        required: true,
        unique: true,   // users ke liye email unique hona chahiye
    }
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
