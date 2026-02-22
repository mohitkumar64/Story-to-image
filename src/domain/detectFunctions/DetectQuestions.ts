

// function detectMovement(text : string):boolean{
//     return /(walked |left|running |following | climbing | sneak  |flee|traveled to | walked Into | )/i.test(text);
// }

export function detectLocationChange(text: string): boolean {
  const pattern =
    /\b(enter|entered|walked into|leave|left|arrive|arrived|travel|traveled|reach|reached|flee|teleport|teleported|wander|wandered| goes to)\b/i;

  return pattern.test(text);
}


export function detectNewCharacter(
  text: string,
  existingNames: string[]
): boolean {
  const words = text.match(/\b[A-Z][a-z]+\b/g);
  if (!words) return false;

  return words.some(
    name => !existingNames.includes(name)
  );
}

export function detectInjuryOrDeath(text: string): boolean {
  const pattern =
    /\b(injured|wounded|bleeding|blood|broken|fractured|killed|died|dead|fatal)\b/i;

  return pattern.test(text);
}








