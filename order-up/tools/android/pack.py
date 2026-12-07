import json,os,zipfile,subprocess,shutil,glob,re
O='/root/ou2/game/rest';os.makedirs(O,exist_ok=True)
I=json.load(open('/root/oua/ingredients.json'));R=json.load(open('/root/oua/recipes_all.json'))
S=json.load(open('/root/oua/glb/scenes.json'));C=json.load(open('/root/oua/cams_all.json'))
IM=json.load(open('/root/oua/ing_models.json'))
from ingexp import glb2json,export,base as BASES0
from fuzzy import match as fmatch
import os
MAN={'refried_beans_cook':['u_51_105','u_51_107','u_51_109','u_51_91'],'refried_beans_pour':['u_51_105'],'tortilla_soup_cook':['u_51_113','u_51_115','u_51_117','u_51_91'],
 'tamale_steam':['u_51_57'],'riccioli_boil':['u_55_115','u_55_117','u_55_119','u_55_105'],'ravioli_boil':['u_55_121','u_55_123','u_55_125','u_55_105'],
 'pastina_boil':['u_55_127','u_55_129','u_55_131','u_55_105'],'meatballs_soup':['u_55_153','u_55_155','u_55_157','u_55_147'],'meatballs_boil':['u_55_153','u_55_155','u_55_157'],
 'gnocchi_boil':['u_55_141','u_55_143','u_55_145','u_55_105'],'tomato_sauce_cook':['u_55_149','u_55_149','u_55_149','u_55_147'],'pasta_cream_mix':['u_55_107','u_55_109','u_55_111','u_55_113'],
 'spaghetti_boil':['u_55_107','u_55_109','u_55_111','u_55_105'],'macaroni_boil':['u_66_146','u_66_148','u_66_150','u_66_144'],'cheese_and_mac_cook':['u_66_156','u_66_158','u_66_160','u_66_144'],
 'chili_cook':['u_66_164','u_66_166','u_66_168','u_66_144'],'pho_boil':['u_82_166','u_82_168','u_82_170','u_82_164'],'orange_sauce':['u_82_178','u_82_180','u_82_182','u_82_184'],
 'curry':['u_82_172','u_82_174','u_82_176','u_82_164'],'veal_stew':['u_23_147','u_23_149','u_23_151','u_23_143'],'rice_boil':['u_23_123','u_23_125','u_23_127','u_23_129'],
 'rice_steam':['u_23_163','u_23_165','u_23_167'],'dumplings_steam':['dumplingpot'],'Risotto':['u_55_159','u_55_161','u_55_163']}
GRATE={'mexican':'u_51_143','diner':'u_66_204','italian':'u_55_181','worldclass':'u_55_179','asian':'u_51_143'}
VESSELS=['vessel_skillet_aluminum','vessel_pot_large_aluminum','vessel_pot_steamer','vessel_skillet_wok','vessel_mixing_bowl','deep_fryer','utensil_knife_chef','utensil_grater','utensil_masher']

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
                timer=num(d.get('timer')),models=models_for(n,pn),ap=ap,
                icon_u=d.get('ticket_icon_unprepared') if isinstance(d.get('ticket_icon_unprepared'),str) else None,
                icon_p=d.get('ticket_icon_prepared') if isinstance(d.get('ticket_icon_prepared'),str) else None)
def ensure(m):
    p='/root/ou2/game/glb/ing_%s.json'%m
    if os.path.exists(p) or os.path.exists('/root/oua/game_glb/ing_%s.json'%m):
        if not os.path.exists(p): shutil.copy('/root/oua/game_glb/ing_%s.json'%m,p)
        return True
    if m in BASES0:
        try: return export(m,BASES0[m][0],p)
        except Exception: return False
    return False
CUR=[None]
def models_for(n,pn):
    if n in MAN: return [m for m in MAN[n] if ensure(m)]
    if 'grate' in n and 'ginger' not in n: return [GRATE[CUR[0]]] if ensure(GRATE[CUR[0]]) else []
    ms=IM.get(n,[])
    if not ms:
        fm=[m for m in fmatch(n,pn) if not m.startswith(('picture','photo','partition','spill','pop_up','safe_'))]
        ms=fm[:4]
    return [m for m in ms if ensure(m)]
nice=lambda s:' '.join(w.capitalize() for w in s.replace('_',' ').split())
z=zipfile.ZipFile('/root/oua/x/Android/obb/com.svsgames.orderup/patch.13.com.svsgames.orderup.obb')
index=[]
for rid,name,pre,ck,mus in REST:
    CUR[0]=rid;sc=S[pre+'_kitchen'];cams=C[ck]['cams'];st={}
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
        menu.append(dict(id=r['name'],name=nice(r['name']),pic=r.get('ticket'),icon=r.get('icon'),cook=cook,price=r['price'] if isinstance(r['price'],int) else 3,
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
for v in VESSELS: print(v,ensure(v))
