"""Demo program for the Set Theory Calculator Database (set-theory-calculator-signature).
Run: python3 demo-set-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# set-theory-calculator-signature record 1: What A Set Theory Calculator Is

import math, re, random

def _set_ok(v):
    if not isinstance(v, list) or len(v) > 20:
        return False
    for x in v:
        if not isinstance(x, int) or isinstance(x, bool) or x < 0 or x > 999:
            return False
    return len(set(v)) == len(v)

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

def _set_str(vals):
    if len(vals) == 0:
        return "the empty set"
    return "{" + ", ".join(_fmt(v) for v in sorted(vals)) + "}"

def calc_compute(inp):
    mode = inp.get("mode")
    a = inp.get("a")
    b = inp.get("b")
    if mode in ("union", "intersection", "difference", "symmetric_difference", "cartesian", "subset"):
        if not _set_ok(a):
            return {"error": "A set holds whole numbers from zero to 999, each once, at most twenty of them."}
        if not _set_ok(b):
            return {"error": "A set holds whole numbers from zero to 999, each once, at most twenty of them."}
    if mode == "union":
        u = sorted(set(a) | set(b))
        return {"union": u, "size": len(u)}
    if mode == "intersection":
        inter = sorted(set(a) & set(b))
        return {"intersection": inter, "size": len(inter)}
    if mode == "difference":
        d = sorted(set(a) - set(b))
        return {"difference": d, "size": len(d)}
    if mode == "symmetric_difference":
        s = sorted(set(a) ^ set(b))
        return {"symmetric_difference": s, "size": len(s)}
    if mode == "complement":
        if not _set_ok(a):
            return {"error": "A set holds whole numbers from zero to 999, each once, at most twenty of them."}
        u = inp.get("u")
        if not _set_ok(u):
            return {"error": "The universe holds whole numbers from zero to 999, each once, at most twenty of them."}
        if not set(a) <= set(u):
            return {"error": "The set is not inside its universe."}
        c = sorted(set(u) - set(a))
        return {"complement": c, "size": len(c)}
    if mode == "subset":
        return {"subset": set(a) <= set(b), "size": len(a)}
    if mode == "cardinality":
        if not _set_ok(a):
            return {"error": "A set holds whole numbers from zero to 999, each once, at most twenty of them."}
        return {"size": len(a)}
    if mode == "cartesian":
        return {"pairs": len(a) * len(b), "size": len(a) * len(b)}
    return {"error": "Mode must be union, intersection, difference, symmetric_difference, complement, subset, cardinality, or cartesian."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "union":
        return f"The union of {_set_str(a)} and {_set_str(b)} is {_set_str(res['union'])}, with size {_fmt(res['size'])}."
    if mode == "intersection":
        return f"The intersection of {_set_str(a)} and {_set_str(b)} is {_set_str(res['intersection'])}, with size {_fmt(res['size'])}."
    if mode == "difference":
        return f"{_set_str(a)} minus {_set_str(b)} is {_set_str(res['difference'])}, with size {_fmt(res['size'])}."
    if mode == "symmetric_difference":
        return f"The symmetric difference of {_set_str(a)} and {_set_str(b)} is {_set_str(res['symmetric_difference'])}, with size {_fmt(res['size'])}."
    if mode == "complement":
        return f"The complement of {_set_str(a)} in {_set_str(inp.get('u'))} is {_set_str(res['complement'])}, with size {_fmt(res['size'])}."
    if mode == "subset":
        if res["subset"]:
            return f"{_set_str(a)} is a subset of {_set_str(b)}: True."
        return f"{_set_str(a)} is not a subset of {_set_str(b)}: False."
    if mode == "cardinality":
        return f"The size of {_set_str(a)} is {_fmt(res['size'])}."
    if mode == "cartesian":
        return f"{_fmt(len(a))} members times {_fmt(len(b))} members is {_fmt(res['pairs'])} pairs."
    return "No worked line."

def record_equation(inp, res):
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "union":
        return f"{_set_str(a)} union {_set_str(b)} = {_set_str(res['union'])}."
    if mode == "intersection":
        return f"{_set_str(a)} intersection {_set_str(b)} = {_set_str(res['intersection'])}."
    if mode == "difference":
        return f"{_set_str(a)} minus {_set_str(b)} = {_set_str(res['difference'])}."
    if mode == "symmetric_difference":
        return f"{_set_str(a)} symmetric difference {_set_str(b)} = {_set_str(res['symmetric_difference'])}."
    if mode == "complement":
        return f"The complement of {_set_str(a)} in {_set_str(inp.get('u'))} is {_set_str(res['complement'])}."
    if mode == "subset":
        return f"{_set_str(a)} is a subset of {_set_str(b)}: {_fmt(res['subset'])}."
    if mode == "cardinality":
        return f"The size of {_set_str(a)} is {_fmt(res['size'])}."
    if mode == "cartesian":
        return f"{_fmt(len(a))} members times {_fmt(len(b))} members is {_fmt(res['pairs'])} pairs."
    return "No equation."

def reject_line(inp, res):
    bad = inp.get("a")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    lines = []
    for x in sorted(a):
        lines.append(f"{_fmt(x)} is in the first set: keep it.")
    for x in sorted(set(b) - set(a)):
        lines.append(f"{_fmt(x)} is in the second set: keep it.")
    lines.append(f"The union holds " + ", ".join(_fmt(v) for v in res["union"]) + ".")
    return lines

def alt_line(inp, res):
    a, b = inp.get("a"), inp.get("b")
    inter = len(set(a) & set(b))
    return (f"The first set holds {_fmt(len(a))} members, the second holds {_fmt(len(b))}, "
            f"and they share {_fmt(inter)}: {_fmt(len(a))} plus {_fmt(len(b))} minus {_fmt(inter)} is {_fmt(res['size'])}.")

def alt_agrees(inp, res):
    a, b = inp.get("a"), inp.get("b")
    return len(a) + len(b) - len(set(a) & set(b)) == res["size"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("union", "intersection", "difference", "symmetric_difference", "complement",
              "subset", "size", "pairs"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = set(rng.sample(range(20), rng.randrange(0, 8)))
        b = set(rng.sample(range(20), rng.randrange(0, 8)))
        if len(a | b) > 10:
            over += 1
    return f"100 set theory unions: {over} with a size over 10 and {100 - over} at or under it."

inputs = {'mode': 'union', 'a': [2, 4], 'b': [4, 6]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

