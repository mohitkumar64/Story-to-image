import { Character } from "./Character";

export interface ExtractedFacts {
  location: string | "unknown";
  timeOfDay: string | "unknown";
  injury: string | "unknown";
  character : Character | "unknown";
  Prompt : String | "unknown";
}
