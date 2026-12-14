"""Demo program for the Journal Impact Analysis Calculator Database (journal-impact-analysis-calculator-signature).
Run: python3 demo-journal-impact-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# journal-impact-analysis-calculator-signature record 1: What A Journal Impact Analysis Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    c1 = inp.get("cites_year1")
    i1 = inp.get("items_year1")
    c2 = inp.get("cites_year2")
    i2 = inp.get("items_year2")
    if not _is_whole(c1) or c1 < 0 or c1 > 1000000:
        return {"error": "The citations in year one must be a whole number from zero to one million."}
    if not _is_whole(i1) or i1 < 1 or i1 > 100000:
        return {"error": "The items in year one must be a whole number from one to one hundred thousand."}
    if not _is_whole(c2) or c2 < 0 or c2 > 1000000:
        return {"error": "The citations in year two must be a whole number from zero to one million."}
    if not _is_whole(i2) or i2 < 1 or i2 > 100000:
        return {"error": "The items in year two must be a whole number from one to one hundred thousand."}
    f = _r5((c1 + c2) / (i1 + i2))
    f1 = _r5(c1 / i1)
    f2 = _r5(c2 / i2)
    return {"cites_year1": int(c1), "items_year1": int(i1), "cites_year2": int(c2),
            "items_year2": int(i2),
            "impact_factor": f, "impact_year1": f1, "impact_year2": f2}
def _inputs_phrase(inp):
    return f"a journal with {_fmt(inp.get('cites_year1'))} citations on {_fmt(inp.get('items_year1'))} items in year one and {_fmt(inp.get('cites_year2'))} citations on {_fmt(inp.get('items_year2'))} items in year two" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The impact factor is the citations of two years over the items of two years, which is {_fmt(res['impact_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The impact factor is the citations {_fmt(inp.get('cites_year1'))} plus {_fmt(inp.get('cites_year2'))} over the items {_fmt(inp.get('items_year1'))} plus {_fmt(inp.get('items_year2'))}, which is {_fmt(res['impact_factor'])}." , f"The impact in year one is the citations {_fmt(inp.get('cites_year1'))} over the items {_fmt(inp.get('items_year1'))}, which is {_fmt(res['impact_year1'])}." , f"The impact in year two is the citations {_fmt(inp.get('cites_year2'))} over the items {_fmt(inp.get('items_year2'))}, which is {_fmt(res['impact_year2'])}." ]
def alt_line(inp, res):
    return f"Check the impact factor the other way: the two yearly impacts weighted by their items is {_fmt(_r5((res['impact_year1'] * res['items_year1'] + res['impact_year2'] * res['items_year2']) / (res['items_year1'] + res['items_year2'])))}, which is the impact factor." 
def alt_agrees(inp, res):
    return abs(res["impact_factor"] - _r5((res["impact_year1"] * res["items_year1"] + res["impact_year2"] * res["items_year2"]) / (res["items_year1"] + res["items_year2"]))) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"impact factor {_fmt(res['impact_factor'])}", f"impact in year one {_fmt(res['impact_year1'])}", f"impact in year two {_fmt(res['impact_year2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c1 = rng.randrange(0, 1000001)
        i1 = rng.randrange(1, 100001)
        c2 = rng.randrange(0, 1000001)
        i2 = rng.randrange(1, 100001)
        if _r5((c1 + c2) / (i1 + i2)) > 3:
            over += 1
    return f'100 seeded journals: {over} with an impact factor over three and {100 - over} at or under it.'

inputs = {'cites_year1': 100, 'items_year1': 40, 'cites_year2': 180, 'items_year2': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

