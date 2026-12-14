"""Demo program for the Managerial Accounting Calculator Database (managerial-accounting-calculator-signature).
Run: python3 demo-managerial-accounting-calculator-signature.py
The calculator computes from the numbers given.
"""
# managerial-accounting-calculator-signature record 1: What A Managerial Accounting Calculator Is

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
    sales = inp.get("sales")
    if not _is_num(sales) or sales < 1 or sales > 100000000:
        return {"error": "The sales must be a number from one to one hundred million."}
    variable_costs = inp.get("variable_costs")
    if not _is_num(variable_costs) or variable_costs < 0 or variable_costs > 100000000:
        return {"error": "The variable costs must be a number from zero to one hundred million."}
    fixed_costs = inp.get("fixed_costs")
    if not _is_num(fixed_costs) or fixed_costs < 0 or fixed_costs > 100000000:
        return {"error": "The fixed costs must be a number from zero to one hundred million."}
    if variable_costs >= sales:
        return {"error": "The variable costs must be less than the sales."}
    contribution_margin = _r5(sales - variable_costs)
    contribution_ratio = _r5(contribution_margin / sales * 100)
    operating_income = _r5(contribution_margin - fixed_costs)
    breakeven_sales = _r5(fixed_costs / (contribution_margin / sales))
    return {"sales": sales, "variable_costs": variable_costs, "fixed_costs": fixed_costs, "contribution_margin": contribution_margin, "contribution_ratio": contribution_ratio, "operating_income": operating_income, "breakeven_sales": breakeven_sales}
def _inputs_phrase(inp):
    return f"a business with sales of {_fmt(inp.get('sales'))}, variable costs of {_fmt(inp.get('variable_costs'))} and fixed costs of {_fmt(inp.get('fixed_costs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The contribution margin is {_fmt(inp.get('sales'))} minus {_fmt(inp.get('variable_costs'))}, which is {_fmt(res['contribution_margin'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The contribution margin is {_fmt(inp.get('sales'))} minus {_fmt(inp.get('variable_costs'))}, which is {_fmt(res['contribution_margin'])}." , f"The contribution ratio is {_fmt(res['contribution_margin'])} over {_fmt(inp.get('sales'))} times one hundred, which is {_fmt(res['contribution_ratio'])}." , f"The operating income is {_fmt(res['contribution_margin'])} minus {_fmt(inp.get('fixed_costs'))}, which is {_fmt(res['operating_income'])}." ]
def alt_line(inp, res):
    return f"Check the breakeven sales the other way: the fixed costs over the contribution ratio is {_fmt(_r5(res['fixed_costs'] / (res['contribution_ratio'] / 100)) if res['contribution_ratio'] != 0 else 0.0)}, which is the breakeven sales." 
def alt_agrees(inp, res):
    return abs(res["breakeven_sales"] - (_r5(res["fixed_costs"] / (res["contribution_ratio"] / 100)) if res["contribution_ratio"] != 0 else 0.0)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"contribution margin {_fmt(res['contribution_margin'])}", f"contribution ratio {_fmt(res['contribution_ratio'])}", f"operating income {_fmt(res['operating_income'])}", f"breakeven sales {_fmt(res['breakeven_sales'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'sales': 10000, 'variable_costs': 6000, 'fixed_costs': 2000}
        inp2['sales'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['contribution_margin'] > 4000.0:
            over += 1
    return f'100 seeded managerial accounting calculators: {over} above the textbook contribution margin and {100 - over} at or under it.'

inputs = {'sales': 10000, 'variable_costs': 6000, 'fixed_costs': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

