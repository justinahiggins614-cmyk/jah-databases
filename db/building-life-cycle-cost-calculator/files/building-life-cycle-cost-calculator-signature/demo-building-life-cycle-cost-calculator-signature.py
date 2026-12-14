"""Demo program for the Building Life Cycle Cost Calculator Database (building-life-cycle-cost-calculator-signature).
Run: python3 demo-building-life-cycle-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# building-life-cycle-cost-calculator-signature record 1: What A Building Life Cycle Cost Calculator Is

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
    init = inp.get("initial_cost")
    ann = inp.get("annual_cost")
    salv = inp.get("salvage_value")
    rate = inp.get("discount_rate")
    n = inp.get("years")
    if not _is_num(init) or init < 1000 or init > 10000000:
        return {"error": "The initial cost must be a number from one thousand to ten million."}
    if not _is_num(ann) or ann < 100 or ann > 100000:
        return {"error": "The annual cost must be a number from one hundred to one hundred thousand."}
    if not _is_num(salv) or salv < 0 or salv > 1000000:
        return {"error": "The salvage value must be a number from zero to one million."}
    if not _is_num(rate) or rate < 0.01 or rate > 0.2:
        return {"error": "The discount rate must be a number from one hundredth to two tenths."}
    if not _is_whole(n) or n < 1 or n > 50:
        return {"error": "The years must be a whole number from one to fifty."}
    f1 = (1 + rate) ** n
    pa = _r5((f1 - 1) / (rate * f1))
    pf = _r5(1 / f1)
    annual_pv = _r5(ann * pa)
    lcc = _r5(init + ann * pa - salv * pf)
    return {"initial_cost": init, "annual_cost": ann, "salvage_value": salv,
            "discount_rate": rate, "years": n, "annuity_factor": pa,
            "discount_factor": pf, "annual_present_value": annual_pv,
            "life_cycle_cost": lcc}
def _inputs_phrase(inp):
    return f"an initial cost of {_fmt(inp.get('initial_cost'))} dollars, an annual cost of {_fmt(inp.get('annual_cost'))} dollars, a salvage value of {_fmt(inp.get('salvage_value'))} dollars, a discount rate of {_fmt(inp.get('discount_rate'))}, and {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The life cycle cost is {_fmt(res['life_cycle_cost'])} dollars." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The annuity factor is {_fmt(res['annuity_factor'])}, and the discount factor is {_fmt(res['discount_factor'])}." , f"The annual costs are worth {_fmt(res['annual_present_value'])} dollars today." , f"The life cycle cost is the initial cost plus the annual costs today minus the salvage value today, which is {_fmt(res['life_cycle_cost'])} dollars." ]
def alt_line(inp, res):
    return f"Check the life cycle cost the other way: the initial cost plus the annual present value minus the salvage value times the discount factor is {_fmt(_r5(inp.get('initial_cost') + res['annual_present_value'] - inp.get('salvage_value') * res['discount_factor']))}, which is the life cycle cost." 
def alt_agrees(inp, res):
    return abs(res["life_cycle_cost"] - (inp.get("initial_cost") + res["annual_present_value"] - inp.get("salvage_value") * res["discount_factor"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"life cycle cost {_fmt(res['life_cycle_cost'])}", f"annuity factor {_fmt(res['annuity_factor'])}", f"discount factor {_fmt(res['discount_factor'])}", f"annual present value {_fmt(res['annual_present_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        init = rng.randrange(1000, 10000001)
        ann = rng.randrange(100, 100001)
        salv = rng.randrange(0, 1000001)
        rate = rng.randrange(1, 21) / 100
        n = rng.randrange(1, 51)
        f1 = (1 + rate) ** n
        pa = (f1 - 1) / (rate * f1)
        pf = 1 / f1
        lcc = init + ann * pa - salv * pf
        if lcc > 2000000:
            over += 1
    return f'100 seeded buildings: {over} cost more than two million over their lives and {100 - over} cost less.'

inputs = {'initial_cost': 1000000, 'annual_cost': 20000, 'salvage_value': 100000, 'discount_rate': 0.05, 'years': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

