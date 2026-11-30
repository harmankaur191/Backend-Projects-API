import 'dotenv/config';
import express from 'express';
import Project from '../../models/Project.js';
import authentication from '../../middleware/auth.js'
const router = express.Router();
const secret = process.env.JWT_SECRET;


router.use(authentication);

router.post('/projects', async(req, res)=>{
    try{
        const newProject = await Project.create({
            user:req.user.data._id,
            name:req.body.name,
            description: req.body.description

        });
        return res.status(201).json(newProject);
    }catch(e){
        return res.status(500).json(e);
    }
});

router.get('/projects', async(req, res)=>{
    try{
        const user = req.user.data._id;
        if(!user){
            return res.status(404).json({message: 'User not found!'})
        }

        const projects = await Project.find({user:user}).sort({createdAt: -1});
        return res.json(projects);
    }catch(e){
        return res.status(500).json(e.message);
    }

});


export default router;