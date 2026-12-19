"""Run inside Blender to cache native frames for the promotional compositor.
Uses EEVEE for the examples' unlit emission materials; preserves native geometry,
cameras, the authored colors and all Blender keyframes.
"""
import bpy,json,sys,time,math
from pathlib import Path
args=sys.argv[sys.argv.index('--')+1:];out=Path(args[0]);start=float(args[1]);end=float(args[2]);out.mkdir(parents=True,exist_ok=True)
scene=bpy.context.scene;scene.render.engine='BLENDER_EEVEE_NEXT';scene.eevee.taa_render_samples=16
# Flat emission artwork needs no indirect light; native EEVEE antialiasing preserves edges.
scene.render.resolution_x=1920;scene.render.resolution_y=1080;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGB';scene.render.image_settings.compression=10
scene.render.fps=60;scene.render.fps_base=1;scene.render.use_stamp=False
clock=time.monotonic();a=round(start*60);b=round(end*60)
for i in range(a,b):
 path=out/f'{i:05d}.png'
 if path.exists():continue
 scene.frame_set(i+1);scene.render.filepath=str(path);bpy.ops.render.render(write_still=True)
 if (i-a)%120==0:print(f'PLATES {out.name}: {i-a}/{b-a} frames, {time.monotonic()-clock:.1f}s',flush=True)
(out/'render.json').write_text(json.dumps({'start':start,'end':end,'fps':60,'frames':b-a,'engine':scene.render.engine,'samples':scene.eevee.taa_render_samples,'resolution':[1920,1080]}))
