"""Demo program for the Universal Computational Discovery Calculator Database (universal-computational-discovery-calculator-signature).
Run: python3 demo-universal-computational-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-computational-discovery-calculator-signature record 1: What A Universal Computational Discovery Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    candidates = inp.get("candidates")
    trials = inp.get("trials")
    findings = inp.get("findings")
    teams = inp.get("teams")
    if not _is_whole(candidates) or candidates < 1 or candidates > 100000:
        return {"error": "The candidates must be a whole number from one to one hundred thousand."}
    if not _is_whole(trials) or trials < 1 or trials > 1000000:
        return {"error": "The trials must be a whole number from one to one million."}
    if not _is_whole(findings) or findings < 1 or findings > 100000:
        return {"error": "The findings must be a whole number from one to one hundred thousand."}
    if not _is_whole(teams) or teams < 1 or teams > 1000:
        return {"error": "The teams must be a whole number from one to one thousand."}
    total = candidates + trials + findings + teams
    share = _r5(candidates / (candidates + trials) * 100)
    product = candidates * findings
    per = _r5(total / teams)
    return {"candidates": int(candidates), "trials": int(trials), "findings": int(findings), "teams": int(teams),
            "total": total, "share_pct": share, "product": product, "per_unit": per}
def _inputs_phrase(inp):
    return f"a universal computational discovery calculator of {_fmt(inp.get('candidates'))} candidates, {_fmt(inp.get('trials'))} trials, {_fmt(inp.get('findings'))} findings, and {_fmt(inp.get('teams'))} teams"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total is the candidates plus the trials plus the findings plus the teams, which is {_fmt(res['total'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is the candidates plus the trials plus the findings plus the teams, which is {_fmt(res['total'])}.", f"The first share is the candidates over the candidates plus the trials times one hundred, which is {_fmt(res['share_pct'])}.", f"The combined product is the candidates times the findings, which is {_fmt(res['product'])}."]
def alt_line(inp, res):
    return f"Check the first share the other way: one hundred minus the trials over the candidates plus the trials times one hundred is {_fmt(_r5(100 - res['trials'] / (res['candidates'] + res['trials']) * 100))}, which is the first share."
def alt_agrees(inp, res):
    return abs(res["share_pct"] - (100 - res["trials"] / (res["candidates"] + res["trials"]) * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"first share {_fmt(res['share_pct'])}", f"combined product {_fmt(res['product'])}", f"work each team {_fmt(res['per_unit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001)
        b = rng.randrange(1, 100001)
        if a / (a + b) * 100 > 50:
            over += 1
    return f'100 seeded universal computational discovery calculator sets: {over} with a first share over fifty percent and {100 - over} at or under it.'

inputs = {'candidates': 100, 'trials': 40, 'findings': 60, 'teams': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

