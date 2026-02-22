export interface CharacterAppearance {
  hair?: string;
  eyes?: string;
  clothes?: string;
  age?: string;
}

export interface Character {
  id :string
  name: string;
  appearance: CharacterAppearance;
  status?: string[];
}