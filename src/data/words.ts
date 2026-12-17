/** Kata Inggris umum untuk tes cepat. Hanya huruf kecil a sampai z. */
export const WORDS = (
  'the be of and a to in he have it that for they with as not on she at by this we you do but from or which one ' +
  'would all will there say who make when can more if no man out other so what time up go about than into could ' +
  'state only new year some take come these know see use get like then first any work now may such give over think ' +
  'most even find day also after way many must look before great back through long where much should well people ' +
  'down own just because good each those feel seem how high too place little world very still nation hand old life ' +
  'tell write become here show house both between need mean call develop under last right move thing general school ' +
  'never same another begin while number part turn real leave might want point form off child few small since against ' +
  'ask late home interest large person end open public follow during present without again hold govern around possible ' +
  'head consider word program problem however lead system set order eye plan run keep face fact group play stand ' +
  'increase early course change help line'
).split(' ');

/** Mengambil `count` kata acak (boleh berulang, tetapi tidak berturut-turut). */
export function randomWords(count: number, rng: () => number = Math.random): string[] {
  const out: string[] = [];
  while (out.length < count) {
    const w = WORDS[Math.floor(rng() * WORDS.length)];
    if (w !== out[out.length - 1]) out.push(w);
  }
  return out;
}
