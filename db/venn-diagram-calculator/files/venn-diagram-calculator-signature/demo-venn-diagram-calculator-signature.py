"""Demo program for the Venn Diagram Calculator Database (venn-diagram-calculator-signature).
Run: python3 demo-venn-diagram-calculator-signature.py
The calculator computes from the numbers given.
"""
# venn-diagram-calculator-signature record 1: What A Venn Diagram Calculator Is

import math, re, random

def _int_ok(v):
    return isinstance(v, int) and not isinstance(v, bool)

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v)
    return str(v)

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "two":
        a, b, both, u = inp.get("a"), inp.get("b"), inp.get("both"), inp.get("u")
        for v in (a, b, both, u):
            if not _int_ok(v) or v < 0:
                return {"error": "Every size must be a whole number that is not negative."}
        if both > min(a, b):
            return {"error": "The overlap is larger than a circle."}
        union = a + b - both
        if union > u:
            return {"error": "The union is larger than the universe."}
        return {"only_a": a - both, "only_b": b - both, "both": both,
                "neither": u - union, "union": union}
    if mode == "three":
        a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
        ab, ac, bc = inp.get("ab"), inp.get("ac"), inp.get("bc")
        abc, u = inp.get("abc"), inp.get("u")
        for v in (a, b, c, ab, ac, bc, abc, u):
            if not _int_ok(v) or v < 0:
                return {"error": "Every size must be a whole number that is not negative."}
        if ab > min(a, b) or ac > min(a, c) or bc > min(b, c):
            return {"error": "A pair overlap is larger than a circle."}
        if abc > min(ab, ac, bc):
            return {"error": "The centre is larger than a pair overlap."}
        only_a = a - ab - ac + abc
        only_b = b - ab - bc + abc
        only_c = c - ac - bc + abc
        if only_a < 0 or only_b < 0 or only_c < 0:
            return {"error": "A circle is smaller than its overlaps."}
        union = a + b + c - ab - ac - bc + abc
        if union > u:
            return {"error": "The union is larger than the universe."}
        return {"only_a": only_a, "only_b": only_b, "only_c": only_c,
                "ab_only": ab - abc, "ac_only": ac - abc, "bc_only": bc - abc,
                "all_three": abc, "neither": u - union, "union": union}
    return {"error": "Mode must be two or three."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "two":
        return (f"Only A holds {_fmt(res['only_a'])}, only B holds {_fmt(res['only_b'])}, "
                f"both hold {_fmt(res['both'])}, and neither holds {_fmt(res['neither'])}.")
    return (f"Only A holds {_fmt(res['only_a'])}, only B holds {_fmt(res['only_b'])}, "
            f"only C holds {_fmt(res['only_c'])}, A and B only hold {_fmt(res['ab_only'])}, "
            f"A and C only hold {_fmt(res['ac_only'])}, B and C only hold {_fmt(res['bc_only'])}, "
            f"all three hold {_fmt(res['all_three'])}, and neither holds {_fmt(res['neither'])}.")

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "two":
        return (f"A holds {_fmt(inp.get('a'))}, B holds {_fmt(inp.get('b'))}, both hold {_fmt(inp.get('both'))}: "
                f"only A is {_fmt(res['only_a'])}, only B is {_fmt(res['only_b'])}, neither is {_fmt(res['neither'])}.")
    return (f"A holds {_fmt(inp.get('a'))}, B holds {_fmt(inp.get('b'))}, C holds {_fmt(inp.get('c'))}: "
            f"only A is {_fmt(res['only_a'])}, only B is {_fmt(res['only_b'])}, only C is {_fmt(res['only_c'])}, "
            f"neither is {_fmt(res['neither'])}.")

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode == "two":
        for k in ("a", "b", "both", "u"):
            v = inp.get(k)
            if not _int_ok(v) or v < 0:
                return f"{_fmt(v)} is rejected: {res['error']}"
        bad = inp.get("both")
    else:
        for k in ("a", "b", "c", "ab", "ac", "bc", "abc", "u"):
            v = inp.get(k)
            if not _int_ok(v) or v < 0:
                return f"{_fmt(v)} is rejected: {res['error']}"
        bad = inp.get("abc")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b, both, u = inp.get("a"), inp.get("b"), inp.get("both"), inp.get("u")
    return [f"Only A holds {_fmt(a)} minus {_fmt(both)}, which is {_fmt(res['only_a'])}.",
            f"Only B holds {_fmt(b)} minus {_fmt(both)}, which is {_fmt(res['only_b'])}.",
            f"Both holds {_fmt(both)}.",
            f"The union holds {_fmt(res['only_a'])} plus {_fmt(res['only_b'])} plus {_fmt(both)}, which is {_fmt(res['union'])}.",
            f"Neither holds {_fmt(u)} minus {_fmt(res['union'])}, which is {_fmt(res['neither'])}."]

def alt_line(inp, res):
    a, b, both = inp.get("a"), inp.get("b"), inp.get("both")
    return f"The union is {_fmt(a)} plus {_fmt(b)} minus {_fmt(both)}, which is {_fmt(res['union'])}."

def alt_agrees(inp, res):
    return inp.get("a") + inp.get("b") - inp.get("both") == res["union"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("only_a", "only_b", "only_c", "ab_only", "ac_only", "bc_only",
              "all_three", "both", "neither", "union"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 100)
        b = rng.randrange(0, 100)
        both = rng.randrange(0, min(a, b) + 1)
        if a + b - both > 50:
            over += 1
    return f"100 venn diagrams: {over} with a union over 50 and {100 - over} at or under it."

inputs = {'mode': 'two', 'a': 40, 'b': 20, 'both': 10, 'u': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

