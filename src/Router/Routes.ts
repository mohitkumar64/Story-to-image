import express , {Response , Request} from "express";
import { HandleStory } from "../controller/Maincontroller";

 export const MainRouter = express.Router();

MainRouter.route('/handleStroy').post(HandleStory);
    
    


