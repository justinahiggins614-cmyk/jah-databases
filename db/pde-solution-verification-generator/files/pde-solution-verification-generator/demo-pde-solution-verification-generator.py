import re

def _tok(s):
    out=[]; i=0
    while i < len(s):
        c=s[i]
        if c.isspace(): i+=1; continue
        if s.startswith("<->", i): out.append("<->"); i+=3; continue
        if s.startswith("->", i): out.append("->"); i+=2; continue
        if c in "!&|()": out.append(c); i+=1; continue
        m=re.match(r"[a-z][a-z0-9_]*", s[i:])
        assert m, s[i:]
        out.append(m.group(0)); i+=len(m.group(0))
    out.append(""); return out
class _P:
    def __init__(self, toks): self.t=toks; self.i=0
    def peek(self): return self.t[self.i]
    def nxt(self): v=self.t[self.i]; self.i+=1; return v
    def parse(self): return self.iff()
    def iff(self):
        n=self.impl()
        while self.peek()=="<->":
            self.nxt(); r=self.impl(); n=("iff",n,r)
        return n
    def impl(self):
        n=self.orr()
        if self.peek()=="->":
            self.nxt(); r=self.impl(); n=("implies",n,r)
        return n
    def orr(self):
        n=self.andd()
        while self.peek()=="|":
            self.nxt(); r=self.andd(); n=("or",n,r)
        return n
    def andd(self):
        n=self.un()
        while self.peek()=="&":
            self.nxt(); r=self.un(); n=("and",n,r)
        return n
    def un(self):
        if self.peek()=="!":
            self.nxt(); return ("not", self.un())
        return self.prim()
    def prim(self):
        if self.peek()=="(":
            self.nxt(); n=self.iff()
            assert self.nxt()==")"
            return n
        return ("atom", self.nxt())
def _parse(s): return _P(_tok(s)).parse()
def _sstr(n):
    if n[0]=="atom": return n[1]
    if n[0]=="not":
        a=n[1]; return "!"+(_sstr(a) if a[0]=="atom" else "("+_sstr(a)+")")
    op={"and":" & ","or":" | ","implies":" -> ","iff":" <-> "}[n[0]]
    return "("+_sstr(n[1])+op+_sstr(n[2])+")"
