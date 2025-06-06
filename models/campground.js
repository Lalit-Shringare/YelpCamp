const mongoose = require('mongoose');
const Review = require('./review');
const User = require('./user');

const Schema = mongoose.Schema;

const CampgroundSchema = new Schema({
    title : String,
    price : Number,
    images : [
        {
            url:String,
            filename:String
        }
    ],
    description : String,
    location : String,
    author : {
        type : Schema.Types.ObjectId,
        ref : 'User'
    },
    reviews : [
        {
       type : Schema.Types.ObjectId,
       ref : 'Review'
        }
    ]
})

CampgroundSchema.post('findOneAndDelete', async (doc) => {
    if(doc){
        await Review.deleteMany({
            _id: {
                $in : doc.reviews
            }
        })
    }
})

const Campground = new mongoose.model('Campground',CampgroundSchema);

module.exports = Campground