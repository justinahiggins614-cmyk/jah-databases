"""Demo program for the Universal Mathematical Discovery Calculator Database (universal-mathematical-discovery-calculator-signature).
Run: python3 demo-universal-mathematical-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-mathematical-discovery-calculator-signature record 1: What A Universal Mathematical Discovery Calculator Is

import math, re, random
from fractions import Fraction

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

def _is_int(v):
    return isinstance(v, int) and not isinstance(v, bool)

def _coef_str(a, b, c):
    # Format a n^2 + b n + c with n starting at 1, dropping zero terms.
    parts = []
    if a:
        av = int(a) if a == int(a) else a
        parts.append("n^2" if av == 1 else (f"{av}n^2" if av != -1 else "-n^2"))
    if b:
        bv = int(b) if b == int(b) else b
        if bv == 1:
            parts.append("n")
        elif bv == -1:
            parts.append("-n")
        elif bv > 0:
            parts.append(f"{bv}n")
        else:
            parts.append(f"-{-bv}n")
    if c:
        cv = int(c) if c == int(c) else c
        parts.append(str(cv))
    if not parts:
        return "0"
    out = parts[0]
    for p in parts[1:]:
        if p.startswith("-"):
            out += " - " + p[1:]
        else:
            out += " + " + p
    return "a(n) = " + out

def _detect(seq):
    diffs = [seq[i + 1] - seq[i] for i in range(len(seq) - 1)]
    if all(d == diffs[0] for d in diffs):
        d = diffs[0]
        return {"pattern": "arithmetic", "difference": d, "ratio": None,
                "second_difference": None,
                "formula": f"a(n) = {seq[0]} + {d}(n-1)",
                "next": [seq[-1] + d * k for k in (1, 2, 3)]}
    if all(v != 0 for v in seq):
        rs = [Fraction(seq[i + 1], seq[i]) for i in range(len(seq) - 1)]
        if all(r == rs[0] for r in rs):
            r = rs[0]
            rstr = str(r.numerator) if r.denominator == 1 else f"{r.numerator}/{r.denominator}"
            nxt = []
            cur = Fraction(seq[-1], 1)
            for _ in range(3):
                cur = cur * r
                nxt.append(int(cur) if cur.denominator == 1 else float(cur))
            return {"pattern": "geometric", "difference": None, "ratio": rstr,
                    "second_difference": None,
                    "formula": f"a(n) = {seq[0]} x {rstr}^(n-1)", "next": nxt}
    sd = [diffs[i + 1] - diffs[i] for i in range(len(diffs) - 1)]
    if len(sd) >= 1 and all(d == sd[0] for d in sd) and sd[0] != 0:
        D = sd[0]
        a = D / 2
        b = (seq[1] - seq[0]) - a * 3
        c = seq[0] - a - b
        nxt = []
        last = seq[-1]
        dlast = diffs[-1]
        for _ in range(3):
            dlast = dlast + D
            last = last + dlast
            nxt.append(last)
        return {"pattern": "quadratic", "difference": None, "ratio": None,
                "second_difference": D, "formula": _coef_str(a, b, c), "next": nxt}
    if all(seq[i] == seq[i - 1] + seq[i - 2] for i in range(2, len(seq))):
        nxt = []
        a2, b2 = seq[-2], seq[-1]
        for _ in range(3):
            c2 = a2 + b2
            nxt.append(c2)
            a2, b2 = b2, c2
        return {"pattern": "fibonacci", "difference": None, "ratio": None,
                "second_difference": None,
                "formula": f"a(n) = a(n-1) + a(n-2), starting {seq[0]}, {seq[1]}",
                "next": nxt}
    return {"pattern": "unknown", "difference": None, "ratio": None,
            "second_difference": None,
            "formula": "no pattern found in the four known families", "next": []}

def _solve_linear(eq):
    m = re.fullmatch(r"([+-]?\d*)x([+-]\d+)?=([+-]?\d+)", eq)
    if not m:
        return None
    a_s, b_s, c_s = m.group(1), m.group(2), m.group(3)
    a = 1 if a_s in ("", "+") else (-1 if a_s == "-" else int(a_s))
    b = int(b_s) if b_s else 0
    c = int(c_s)
    if a == 0:
        return None
    x = (c - b) / a
    return int(x) if x == int(x) else x

def _solve_quadratic(eq):
    m = re.fullmatch(r"([+-]?\d*)x\^2([+-]\d*)x([+-]\d+)?=0", eq)
    if not m:
        return None
    a_s, b_s, c_s = m.group(1), m.group(2), m.group(3)
    a = 1 if a_s in ("", "+") else (-1 if a_s == "-" else int(a_s))
    b = 0
    if b_s:
        b = 1 if b_s in ("+", "") else (-1 if b_s == "-" else int(b_s))
    c = int(c_s) if c_s else 0
    if a == 0:
        return None
    disc = b * b - 4 * a * c
    if disc < 0:
        return "no real roots"
    r1 = (-b - math.sqrt(disc)) / (2 * a)
    r2 = (-b + math.sqrt(disc)) / (2 * a)
    roots = sorted([int(r) if r == int(r) else r for r in (r1, r2)])
    return roots

def _classify(eq):
    flat = eq.replace(" ", "")
    if "d/dx" in flat or "integral" in flat.lower():
        return {"discipline": "calculus", "formula_family": "derivative or integral",
                "solution": "not solved here", "form": eq}
    low = flat.lower()
    if "sin" in low or "cos" in low or "tan" in low:
        return {"discipline": "trigonometry", "formula_family": "trigonometric equation",
                "solution": "not solved here", "form": eq}
    if "log" in low or "ln(" in low:
        return {"discipline": "algebra", "formula_family": "logarithmic equation",
                "solution": "not solved here", "form": eq}
    if "x^2" in flat:
        roots = _solve_quadratic(flat)
        if roots is None:
            return {"discipline": "algebra", "formula_family": "quadratic equation",
                    "solution": "not solved here", "form": eq}
        return {"discipline": "algebra", "formula_family": "quadratic equation",
                "solution": roots, "form": eq}
    if "^x" in flat or "e^x" in flat:
        return {"discipline": "algebra", "formula_family": "exponential equation",
                "solution": "not solved here", "form": eq}
    if "x" in flat:
        x = _solve_linear(flat)
        if x is None:
            return {"discipline": "algebra", "formula_family": "linear equation",
                    "solution": "not solved here", "form": eq}
        return {"discipline": "algebra", "formula_family": "linear equation",
                "solution": x, "form": eq}
    return {"discipline": "unknown", "formula_family": "unknown",
            "solution": "not solved here", "form": eq}

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "sequence":
        seq = inp.get("sequence")
        if not isinstance(seq, list) or len(seq) < 3:
            return {"error": "A sequence needs at least three numbers."}
        if not all(_is_int(v) for v in seq):
            return {"error": "A sequence holds whole numbers only."}
        return _detect(seq)
    if mode == "equation":
        eq = inp.get("equation")
        if not isinstance(eq, str) or "x" not in eq:
            return {"error": "An equation to classify must hold the unknown x."}
        return _classify(eq)
    return {"error": "Mode must be sequence or equation."}

def _seq_str(seq):
    return ", ".join(str(v) for v in seq)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if inp.get("mode") == "sequence":
        seq = inp.get("sequence")
        if res["pattern"] == "unknown":
            return f"the sequence {_seq_str(seq)} follows no pattern in the four known families."
        return (f"the sequence {_seq_str(seq)} follows {res['pattern']}: {res['formula']}; "
                f"the next terms are {_seq_str(res['next'])}.")
    eq = inp.get("equation")
    sol = res["solution"]
    if isinstance(sol, list):
        solstr = " and ".join(f"x = {_fmt(v)}" for v in sol)
        return f"the equation {eq} is {res['discipline']}: a {res['formula_family']}; the solutions are {solstr}."
    if isinstance(sol, (int, float)):
        return f"the equation {eq} is {res['discipline']}: a {res['formula_family']}; the solution is x = {_fmt(sol)}."
    return f"the equation {eq} is {res['discipline']}: a {res['formula_family']}."

def record_equation(inp, res):
    if inp.get("mode") == "sequence":
        seq = inp.get("sequence")
        if res["pattern"] == "unknown":
            return f"{_seq_str(seq)}, ... no next term found."
        return f"{_seq_str(seq)}, ... next = {res['next'][0]}."
    eq = inp.get("equation")
    sol = res["solution"]
    if isinstance(sol, list):
        return f"{eq}, so " + " and ".join(f"x = {_fmt(v)}" for v in sol) + "."
    if isinstance(sol, (int, float)):
        return f"{eq}, so x = {_fmt(sol)}."
    return f"{eq}: a {res['formula_family']}."

def reject_line(inp, res):
    if inp.get("mode") == "sequence":
        seq = inp.get("sequence")
        bad = _seq_str(seq) if isinstance(seq, list) else str(seq)
    else:
        bad = str(inp.get("equation"))
    return f"{bad} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: arithmetic sequence 2, 5, 8, 11.
    seq = inp.get("sequence")
    d = res["difference"]
    lines = []
    for i in range(len(seq) - 1):
        lines.append(f"{seq[i + 1]} minus {seq[i]} is {seq[i + 1] - seq[i]}.")
    lines.append(f"The difference is always {d}.")
    lines.append(f"The next term is {seq[-1]} plus {d}, which is {res['next'][0]}.")
    return lines

def alt_line(inp, res):
    seq = inp.get("sequence")
    d = res["difference"]
    n = len(seq) + 1
    return f"By the formula, a({n}) = {seq[0]} + {d} x {n - 1} = {res['next'][0]}."

def alt_agrees(inp, res):
    seq = inp.get("sequence")
    d = res["difference"]
    return seq[0] + d * len(seq) == res["next"][0]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "pattern" in res:
        if res["pattern"] == "unknown":
            return [f"pattern {res['pattern']}", f"formula {res['formula']}"]
        return [f"pattern {res['pattern']}", f"next {_seq_str(res['next'])}"]
    sol = res["solution"]
    if isinstance(sol, list):
        solstr = " and ".join(f"x = {_fmt(v)}" for v in sol)
    elif isinstance(sol, (int, float)):
        solstr = f"x = {_fmt(sol)}"
    else:
        solstr = str(sol)
    return [f"discipline {res['discipline']}", f"family {res['formula_family']}",
            f"solution {solstr}"]

def seeded_hundred():
    rng = random.Random(7)
    counts = {"arithmetic": 0, "geometric": 0, "quadratic": 0, "fibonacci": 0, "unknown": 0}
    for _ in range(100):
        fam = rng.randrange(4)
        if fam == 0:
            start = rng.randrange(1, 10)
            d = rng.randrange(1, 10)
            seq = [start + d * i for i in range(5)]
        elif fam == 1:
            start = rng.randrange(1, 6)
            r = rng.randrange(2, 4)
            seq = [start * r ** i for i in range(5)]
        elif fam == 2:
            b = rng.randrange(0, 4)
            c = rng.randrange(0, 5)
            seq = [n * n + b * n + c for n in (1, 2, 3, 4, 5)]
        else:
            s0 = rng.randrange(1, 6)
            s1 = rng.randrange(1, 6)
            seq = [s0, s1]
            for _ in range(3):
                seq.append(seq[-1] + seq[-2])
        pat = _detect(seq)["pattern"]
        counts[pat] += 1
    return (f"100 sequences: {counts['arithmetic']} arithmetic, {counts['geometric']} geometric, "
            f"{counts['quadratic']} quadratic, and {counts['fibonacci']} fibonacci.")

inputs = {'mode': 'sequence', 'sequence': [2, 5, 8, 11]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

