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


export default router;