
import "dotenv/config";
import cors from "cors";
import express ,  { Request , Response } from "express";
import { analyzeScene } from "./state/AnalyzeScene";
import { Character, RenderJob, Scene, StoryState } from "./domain";
import { processScene } from "./controller/ProcessScene";
import { getAllDeltas } from "./state/StoreDelte";
import { Enqueue } from "./controller/RenderQueue";
import { MainRouter } from "./Router/Routes";




const app = express();
app.use(cors());


app.use(express.json()); 
app.use((req, res, next) => {
  console.log("Incoming:", req.method, req.url);
  next();
});

app.use('/api/v1/' , MainRouter);

app.get('/check' , (req : Request , res : Response)=>{
  res.send("running ");
})
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Server running with TypeScript 🚀" });
});







// used in testing 

// const text = `Gemini said
// The fluorescent lights of the "Refunds & Returns" desk buzzed with a sound that felt suspiciously like a migraine loading its weapon.

// Gary placed the toaster on the counter with two hands, as if it were made of nitroglycerin.

// "Receipt?" asked Brenda, popping a bubble of gum that smelled like artificial grape and despair.

// "I have it," Gary whispered, sliding a crumpled piece of paper across the laminate. "But look, I don't want the money back. I just need you to take it. Immediately."

// Brenda sighed, tapping her long, acrylic nails on the keyboard. "What's the reason for the return? 'Changed mind'? 'Defective'?"

// "It’s... judgmental," Gary said.

// Brenda stopped typing. She looked at Gary, then down at the stainless steel 4-slice toaster. "The toaster is judgmental."

// "This morning, I put in a bagel," Gary explained, his voice trembling slightly. "And it didn't pop. It just held onto it. And when I tried to pry it out, the digital display didn't show the browning level. It just scrolled the words: 'Carbs again, Gary? Really?'"

// Brenda stared at him. The line behind Gary shifted restlessly. A baby cried.

// Suddenly, the toaster dinged. Not a normal ding, but a low, orchestral chime. The display lit up amber.

// Text scrolled across the small LED screen: SHE’S NOT GOING TO BELIEVE YOU. SHE HATES HER JOB TOO MUCH TO CARE.

// Brenda squinted at the screen. She read the scrolling text. She looked back at Gary.

// "Okay," Brenda said, grabbing her scanner gun. "I’m putting this down as 'Software Glitch.' But you don't get the extended warranty refund because you lost the original box."

// "Keep the money!" Gary backed away, hands raised. "Just put it in a cage!"

// "Next in line," Brenda droned, shoving the toaster onto the conveyor belt behind her, where it immediately began insulting a returned blender.`
// const initialState: StoryState = {
//   characters: {
//     "armin" : {
//       id : "12" ,
//       name : "armin",
//       appearance : {}
//     }
//   },
//   world: {
//     location : "A house" ,
//     environment : "wooden house"
//   }
// };

// const scene1 = {
//     id : "qwe",
//     order : 1 ,
//     text : text ,
//     storyId : "d"
// }


// const fakejob:RenderJob = {
//   jobId : "wwew" ,
//   stateSnapshot : initialState ,
//   status : "pending",
//   id : "2"

// }
      






// const check = async()=>{
//   // await processScene( scene1 , initialState);
//     // console.log(getAllDeltas());
//   Enqueue(fakejob);
    
// } 

      
 
 
 
const start = ()=>{
  app.listen(5000 , ()=>{
    console.log("server is running ");
    
  })
}


start();




