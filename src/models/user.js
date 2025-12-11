const mongoose = require('mongoose');
const{Schema}= mongoose;
const userSchema = new Schema({
    firstName: {type: String, required: true ,minlength:3,maxlength:30},
    lastName: {type: String,minlength:3,maxlength:30},
    emailId: {type: String, required: true ,unique:true, trim:true,lowercase:true,immutable:true},
    password: {type: String, required: true},
    age: {type: Number, min:1, max  :150},
    role:{type: String, enum:['user','admin'], default:'user'},
    problemsSolved: {type:[String]},
},{timestamps:true});

 const User = mongoose.model('User', userSchema);
module.exports=User;