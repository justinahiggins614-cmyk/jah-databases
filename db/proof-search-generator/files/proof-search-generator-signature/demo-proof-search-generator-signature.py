
def _tok(s):
    toks=[]; i=0
    while i < len(s):
        ch=s[i]
        if ch.isspace(): i+=1; continue
        if ch.isalpha():
            j=i
            while j<len(s) and (s[j].isalnum() or s[j]=='_'): j+=1
            toks.append(('atom', s[i:j])); i=j; continue
        if s.startswith('<->', i): toks.append(('op','<->')); i+=3; continue
        if s.startswith('->', i): toks.append(('op','->')); i+=2; continue
        if ch in '()!~&|': toks.append(('op','!' if ch=='~' else ch)); i+=1; continue
        raise ValueError('proof: unexpected character "'+ch+'" in statement "'+s+'"')
    toks.append(('end',''))
    return toks
class _P:
    def __init__(self, toks): self.t=toks; self.i=0
    def peek(self): return self.t[self.i]
    def nxt(self): v=self.t[self.i]; self.i+=1; return v
    def parse(self):
        a=self.iff()
        if self.peek()[0]!='end': raise ValueError('proof: trailing input')
        return a
    def iff(self):
        a=self.imp()
        while self.peek()==('op','<->'):
            self.nxt(); a=('iff',a,self.imp())
        return a
    def imp(self):
        a=self.orr()
        if self.peek()==('op','->'):
            self.nxt(); a=('implies',a,self.imp())
        return a
    def orr(self):
        a=self.andd()
        while self.peek()==('op','|'):
            self.nxt(); a=('or',a,self.andd())
        return a
    def andd(self):
        a=self.un()
        while self.peek()==('op','&'):
            self.nxt(); a=('and',a,self.un())
        return a
    def un(self):
        if self.peek()==('op','!'):
            self.nxt(); return ('not',self.un())
        return self.prim()
    def prim(self):
        t=self.peek()
        if t[0]=='atom': self.nxt(); return ('atom',t[1])
        if t==('op','('):
            self.nxt(); a=self.iff()
            if self.peek()!=('op',')'): raise ValueError('proof: expected ")"')
            self.nxt(); return a
        raise ValueError('proof: unexpected token')
def _parse(s): return _P(_tok(s)).parse()
def _str(a):
    k=a[0]
    if k=='atom': return a[1]
    if k=='not':
        inner=_str(a[1]); return '!'+(inner if a[1][0]=='atom' else '('+inner+')')
    if k=='and': return '('+_str(a[1])+' & '+_str(a[2])+')'
    if k=='or': return '('+_str(a[1])+' | '+_str(a[2])+')'
    if k=='implies': return '('+_str(a[1])+' -> '+_str(a[2])+')'
    if k=='iff': return '('+_str(a[1])+' <-> '+_str(a[2])+')'
    return '?'
def _eq(a,b): return _str(a)==_str(b)
def _rule(rule, refs, goal):
    if rule=='reiteration':
        return None if len(refs)==1 and _eq(refs[0],goal) else 'reiteration requires exactly one referenced step identical to this statement'
    if rule=='and-introduction':
        if len(refs)!=2: return 'and-introduction requires exactly two referenced steps'
        if goal[0]!='and': return 'and-introduction conclusion must be a conjunction'
        return None if (_eq(goal[1],refs[0]) and _eq(goal[2],refs[1])) or (_eq(goal[1],refs[1]) and _eq(goal[2],refs[0])) else 'and-introduction conclusion must conjoin the two referenced statements'
    if rule=='and-elimination':
        if len(refs)!=1 or refs[0][0]!='and': return 'and-elimination requires one referenced conjunction'
        return None if _eq(goal,refs[0][1]) or _eq(goal,refs[0][2]) else 'and-elimination conclusion must be one side of the referenced conjunction'
    if rule=='or-introduction':
        if len(refs)!=1: return 'or-introduction requires exactly one referenced step'
        if goal[0]!='or': return 'or-introduction conclusion must be a disjunction'
        return None if _eq(goal[1],refs[0]) or _eq(goal[2],refs[0]) else 'or-introduction conclusion must disjoin the referenced statement with something'
    if rule=='modus-ponens':
        if len(refs)!=2: return 'modus-ponens requires two referenced steps'
        for i in range(2):
            imp=refs[i]; ant=refs[1-i]
            if imp[0]=='implies' and _eq(imp[1],ant) and _eq(imp[2],goal): return None
        return 'modus-ponens requires one referenced implication and its antecedent'
    if rule=='modus-tollens':
        if len(refs)!=2: return 'modus-tollens requires two referenced steps'
        for j in range(2):
            imp=refs[j]; neg=refs[1-j]
            if imp[0]=='implies' and neg[0]=='not' and _eq(neg[1],imp[2]) and goal[0]=='not' and _eq(goal[1],imp[1]): return None
        return 'modus-tollens requires an implication and the negation of its consequent'
    if rule=='disjunctive-syllogism':
        if len(refs)!=2: return 'disjunctive-syllogism requires two referenced steps'
        for k in range(2):
            dis=refs[k]; n=refs[1-k]
            if dis[0]=='or' and n[0]=='not':
                if _eq(n[1],dis[1]) and _eq(goal,dis[2]): return None
                if _eq(n[1],dis[2]) and _eq(goal,dis[1]): return None
        return 'disjunctive-syllogism requires a disjunction and the negation of one disjunct'
    if rule=='hypothetical-syllogism':
        if len(refs)!=2: return 'hypothetical-syllogism requires two referenced steps'
        a1,a2=refs
        if a1[0]=='implies' and a2[0]=='implies' and _eq(a1[2],a2[1]) and goal[0]=='implies' and _eq(goal[1],a1[1]) and _eq(goal[2],a2[2]): return None
        if a2[0]=='implies' and a1[0]=='implies' and _eq(a2[2],a1[1]) and goal[0]=='implies' and _eq(goal[1],a2[1]) and _eq(goal[2],a1[2]): return None
        return 'hypothetical-syllogism requires two implications chained antecedent to consequent'
    if rule=='double-negation':
        if len(refs)!=1: return 'double-negation requires exactly one referenced step'
        if goal[0]=='not' and goal[1][0]=='not' and _eq(goal[1][1],refs[0]): return None
        if refs[0][0]=='not' and refs[0][1][0]=='not' and _eq(refs[0][1][1],goal): return None
        return 'double-negation requires the statement to differ from the referenced step by exactly one double negation'
    return 'unknown rule "'+rule+'"'
