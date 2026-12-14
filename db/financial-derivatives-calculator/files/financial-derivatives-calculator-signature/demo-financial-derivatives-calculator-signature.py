"""Demo program for the Financial Derivatives Calculator Database (financial-derivatives-calculator-signature).
Run: python3 demo-financial-derivatives-calculator-signature.py
The calculator computes from the numbers given.
"""
# financial-derivatives-calculator-signature record 1: What A Financial Derivatives Calculator Is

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
    notional = inp.get("notional")
    if not _is_num(notional) or notional < 10000 or notional > 100000000:
        return {"error": "The notional must be a number from ten thousand to one hundred million."}
    contracts = inp.get("contracts")
    if not _is_whole(contracts) or contracts < 1 or contracts > 10000:
        return {"error": "The contracts must be a whole number from one to ten thousand."}
    price = inp.get("price")
    if not _is_num(price) or price < 1 or price > 100000:
        return {"error": "The price must be a number from one to one hundred thousand."}
    npc = _r5(notional / contracts)
    tv = _r5(contracts * price)
    lev = _r5(notional / tv)
    mar = _r5(tv * 0.1)
    return {"notional": notional, "contracts": int(contracts), "price": price, "notional_per_contract": npc, "total_value": tv, "leverage": lev, "margin": mar}
def _inputs_phrase(inp):
    return f"a position of {_fmt(inp.get('notional'))} notional over {_fmt(inp.get('contracts'))} contracts at a price of {_fmt(inp.get('price'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The notional per contract is {_fmt(inp.get('notional'))} over {_fmt(inp.get('contracts'))}, which is {_fmt(res['notional_per_contract'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The notional per contract is {_fmt(inp.get('notional'))} over {_fmt(inp.get('contracts'))}, which is {_fmt(res['notional_per_contract'])}." , f"The total value is {_fmt(inp.get('contracts'))} times {_fmt(inp.get('price'))}, which is {_fmt(res['total_value'])}." , f"The margin is {_fmt(res['total_value'])} times one tenth, which is {_fmt(res['margin'])}." ]
def alt_line(inp, res):
    return f"Check the total value the other way: the margin times ten is {_fmt(_r5(res['margin'] * 10))}, which is the total value." 
def alt_agrees(inp, res):
    return abs(res["margin"] * 10 - res["total_value"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"notional per contract {_fmt(res['notional_per_contract'])}", f"total value {_fmt(res['total_value'])}", f"leverage {_fmt(res['leverage'])}", f"margin {_fmt(res['margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1000000, 10000000001) / 100.0
        c = rng.randrange(1, 10001)
        if n / c > 10000:
            over += 1
    return f'100 seeded positions: {over} with notional per contract over ten thousand and {100 - over} at or under ten thousand.'

inputs = {'notional': 1000000, 'contracts': 100, 'price': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

