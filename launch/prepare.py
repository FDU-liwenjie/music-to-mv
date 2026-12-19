"""Build the real Blender source scenes used in the 30-second project trailer."""
import copy,json,subprocess,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];CACHE=ROOT/'.cache/launch'
def prepare():
 CACHE.mkdir(parents=True,exist_ok=True)
 subprocess.run([sys.executable,str(ROOT/'examples/night-train/make_audio.py')],check=True)
 scores={}
 for short,folder in [('station','mg-rain-station'),('clocks','mg-out-of-time')]:
  score=json.loads((ROOT/'examples'/folder/'motion.json').read_text());score['fps']=60;scores[short]=score
 scores['retimed']=copy.deepcopy(scores['clocks'])
 rotor=next(o for o in scores['retimed']['cues'][0]['objects'] if o['id']=='Right-Rotor')
 key=next(k for k in rotor['keys'] if k['t']==6.84);key['t']=8.04
 for name,score in scores.items():
  path=CACHE/f'{name}.motion.json';path.write_text(json.dumps(score,indent=2)+'\n')
  subprocess.run([sys.executable,str(ROOT/'scripts/build_mg.py'),str(path),'--output',str(CACHE/f'{name}.blend')],check=True)
 manifest={'fps':60,'source_examples':['examples/mg-rain-station/motion.json','examples/mg-out-of-time/motion.json'],'edit':{'object':'Right-Rotor','property':'keyframe.t','before':6.84,'after':8.04,'rotation_degrees':-104},'plates':{'station':[0,12],'clocks':[0,12],'retimed':[6,12]}}
 (CACHE/'sources.json').write_text(json.dumps(manifest,indent=2)+'\n')
 print('Source scenes built. Retimed variant changes exactly one keyframe time.',flush=True)
if __name__=='__main__':prepare()
