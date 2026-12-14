"""Demo program for the Public Budget Calculator Database (public-budget-calculator-signature).
Run: python3 demo-public-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# public-budget-calculator-signature record 1: What A Public Budget Calculator Is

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
    revenue = inp.get("revenue")
    expenses = inp.get("expenses")
    population = inp.get("population")
    if not _is_num(revenue) or revenue < 1 or revenue > 1000000000000:
        return {"error": "The revenue must be a number from one to one trillion."}
    if not _is_num(expenses) or expenses < 1 or expenses > 1000000000000:
        return {"error": "The expenses must be a number from one to one trillion."}
    if not _is_whole(population) or population < 1 or population > 10000000000:
        return {"error": "The population must be a whole number from one to ten billion."}
    surplus = _r5(revenue - expenses)
    revenue_per_capita = _r5(revenue / population)
    expenses_per_capita = _r5(expenses / population)
    balance_pct = _r5(surplus / revenue * 100)
    return {"revenue": revenue, "expenses": expenses, "population": int(population), "surplus": surplus, "revenue_per_capita": revenue_per_capita, "expenses_per_capita": expenses_per_capita, "balance_pct": balance_pct}
def _inputs_phrase(inp):
    return f"a budget with revenue of {_fmt(inp.get('revenue'))} and expenses of {_fmt(inp.get('expenses'))} for {_fmt(inp.get('population'))} people" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The surplus is {_fmt(inp.get('revenue'))} minus {_fmt(inp.get('expenses'))}, which is {_fmt(res['surplus'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The surplus is the revenue minus the expenses, which is {_fmt(res['surplus'])}." , f"The revenue per person is the revenue over the population, which is {_fmt(res['revenue_per_capita'])}." , f"The expenses per person is the expenses over the population, which is {_fmt(res['expenses_per_capita'])}." ]
def alt_line(inp, res):
    return f"Check the surplus the other way: the revenue minus the expenses is {_fmt(_r5(res['revenue'] - res['expenses']))}, which is the surplus." 
def alt_agrees(inp, res):
    return abs(_r5(res["revenue"] - res["expenses"]) - res["surplus"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"surplus {_fmt(res['surplus'])}", f"revenue per person {_fmt(res['revenue_per_capita'])}", f"expenses per person {_fmt(res['expenses_per_capita'])}", f"balance {_fmt(res['balance_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "revenue": rng.randrange(100, 100000000000001) / 100.0,
        "expenses": rng.randrange(100, 100000000000001) / 100.0,
        "population": rng.randrange(1, 10000000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["surplus"] > 0:
            over += 1
    return f'100 seeded public budget calculators: {over} with a surplus over zero and {100 - over} at or under it.'

inputs = {'revenue': 500000000, 'expenses': 450000000, 'population': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

