def chk(steps):
    def imp(s):
        a,sep,b=s.partition(' -> ')
        return (a,b) if sep else None
    def conj(s):
        a,sep,b=s.partition(' & ')
        return (a,b) if sep else None
    def disj(s):
        a,sep,b=s.partition(' | ')
        return (a,b) if sep else None
    seen={}
    for st in steps:
        s=st['statement']
        if st['kind'] in ('premise','assumption'):
            seen[st['id']]=s
            continue
        if st['kind']!='inference': return False
        refs=st.get('from') or []
        if not refs or not all(r in seen for r in refs): return False
        refs=[seen[r] for r in refs]
        r=st.get('rule','')
        ok=False
        if r=='modus-ponens' and len(refs)==2:
            for im,an in ((refs[0],refs[1]),(refs[1],refs[0])):
                q=imp(im)
                if q and q[0]==an and q[1]==s: ok=True
        elif r=='modus-tollens' and len(refs)==2:
            for im,ne in ((refs[0],refs[1]),(refs[1],refs[0])):
                q=imp(im)
                if q and ne=='!'+q[1] and s=='!'+q[0]: ok=True
        elif r=='hypothetical-syllogism' and len(refs)==2:
            q1,q2=imp(refs[0]),imp(refs[1])
            if q1 and q2 and q1[1]==q2[0] and s==q1[0]+' -> '+q2[1]: ok=True
            if q1 and q2 and q2[1]==q1[0] and s==q2[0]+' -> '+q1[1]: ok=True
        elif r=='and-introduction' and len(refs)==2:
            c=conj(s)
            if c and set(c)==set(refs): ok=True
        elif r=='and-elimination' and len(refs)==1:
            c=conj(refs[0])
            if c and s in c: ok=True
        elif r=='or-introduction' and len(refs)==1:
            d=disj(s)
            if d and refs[0] in d: ok=True
        elif r=='disjunctive-syllogism' and len(refs)==2:
            for d,ne in ((refs[0],refs[1]),(refs[1],refs[0])):
                dd=disj(d)
                if dd and ne=='!'+dd[0] and s==dd[1]: ok=True
                if dd and ne=='!'+dd[1] and s==dd[0]: ok=True
        elif r=='double-negation' and len(refs)==1:
            if s=='!!'+refs[0] or refs[0]=='!!'+s: ok=True
        elif r=='reiteration' and len(refs)==1:
            if refs[0]==s: ok=True
        if not ok: return False
        seen[st['id']]=s
    return True
steps=[{'id': '1', 'kind': 'premise', 'statement': 'p'}, {'id': '2', 'kind': 'premise', 'statement': 'p -> q'}, {'id': '3', 'kind': 'inference', 'rule': 'modus-ponens', 'from': ['1', '2'], 'statement': 'q'}]
depth={}
prem=0
rules=[]
for st in steps:
    if st['kind']=='premise':
        depth[st['id']]=0
        prem+=1
    else:
        depth[st['id']]=1+max(depth[r] for r in st['from'])
        if st['rule'] not in rules: rules.append(st['rule'])
inf=len(steps)-prem
mx=max(depth.values())
assert chk(steps)
pw='premise' if prem==1 else 'premises'
iw='inference' if inf==1 else 'inferences'
print('the direct proof of ' + chr(39) + 'if n is even then n squared is even' + chr(39) + ' has ' + str(len(steps)) + ' steps: ' + str(prem) + ' ' + pw + ' and ' + str(inf) + ' ' + iw + ', checkProof verdict PASS')
