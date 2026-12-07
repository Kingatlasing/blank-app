import json,os,zipfile,subprocess,shutil,glob,re
O='/root/ou2/game/rest';os.makedirs(O,exist_ok=True)
I=json.load(open('/root/oua/ingredients.json'));R=json.load(open('/root/oua/recipes_all.json'))
S=json.load(open('/root/oua/glb/scenes.json'));C=json.load(open('/root/oua/cams_all.json'))
IM=json.load(open('/root/oua/ing_models.json'))
from ingexp import glb2json
REST=[('mexican','El Fuego','mex','31_47','mexican'),('italian',"Stuffolini's",'ita','33_56','italian'),('asian','Kung Fusion','asi','40_58','asian'),
      ('worldclass','Chez Haute','wc','29_45','world_class'),('diner','The Diner','din','38_49','diner')]
STN=dict(board=('cutting_area','Cutting Board'),fryer=('fryer','Fryer'),griddle1=('griddle_01','Griddle'),griddle2=('griddle_02','Griddle 2'),burner1=('grill_01','Stove'),burner2=('grill_02','Stove 2'))
def chain(n):
    out=[];seen=set()
    while isinstance(n,str) and n in I and n not in seen:
        seen.add(n);out.append(n);n=I[n].get('next')
    return out
def slim(n):
    d=I[n];pn=d.get('preparation_name');pn=pn.lstrip('@')[4:] if isinstance(pn,str) and pn.lstrip('@').startswith('str:') else None
    num=lambda x:x if isinstance(x,(int,float)) and not isinstance(x,bool) else None
    nx=d.get('next') if isinstance(d.get('next'),str) and d.get('next') in I else None
    ap=d.get('action_positions');ap=[ap[i] for i in range(0,len(ap),3)] if isinstance(ap,list) and all(isinstance(x,(int,float)) for x in ap) else None
    return dict(prep=pn,vessel=d.get('vessel') if isinstance(d.get('vessel'),str) else None,pt=num(d.get('perfect_time')),n=num(d.get('num_actions')),
                auto=d.get('auto_cook') is True,next=nx,fold=d.get('fold') if isinstance(d.get('fold'),str) else None,
                timer=num(d.get('timer')),models=IM.get(n,[]),ap=ap,
                icon_u=d.get('ticket_icon_unprepared') if isinstance(d.get('ticket_icon_unprepared'),str) else None,
                icon_p=d.get('ticket_icon_prepared') if isinstance(d.get('ticket_icon_prepared'),str) else None)
nice=lambda s:' '.join(w.capitalize() for w in s.replace('_',' ').split())
z=zipfile.ZipFile('/root/oua/x/Android/obb/com.svsgames.orderup/patch.13.com.svsgames.orderup.obb')
index=[]
for rid,name,pre,ck,mus in REST:
    sc=S[pre+'_kitchen'];cams=C[ck]['cams'];st={}
    for k,(node,label) in STN.items():
        nd=sc['nodes'].get(node+'_highlight');
        if not nd: continue
        cam=node+'_cam' if node+'_cam' in cams else 'CookingCam'
        st[k]=dict(pos=[round(x,3) for x in nd['pos']],cam=cam,hl=node+'_highlight',name=label)
    menu=[];ing={}
    for r in R[rid]:
        cook=[c for c in (r['cook'] or []) if c in I]
        if not cook: continue
        for c in cook:
            for n in chain(c): ing[n]=slim(n)
        menu.append(dict(id=r['name'],name=nice(r['name']),cook=cook,price=r['price'] if isinstance(r['price'],int) else 3,
                         special=(r.get('special') or {}).get('name'),spices=(r.get('special') or {}).get('spices')))
    # kitchen model
    for part in ('kitchen','front'):
        src='/root/oua/glb/%s_%s.glb'%(pre,part)
        if os.path.exists(src): glb2json(src,'/root/ou2/game/glb/rest_%s_%s.json'%(pre,part))
    # music
    tracks=[]
    for i in (1,2,3):
        nm='streams/bgm_%s0%d.stm.adr.ogg'%(mus,i)
        if nm in z.namelist():
            open('/tmp/claude-0/m.ogg','wb').write(z.read(nm))
            out='/root/ou2/game/audio/bgm_%s0%d.mp3'%(mus,i)
            if not os.path.exists(out): subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/claude-0/m.ogg','-b:a','96k',out])
            tracks.append('bgm_%s0%d'%(mus,i))
    D=dict(id=rid,name=name,kitchen='rest_%s_kitchen'%pre,front='rest_%s_front'%pre,cams=cams,stations=st,menu=menu,ing=ing,music=tracks)
    json.dump(D,open('%s/%s.json'%(O,rid),'w'),separators=(',',':'))
    index.append(dict(id=rid,name=name,dishes=len(menu)))
    print(rid,len(st),len(menu),len(ing),tracks)
for f in glob.glob('/root/oua/game_glb/*.json'): shutil.copy(f,'/root/ou2/game/glb/')
json.dump(index,open(O+'/index.json','w'))
