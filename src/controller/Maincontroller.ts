import { StoryState } from "../domain";
import { processScene } from "./ProcessScene"
import { Request , Response } from "express"

export async function HandleStory( req:Request , res : Response) {
    try {
    console.log("h");
        const {text} = req.body;
        const scene1 = {
        id : "nameofStroy",
        order : 1 ,
        text : text ,
        storyId : "d"
    }

    const initialState: StoryState = {
      characters: { 
      },
      world: {  
      }
    };
   
    
   const image =  await  processScene(scene1 , initialState);
    res.set("Content-type" , "image/png")
    res.status(200).send(image);

    } catch (error) {
        res.status(404).json({error : "y"});
        console.log(
            {
                "error" : "from handleStory"  ,
                 
            } , 
            error
        );
        
    }
}