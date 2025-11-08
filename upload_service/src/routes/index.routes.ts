import { Router } from "express";
import { getGitRepoUrlController } from "../controllers/controller.js";

const indexRouter = Router();

indexRouter.post('/send-git-repo-url', getGitRepoUrlController)


export default indexRouter;