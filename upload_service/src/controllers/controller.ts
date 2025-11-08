import type { Request , Response } from "express";
import { generateID, getAllFiles } from "../utils/index.js";
import { simpleGit } from "simple-git";
import path from 'path'
import { fileURLToPath } from "url";
import { uploadFile } from "../utils/upload.js";
import redis from "../redis-queue.js";


export const getGitRepoUrlController = async(req: Request , res: Response) => {
    try {
        const {repoURL} = req.body;

        if(!repoURL){
            res.status(400).json({
                ok : false,
                message : "URL is missing"
            });
            return;
        }

        const uniqueID = generateID();
        
        // clone the project here on server then upload on s3
        const git = simpleGit();
       

        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);

        await git.clone(repoURL , path.join(__dirname , `output/${uniqueID}`));
        
        const files = getAllFiles(path.join(__dirname , `output/${uniqueID}`));
        console.log(files);

        // upload to s3

        files.forEach(async (file) => {
             await uploadFile(file.slice(__dirname.length + 1) , file);
        })

        // add to queue
        redis.lPush("build-queue" , uniqueID);

        res.status(201).json({
            ok : true,
            id : uniqueID
        });
        return;
        
    } catch (error) {
        console.log("error while getting url" , error);
        res.status(400).json({
            ok : false,
            message : "server error",
            error : error
        })
        return;
    }

}