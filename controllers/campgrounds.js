// MVC - Model View Controllers
//here are the controllers
const Campground=require('../models/campground');


module.exports.index = async (req,res) => {
    const campgrounds = await Campground.find({});
    res.render('campgrounds/index', {campgrounds});
}

module.exports.renderNewForm = (req,res) => {
    res.render('campgrounds/new');
}

module.exports.showCampground = async (req,res) => {
    const {id} = req.params;
    const campground = await Campground.findById(id).populate({
        path :'reviews',
        populate :{
            path : 'author'
        }
    }).populate('author');
    if(!campground){
        req.flash('error', `Campground doesn't exists!!`)
        return res.redirect('/campgrounds');
    }
    res.render('campgrounds/show', {campground});
}

module.exports.renderEditForm = async(req,res) =>{
    const {id} = req.params;
    const campground= await Campground.findById(id);
    if(!campground){
        req.flash('error', `Campground doesn't exists!!`)
        return res.redirect('/campgrounds');
    }
    res.render('campgrounds/edit', {campground});
}

module.exports.updateCampground = async(req,res) => {
    // res.send('it worked!!')
    // console.log('it worked!!')
    const {id} = req.params;
    const campground = await Campground.findByIdAndUpdate(id, {...req.body.campground});//we have spreaded the body using the three dots.
    const imgs = req.files.map(f => ({url: f.path, filename: f.filename}));
    campground.images.push(...imgs);
    await campground.save();
    req.flash('success', 'Successfully updated Campground')
    res.redirect(`/campgrounds/${id}`);
}

module.exports.createCampground = async (req,res,next)=>{
    // if(!req.body.campground) throw new ExpressError('Invalid Campground data', 400);
    const campground = new Campground(req.body.campground);//since we used campground[] in new.ejs
    campground.images = req.files.map(f => ({url: f.path, filename: f.filename}))
    campground.author = req.user._id;
    await campground.save();
    console.log(campground);
    req.flash('success', 'Successfully Created a new Campground!');
    res.redirect(`/campgrounds/${campground._id}`);
}

module.exports.deleteCampground = async (req,res)=> {
    const {id} = req.params;
    await Campground.findByIdAndDelete(id);
    req.flash('success', 'Successfully deleted Campground!');
    res.redirect('/campgrounds');
}