import re,json
def lst(seg,key):
    m=re.search(r"'%s' #\d+ NEW #0 (.*?)\) ="%key,seg)
    if not m: return None
    return re.findall(r"'([^']*)' ,",m.group(1))
def fld(seg,key):
    m=re.search(r"'%s' '([^']*)' ="%key,seg);return m.group(1) if m else None
def num(seg,key):
    m=re.search(r"'%s' (#(\d+)|95\.\d+ 11 ([\d.]+) #1 0e|([\d.]+)) ="%key,seg)
    if not m: return None
    if m.group(2): return int(m.group(2))
    if m.group(3): return {'silver_cost':float(m.group(3))}
    return float(m.group(4))
def parse(t):
    segs=re.split(r"[9b]1\.\d+ 02 4d",t);out=[]
    for s in segs[1:]:
        if "'name'" not in s: continue
        base,_,sp=s.partition("'chef_specials'")
        r=dict(name=fld(base,'name'),displayname=fld(base,'displayname'),long=fld(base,'display_long_name'),icon=fld(base,'meal_icon'),
               ticket=fld(base,'ticket_icon'),cost=num(base,'cost'),price=num(base,'price'),tip_spice=num(base,'tip_spice'),
               cook=lst(base,'cooking_ingredients'),plate=lst(base,'plating_ingredients'),refs=lst(base,'ingredient_references'),
               nxt=lst(base,'ingredients_next'),utensils=fld(base,'eating_utensils'),locked=bool(re.search(r"'locked' true",base)),
               model=(re.search(r"'model_variation' @'([^']*)'",base) or [None,None])[1],hide_plate=bool(re.search(r"'hide_plate' true",base)))
        if sp:
            r['special']=dict(name=fld(sp,'name'),displayname=fld(sp,'displayname'),long=fld(sp,'display_long_name'),icon=fld(sp,'meal_icon'),
               ticket=fld(sp,'ticket_icon'),cost=num(sp,'cost'),price=num(sp,'price'),spices=lst(sp,'ingredient_1_spices'))
        out.append(r)
    return out
if __name__=='__main__':
    R={}
    for nm in ['mexican','italian','asian','worldclass','diner','fastfood','fortified_chef']:
        R[nm]=parse(open('/root/oua/rec_%s.txt'%nm).read());print(nm,len(R[nm]))
    json.dump(R,open('/root/oua/recipes_all.json','w'),indent=1)
    for r in R['mexican']: print(r['name'],r['price'],r['cook'],r['plate'],r['model'],(r.get('special') or {}).get('name'),(r.get('special') or {}).get('spices'))