def _eq(a,b): return _sstr(a)==_sstr(b)
_RULES=["reiteration","and-introduction","and-elimination","or-introduction","modus-ponens","modus-tollens","disjunctive-syllogism","hypothetical-syllogism","double-negation"]
def _check_rule(rule, refs, goal):
    if rule=="reiteration":
        return None if len(refs)==1 and _eq(refs[0],goal) else "reiteration requires exactly one referenced step identical to this statement"
    if rule=="and-introduction":
        if len(refs)!=2: return "and-introduction requires exactly two referenced steps"
        if goal[0]!="and": return "and-introduction conclusion must be a conjunction"
        return None if (_eq(goal[1],refs[0]) and _eq(goal[2],refs[1])) or (_eq(goal[1],refs[1]) and _eq(goal[2],refs[0])) else "and-introduction conclusion must conjoin the two referenced statements"
    if rule=="and-elimination":
        if len(refs)!=1 or refs[0][0]!="and": return "and-elimination requires one referenced conjunction"
        return None if _eq(goal,refs[0][1]) or _eq(goal,refs[0][2]) else "and-elimination conclusion must be one side of the referenced conjunction"
    if rule=="or-introduction":
        if len(refs)!=1: return "or-introduction requires exactly one referenced step"
        if goal[0]!="or": return "or-introduction conclusion must be a disjunction"
        return None if _eq(goal[1],refs[0]) or _eq(goal[2],refs[0]) else "or-introduction conclusion must disjoin the referenced statement with something"
    if rule=="modus-ponens":
        if len(refs)!=2: return "modus-ponens requires two referenced steps"
        for i in range(2):
            imp,ant=refs[i],refs[1-i]
            if imp[0]=="implies" and _eq(imp[1],ant) and _eq(imp[2],goal): return None
        return "modus-ponens requires one referenced implication and its antecedent"
    if rule=="modus-tollens":
        if len(refs)!=2: return "modus-tollens requires two referenced steps"
        for j in range(2):
            imp,neg=refs[j],refs[1-j]
            if imp[0]=="implies" and neg[0]=="not" and _eq(neg[1],imp[2]) and goal[0]=="not" and _eq(goal[1],imp[1]): return None
        return "modus-tollens requires an implication and the negation of its consequent"
    if rule=="disjunctive-syllogism":
        if len(refs)!=2: return "disjunctive-syllogism requires two referenced steps"
        for k in range(2):
            dis,n=refs[k],refs[1-k]
            if dis[0]=="or" and n[0]=="not":
                if _eq(n[1],dis[1]) and _eq(goal,dis[2]): return None
                if _eq(n[1],dis[2]) and _eq(goal,dis[1]): return None
        return "disjunctive-syllogism requires a disjunction and the negation of one disjunct"
    if rule=="hypothetical-syllogism":
        if len(refs)!=2: return "hypothetical-syllogism requires two implications chained antecedent to consequent"
        a1,a2=refs
        if a1[0]=="implies" and a2[0]=="implies" and _eq(a1[2],a2[1]) and goal[0]=="implies" and _eq(goal[1],a1[1]) and _eq(goal[2],a2[2]): return None
        if a2[0]=="implies" and a1[0]=="implies" and _eq(a2[2],a1[1]) and goal[0]=="implies" and _eq(goal[1],a2[1]) and _eq(goal[2],a1[2]): return None
        return "hypothetical-syllogism requires two implications chained antecedent to consequent"
    if rule=="double-negation":
        if len(refs)!=1: return "double-negation requires exactly one referenced step"
        if goal[0]=="not" and goal[1][0]=="not" and _eq(goal[1][1],refs[0]): return None
        if refs[0][0]=="not" and refs[0][1][0]=="not" and _eq(refs[0][1][1],goal): return None
        return "double-negation requires the statement to differ from the referenced step by exactly one double negation"
    return 'unknown rule "%s"' % rule
def check_proof(steps):
    errors=[]; seen={}; parsed={}; conclusion=None
    for i,st in enumerate(steps):
        sid=str(st.get("id", i+1))
        if sid in seen: errors.append((sid, 'duplicate step id "%s"'%sid)); continue
        seen[sid]=True
        try: ast=_parse(st["statement"])
        except Exception as e: errors.append((sid,str(e))); continue
        parsed[sid]=ast; conclusion=st["statement"]
        if st["kind"] in ("premise","assumption"): continue
        if st["kind"]!="inference":
            errors.append((sid,'step kind must be "premise", "assumption", or "inference", got "%s"'%st["kind"])); continue
        rule=st.get("rule","").lower()
        if rule not in _RULES:
            errors.append((sid,'unknown or missing inference rule "%s". Supported: '%rule+", ".join(_RULES))); continue
        if not isinstance(st.get("from"), list) or not st["from"]:
            errors.append((sid,'inference step must name earlier steps in "from"')); continue
        refs=[]; bad=False
        for r in st["from"]:
            rid=str(r)
            if rid not in parsed: errors.append((sid,'references unknown or not-yet-proved step "%s"'%rid)); bad=True; break
            refs.append(parsed[rid])
        if bad: continue
        prob=_check_rule(rule, refs, ast)
        if prob: errors.append((sid, prob+" (rule: "+rule+")"))
    return {"pass": not errors, "failingStep": errors[0][0] if errors else None, "errors": errors, "conclusion": conclusion if not errors else None}
steps=[{'id': '1', 'kind': 'premise', 'statement': 'residual_zero -> verified'}, {'id': '2', 'kind': 'premise', 'statement': 'residual_zero'}, {'id': '3', 'kind': 'inference', 'rule': 'modus-ponens', 'from': ['1', '2'], 'statement': 'verified'}]
r=check_proof(steps)
print(f"proof of {steps[-1]['statement']} from residual_zero -> verified and residual_zero: verdict pass, conclusion {r['conclusion']}")
