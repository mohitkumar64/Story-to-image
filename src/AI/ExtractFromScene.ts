
import { GoogleGenAI } from "@google/genai";
import { ExtractedFacts } from "../domain";
import { StoryState } from "../domain";
import axios from "axios";

const ai = new GoogleGenAI({});


export async function extractFactsFromScene(
  sceneText: string
): Promise<ExtractedFacts> {
 
//    const response = await ai.models.generateContent({
//     model: "gemini-3-flash-preview",
//     contents: `You extract explicit facts from narrative text.
// Only extract facts explicitly stated.
// Do not infer.
// If not stated, return "unknown".
// Return ONLY valid JSON.

// Extract the following fields:

// location
// timeOfDay
// injury


// Also extract:

// character: the name of the character explicitly mentioned in the scene.
// If no specific character is mentioned, return "unknown".
// Do not infer from pronouns.

// Scene:
// """
// ${sceneText}
// """

// Return JSON with exactly this structure:
// {
//   "character" : ".."
//   "location": "...",
//   "timeOfDay": "...",
//   "injury": "..."
// }
// `

//   });
 
  const response = await axios.post('https://ranae-euphemistic-sequently.ngrok-free.dev/getText' , {text : sceneText})


  const content = response.data;
  console.log({"from ai" : content});
  
  
  

if(!content){
  throw new Error("ai issue")
}
  try {
    // const parsed = JSON.parse(content);

    return {
      character : content.data.character?? "unknown" ,
      location: content.data.location ?? "unknown",
      timeOfDay: content.data.timeOfDay ?? "unknown",
      injury: content.data.injury ?? "unknown",
      Prompt : content.data.Prompt ?? "unknown"
    };
  } catch {
    // Hard fail-safe
    return {
       character :"unknown" ,
      location: "unknown",
      timeOfDay: "unknown",
      injury: "unknown" ,
     Prompt :  "unknown"
    };
  }
}


export async function buildPromptFromState(
  stateSnapshot: StoryState
): Promise<string> {
  console.log("build prompt.....");
  console.log( stateSnapshot);
  



  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
       config: {
            responseMimeType : "application/json"
       } ,
      
   
    contents: `
You are an image prompt generator.

You must ONLY use the provided story state.
Do not invent characters.
Do not add details not present in the state.
Be visually descriptive but strictly grounded.

StoryState:
${JSON.stringify(stateSnapshot, null, 2)}

Return JSON:
{
  "prompt": "..."
}
`
  });

  const rawText = result.text;

  if (!rawText) {
    throw new Error("Empty response from prompt builder");
  }

  try {
    const parsed = JSON.parse(rawText);
    
    

    if (!parsed.prompt || typeof parsed.prompt !== "string") {
      throw new Error("Invalid prompt structure");
    }
   
    
    return parsed.prompt;
  } catch (err) {
    console.error("Prompt parse error:", rawText);
    throw err;
  }
}
