// main.ts - direct buildDossier caller (robust repo root via import.meta.url)
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const repoRoot = path.resolve(fileURLToPath(new URL('.', import.meta.url)));
const OUT = process.env.MAKEFUN_OUTPUT_DIR || '/output';

async function main(){
  try{
    // ensure out exists
    fs.mkdirSync(OUT, { recursive: true });

    // copy game/ and screenshots/ from repoRoot into OUT
    const gameSrc = path.join(repoRoot, 'game');
    const shotsSrc = path.join(repoRoot, 'screenshots');
    const gameDest = path.join(OUT, 'game');
    const shotsDest = path.join(OUT, 'screenshots');

    if(fs.existsSync(gameSrc)) fs.cpSync(gameSrc, gameDest, { recursive: true });
    if(fs.existsSync(shotsSrc)) fs.cpSync(shotsSrc, shotsDest, { recursive: true });

    const caps = {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      game_max_files: 993,
      game_max_bytes: 50331648,
      game_path_max_bytes: 1000
    };

    // call buildDossier and write its returned content verbatim
    const dossier = await buildDossier(OUT, caps);
    const dossierPath = path.join(OUT, 'dossier.json');
    fs.writeFileSync(dossierPath, dossier);

    console.log('Dossier created:', dossierPath);
    process.exit(0);
  }catch(err:any){
    // DossierError -> print refusalReport if available
    try{
      if(err && err.name === 'DossierError' && typeof refusalReport === 'function'){
        console.error(refusalReport(OUT, 'game', caps, err));
        process.exit(1);
      }
    }catch(e){}
    console.error(err && err.stack ? err.stack : String(err));
    process.exit(1);
  }
}

main();
