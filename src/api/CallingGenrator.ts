import axios from "axios";

export async function GenrateImage( Prompt : string){

    try {
            const req = await axios.post("https://22e5-34-53-44-110.ngrok-free.app/generate" , {"prompt" : Prompt} , { responseType: "arraybuffer" });
           
            return req.data ;
    } catch (error : any) {
        console.log("Error in gen function " );
        
    }
   
    
}