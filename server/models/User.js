import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,  
    lowercase: true,
    
  },

  phone: {
    type: String,
    required: true,
  },

  dob: {
    type: String,
    default: ""
  },

  gender: {
    type: String,
    
  },

  address: {
    type: String,
    
  },

  password: {
    type: String,
    required: true
  },

  image: {
    type: String,
    
  },
   isAdmin: 
   { type: Boolean, 
    default: false 
  },
});

export default mongoose.model("User", UserSchema);
