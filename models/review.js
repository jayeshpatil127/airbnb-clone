const mongoose = require("mongoose");


const reviewSchema = new mongoose.Schema({
    comment: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,  
        ref: "User",
        required: true
    }
});

const Review = mongoose.model("Review", reviewSchema);
module.exports = Review;









// / const mongoose = require('mongoose');
// // const schema = mongoose.Schema;
// const reviewSchema = new mongoose.Schema({
//     comment: String,
//     rating: { type: Number, min: 1, max: 5 }
// });
// module.exports = mongoose.model("Review", reviewSchema);

// // const reviewSchema = new schema( {
// //     comment: String,
// //     rating: {
// //         type: Number,
// //         min:1,
// //         max:5,
    
//     // },
//     // createdAt: {
//     //     type: date,
//     //     default: date.now()
//     // }

// // });

// module.exports = mongoose.model("Review", reviewSchema);