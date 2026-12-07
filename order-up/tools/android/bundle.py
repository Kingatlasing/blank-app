import json,os,base64
G='/root/ou2/game'
for r in ['mexican','italian','asian','worldclass','diner']:
    d=json.load(open('%s/rest/%s.json'%(G,r)));models={};ui={}
    keys=set(['vessel_skillet_aluminum','vessel_pot_large_aluminum','vessel_pot_steamer','deep_fryer']+(['vessel_skillet_wok'] if r=='asian' else []))
    for v in d['ing'].values(): keys.update(v['models'])
    for k in keys:
        p='%s/glb/ing_%s.json'%(G,k)
        if os.path.exists(p): models['ing_'+k]=json.load(open(p))
    names=set()
    for m in d['menu']: names.update([m.get('pic'),m.get('icon')])
    for v in d['ing'].values(): names.update([v.get('icon_u'),v.get('icon_p')])
    for n in names:
        if n and os.path.exists('%s/ui/%s.webp'%(G,n)): ui[n]=base64.b64encode(open('%s/ui/%s.webp'%(G,n),'rb').read()).decode()
    json.dump(dict(models=models,ui=ui),open('%s/rest/%s.pack.json'%(G,r),'w'),separators=(',',':'))
    print(r,len(models),len(ui),os.path.getsize('%s/rest/%s.pack.json'%(G,r))//1000,'KB')
