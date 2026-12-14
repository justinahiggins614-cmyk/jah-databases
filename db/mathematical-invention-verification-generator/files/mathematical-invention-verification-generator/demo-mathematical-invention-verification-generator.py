def parse_stmt(s):
    s = s.replace(" ", "")
    if "->" in s:
        l, r = s.split("->", 1)
        return ("imp", parse_stmt(l), parse_stmt(r))
    if "&" in s:
        l, r = s.split("&", 1)
        return ("and", parse_stmt(l), parse_stmt(r))
    if s.startswith("!!"):
        return ("not", ("not", parse_stmt(s[2:])))
    if s.startswith("!"):
        return ("not", parse_stmt(s[1:]))
    return ("atom", s)
def check_proof(steps):
    proven = {}
    errs = []
    for (i, kind, stmt, rule, frm) in steps:
        t = parse_stmt(stmt)
        if kind in ("premise", "assumption"):
            proven[i] = t
            continue
        refs = [proven.get(f) for f in frm]
        if any(r is None for r in refs):
            errs.append(i)
            continue
        ok = False
        if rule == "modus-ponens" and len(refs) == 2:
            for a, b in ((refs[0], refs[1]), (refs[1], refs[0])):
                if a[0] == "imp" and a[1] == b and a[2] == t:
                    ok = True
        elif rule == "and-introduction" and len(refs) == 2:
            if t[0] == "and" and ((t[1] == refs[0] and t[2] == refs[1]) or (t[1] == refs[1] and t[2] == refs[0])):
                ok = True
        elif rule == "hypothetical-syllogism" and len(refs) == 2:
            a, b = refs
            if a[0] == "imp" and b[0] == "imp" and a[2] == b[1] and t[0] == "imp" and t[1] == a[1] and t[2] == b[2]:
                ok = True
        elif rule == "double-negation" and len(refs) == 1:
            if (t[0] == "not" and t[1][0] == "not" and t[1][1] == refs[0]) or (refs[0][0] == "not" and refs[0][1][0] == "not" and refs[0][1][1] == t):
                ok = True
        elif rule == "reiteration" and len(refs) == 1:
            if refs[0] == t:
                ok = True
        if ok:
            proven[i] = t
        else:
            errs.append(i)
    return errs
steps = [('1', 'premise', 'p', '', []), ('2', 'premise', 'p -> q', '', []), ('3', 'inference', 'q', 'modus-ponens', ['1', '2'])]
errs = check_proof(steps)
n = len(steps)
rule = 'modus-ponens'
rule_words = 'modus ponens'
premises_text = 'p and p implies q'
conclusion_text = 'q'
print(f'proof verified: {conclusion_text} follows from {premises_text} by {rule_words} ({n} steps, 0 errors)' if not errs else f'proof rejected: {len(errs)} error{"s" if len(errs) != 1 else ""} in {n} steps \u2014 step {errs[0]} does not follow by {rule}')
