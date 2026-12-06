// main.ts - custom build wrapper for MakeFun kit
// 作用：把 game/ 和 screenshots/ 复制到 MAKEFUN_OUTPUT_DIR（默认 ./out），
// 然后调用 ./vendor/makefun-game.ts buildDossier 生成 dossier.json

import * as fs from 'fs';
import * as path from 'path';
import { spawnSync } from 'child_process';

const DEFAULT_OUT = process.env.MAKEFUN_OUTPUT_DIR || 'out';

function copyTree(src: string, dest: string){
  // 递归复制目录内容（保留目录结构），忽略不存在的源
  if(!fs.existsSync(src)) return;
  const st = fs.statSync(src);
  if(st.isDirectory()){
    if(!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for(const name of fs.readdirSync(src)){
      const s = path.join(src,name); const d = path.join(dest,name);
      copyTree(s,d);
    }
  } else if(st.isFile()){
    const dir = path.dirname(dest); if(!fs.existsSync(dir)) fs.mkdirSync(dir,{recursive:true});
    fs.copyFileSync(src,dest);
  }
}

function main(){
  const out = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUT;
  // ensure out directory
  if(!fs.existsSync(out)) fs.mkdirSync(out, { recursive: true });

  // copy game/ and screenshots/
  const repoRoot = process.cwd();
  const gameSrc = path.join(repoRoot,'game');
  const shotsSrc = path.join(repoRoot,'screenshots');
  const gameDest = path.join(out, 'game');
  const shotsDest = path.join(out, 'screenshots');

  try{
    copyTree(gameSrc, gameDest);
    copyTree(shotsSrc, shotsDest);
  }catch(e:any){ console.error('Copy error', e && e.message); process.exit(1); }

  // prepare caps
  const caps = {
    text_max_bytes: 163840,
    screenshots: { count: 4, max_bytes: 262144 },
    game: { max_files: 993, max_bytes: 50331648 },
    path_max: 1000
  };

  // call vendor makefun-game.ts buildDossier
  const vendor = path.join(repoRoot,'vendor','makefun-game.ts');
  if(!fs.existsSync(vendor)){
    console.error('vendor/makefun-game.ts not found'); process.exit(1);
  }

  const args = ['--experimental-strip-types', vendor, 'buildDossier', '--outDir', out, '--caps', JSON.stringify(caps)];
  const proc = spawnSync('node', args, { encoding: 'utf8' });
  // forward stdout/stderr
  if(proc.stdout) process.stdout.write(proc.stdout);
  if(proc.stderr) process.stderr.write(proc.stderr);

  if(proc.status !== 0){
    // try to parse refusalReport from stdout or stderr
    const text = (proc.stdout || '') + '\n' + (proc.stderr || '');
    try{
      const j = JSON.parse(text);
      if(j && j.refusalReport){ console.error('DossierError, refusalReport:'); console.error(j.refusalReport); process.exit(1); }
    }catch(e){ /* ignore */ }
    process.exit(proc.status || 1);
  }

  // success: expect dossier.json in out
  const dossier = path.join(out,'dossier.json');
  if(fs.existsSync(dossier)){
    console.log('Dossier created:', dossier);
    console.log('Lines in main.ts:', countLines(path.join(repoRoot,'main.ts')));
    process.exit(0);
  } else {
    console.error('dossier.json not found in', out); process.exit(1);
  }
}

function countLines(p:string){ try{ const s = fs.readFileSync(p,'utf8'); return s.split('\n').length; }catch(e){ return 0; } }

// execute when run directly
main();
