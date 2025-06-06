const mongoose = require('mongoose');
const Campground = require('../models/campground')
const cities = require('./cities')
const {places, descriptors} = require('./seedHelpers');
// const Math = require('math')
// const
mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp')
.then(() => {
    console.log("Connection Open!!!");
})
.catch((err)=>{
    console.log("OH NO ERROR!!");
    console.log(err);
})

const sample = (array) => array[Math.floor(Math.random()*array.length)]


const seedDB = async() => {
    await Campground.deleteMany({});
    for(i=0;i<50;i++){
        const random1000 = Math.floor(Math.random()*1000);
        const price = Math.floor(Math.random()*20)+1;
        const camps = new Campground({
            author : '67d56980982e1adb38967b3b',
            location : `${cities[random1000].city}, ${cities[random1000].state}`,
            title : `${sample(descriptors)} ${sample(places)}`,
            filename: 'k0avpbtsrwcktauijq3u',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia aliquam, cum ipsa repudiandae veritatis eum aperiam magnam animi, nesciunt dolore quo architecto quibusdam illum! Ratione quisquam a consequatur cupiditate eaque!',
            price,
            images: [
                {
                    url: 'https://res.cloudinary.com/djcvk2soy/image/upload/v1748073045/lhysxijh1mld5nzlez6e.jpg',
                    filename: 'lhysxijh1mld5nzlez6e',
                },
                {
                    url: 'https://res.cloudinary.com/djcvk2soy/image/upload/v1748073045/ngailv4qjvgghcfuh2vl.jpg',
                    filename: 'ngailv4qjvgghcfuh2vl',
                }
              ]
        })
        await camps.save();
    }
    mongoose.connection.close();
}


seedDB();