_RULES=['modus-ponens','modus-tollens','and-introduction','and-elimination','or-introduction','disjunctive-syllogism','hypothetical-syllogism','double-negation','reiteration']
_ALIAS={'mp':'modus-ponens','mt':'modus-tollens','and-intro':'and-introduction','and-elim':'and-elimination','or-intro':'or-introduction','ds':'disjunctive-syllogism','hs':'hypothetical-syllogism','dn':'double-negation','reit':'reiteration'}
def check_proof(steps):
    errors=[]; seen={}; parsed={}
    for i,st in enumerate(steps):
        sid=str(st.get('id', i+1))
        if sid in seen:
            errors.append({'step': sid, 'message': 'duplicate step id "'+sid+'"'}); continue
        seen[sid]=True
        try:
            ast=_parse(st['statement'])
        except Exception as e:
            errors.append({'step': sid, 'message': str(e)}); continue
        parsed[sid]=ast
        if st.get('kind') in ('premise','assumption'): continue
        if st.get('kind')!='inference':
            errors.append({'step': sid, 'message': 'step kind must be "premise", "assumption", or "inference", got "'+str(st.get('kind'))+'"'}); continue
        rule=_ALIAS.get(str(st.get('rule','')).lower(), str(st.get('rule','')).lower())
        if rule not in _RULES:
            errors.append({'step': sid, 'message': 'unknown or missing inference rule "'+str(st.get('rule'))+'". Supported: '+', '.join(_RULES)}); continue
        frm=st.get('from')
        if not isinstance(frm, list) or len(frm)==0:
            errors.append({'step': sid, 'message': 'inference step must name earlier steps in "from"'}); continue
        refs=[]; bad=False
        for rid in frm:
            rid=str(rid)
            if rid not in parsed:
                errors.append({'step': sid, 'message': 'references unknown or not-yet-proved step "'+rid+'"'}); bad=True; break
            refs.append(parsed[rid])
        if bad: continue
        prob=_rule(rule, refs, ast)
        if prob: errors.append({'step': sid, 'message': prob+' (rule: '+rule+')'})
    if errors: return (False, errors[0]['step'], errors[0]['message'])
    return (True, None, None)
steps=[{'id': '1', 'kind': 'premise', 'statement': 'p'}, {'id': '2', 'kind': 'premise', 'statement': 'p -> q'}, {'id': '3', 'kind': 'inference', 'rule': 'modus-ponens', 'from': ['1', '2'], 'statement': 'q'}]
ok, fs, err = check_proof(steps)
conc = steps[-1]['statement']
prem = ' and '.join(s['statement'] for s in steps if s['kind']=='premise')
if ok:
    print(f"proof of {conc} from {prem} is verified: {len(steps)} steps, conclusion {conc}, verdict pass")
else:
    print(f"proof attempt for {conc} from {prem} fails verification at step {fs}: {err}, verdict fail")

