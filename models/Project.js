import mongoose from "mongoose";
import { Schema, model } from "mongoose";
import User from "./User.js";


const projectSchema = new Schema({
    user:{
        type: Schema.Types.ObjectId,
        ref:User,
        required:true
    },
    name:{
        type: String,
        required: true,
        unique: true
    },
    description:{
        type: String,
        required:true
    }
});


const Project = model('Project', projectSchema);

export default Project;