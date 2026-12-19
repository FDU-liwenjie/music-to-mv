"""Cache native plates in bounded, resumable Blender jobs. Run prepare.py first."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json,sys,subprocess
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT/'scripts'))
from build_mg import blender_binary
CACHE=ROOT/'.cache/launch';RANGES=[('station',0,12),('clocks',0,12),('retimed',6,12)]
def job(item):
 name,start,end=item;directory=CACHE/name;a=round(start*60);b=round(end*60)
 if all((directory/f'{i:05d}.png').exists() for i in range(a,b)):return
 log=CACHE/f'{name}-{a:05d}.log'
 for attempt in range(2):
  with log.open('w') as out:
   result=subprocess.run([blender_binary(),'--background','--disable-autoexec',str(CACHE/f'{name}.blend'),'--python-exit-code','1','--python',str(ROOT/'launch/render_native.py'),'--',str(directory),str(start),str(end)],stdout=out,stderr=subprocess.STDOUT)
  if result.returncode==0:break
 else:raise RuntimeError(f'Blender exited {result.returncode}: '+log.read_text()[-1800:])
 print(f'{name}: {start:g}–{end:g}s ready',flush=True)
if __name__=='__main__':
 jobs=[(name,s,min(s+2,end)) for name,start,end in RANGES for s in range(start,end,2)]
 with ThreadPoolExecutor(max_workers=2) as pool:list(pool.map(job,jobs))
 for name,start,end in RANGES:
  assert all((CACHE/name/f'{i:05d}.png').exists() for i in range(start*60,end*60)),name
 print('All 1800 native source frames are ready.',flush=True)
