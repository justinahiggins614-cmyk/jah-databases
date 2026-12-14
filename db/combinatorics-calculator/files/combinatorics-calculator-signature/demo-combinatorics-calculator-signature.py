"""Demo program for the Combinatorics Calculator Database (combinatorics-calculator-signature).
Run: python3 demo-combinatorics-calculator-signature.py
The calculator computes from the numbers given.
"""
# combinatorics-calculator-signature record 1: What A Combinatorics Calculator Is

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
    if mode == "choose":
        n, r = inp.get("n"), inp.get("r")
        if not _int_ok(n) or not _int_ok(r) or n < 0 or r < 0:
            return {"error": "Both numbers must be whole numbers that are not negative."}
        if n > 100:
            return {"error": "A set above one hundred is too large to count."}
        if r > n:
            return {"error": "Choosing more than the set holds is not possible."}
        c = math.comb(n, r)
        if c > 10 ** 15:
            return {"error": "That count is too large to show."}
        return {"combinations": c, "answer": c}
    if mode == "permute":
        n, r = inp.get("n"), inp.get("r")
        if not _int_ok(n) or not _int_ok(r) or n < 0 or r < 0:
            return {"error": "Both numbers must be whole numbers that are not negative."}
        if n > 100:
            return {"error": "A set above one hundred is too large to count."}
        if r > n:
            return {"error": "Arranging more than the set holds is not possible."}
        p = math.perm(n, r)
        if p > 10 ** 15:
            return {"error": "That count is too large to show."}
        return {"permutations": p, "answer": p}
    if mode == "factorial":
        n = inp.get("n")
        if not _int_ok(n):
            return {"error": "A factorial needs a whole number."}
        if n < 0:
            return {"error": "A factorial needs a number that is not negative."}
        if n > 20:
            return {"error": "A factorial above twenty is too large to show."}
        return {"factorial": math.factorial(n), "answer": math.factorial(n)}
    if mode == "repeat":
        n, r = inp.get("n"), inp.get("r")
        if not _int_ok(n) or not _int_ok(r) or n < 0 or r < 0:
            return {"error": "Both numbers must be whole numbers that are not negative."}
        if n > 10 or r > 10:
            return {"error": "Arrangements above ten by ten are too large to show."}
        a = n ** r
        return {"arrangements": a, "answer": a}
    return {"error": "Mode must be choose, permute, factorial, or repeat."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "choose":
        return f"Choosing {_fmt(inp.get('r'))} from {_fmt(inp.get('n'))} gives {_fmt(res['combinations'])} combinations."
    if mode == "permute":
        return f"Arranging {_fmt(inp.get('r'))} from {_fmt(inp.get('n'))} gives {_fmt(res['permutations'])} permutations."
    if mode == "factorial":
        return f"{_fmt(inp.get('n'))} factorial is {_fmt(res['factorial'])}."
    if mode == "repeat":
        return f"{_fmt(inp.get('n'))} choices in {_fmt(inp.get('r'))} places gives {_fmt(res['arrangements'])} arrangements."
    return "No worked line."

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "choose":
        return f"C({_fmt(inp.get('n'))}, {_fmt(inp.get('r'))}) = {_fmt(res['combinations'])}."
    if mode == "permute":
        return f"P({_fmt(inp.get('n'))}, {_fmt(inp.get('r'))}) = {_fmt(res['permutations'])}."
    if mode == "factorial":
        return f"{_fmt(inp.get('n'))}! = {_fmt(res['factorial'])}."
    if mode == "repeat":
        return f"{_fmt(inp.get('n'))} to the {_fmt(inp.get('r'))} is {_fmt(res['arrangements'])}."
    return "No equation."

def reject_line(inp, res):
    bad = inp.get("n")
    if inp.get("mode") in ("choose", "permute", "repeat") and inp.get("r", 0) > inp.get("n", 0):
        bad = inp.get("r")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    n, r = inp.get("n"), inp.get("r")
    return [f"{n} factorial is {math.factorial(n)}.",
            f"{r} factorial is {math.factorial(r)}.",
            f"{n - r} factorial is {math.factorial(n - r)}.",
            f"{math.factorial(n)} divided by {math.factorial(r)} is {math.factorial(n) // math.factorial(r)}.",
            f"{math.factorial(n) // math.factorial(r)} divided by {math.factorial(n - r)} is {res['combinations']}."]

def alt_line(inp, res):
    n, r = inp.get("n"), inp.get("r")
    return f"Permutations of {n} taken {r} at a time is {math.perm(n, r)}; {math.perm(n, r)} divided by {r} factorial is {res['combinations']}."

def alt_agrees(inp, res):
    n, r = inp.get("n"), inp.get("r")
    return math.perm(n, r) // math.factorial(r) == res["combinations"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("combinations", "permutations", "factorial", "arrangements", "answer"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 21)
        r = rng.randrange(1, n)
        if math.comb(n, r) > 100:
            over += 1
    return f"100 combinatorics choices: {over} over 100 combinations and {100 - over} at or under it."

inputs = {'mode': 'choose', 'n': 10, 'r': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

