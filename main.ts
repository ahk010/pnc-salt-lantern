// main.ts - direct import of vendor buildDossier
import * as fs from 'fs';
import * as path from 'path';
import { buildDossier } from './vendor/makefun-game.ts';

const OUT = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const repoRoot = process.cwd();

async function main(){
  try{
    // ensure out
    fs.mkdirSync(OUT, { recursive: true });
    // copy game/ and screenshots/ into OUT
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

    // call buildDossier directly
    // buildDossier returns an object; write it to dossier.json
    const result = await buildDossier(OUT, caps);
    const dossier = path.join(OUT, 'dossier.json');
    fs.writeFileSync(dossier, JSON.stringify(result, null, 2));
    console.log('Dossier created:', dossier);
    console.log('Lines in main.ts:', fs.readFileSync(path.join(process.cwd(),'main.ts'), 'utf8').split('\n').length);
    process.exit(0);
  }catch(err:any){
    // handle DossierError via refusalReport if available
    try{
      if(typeof refusalReport === 'function'){
        console.error(refusalReport(OUT, 'game', caps, err));
        process.exit(1);
      }
    }catch(e){}
    console.error(err && err.stack ? err.stack : String(err));
    process.exit(1);
  }
}

main();
