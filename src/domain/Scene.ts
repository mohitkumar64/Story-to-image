export interface Scene {
  id: string;          // unique identifier
  order: number;       // position in story (0,1,2...)
  text: string;        // raw scene text
  storyId: string;     // parent story
}
