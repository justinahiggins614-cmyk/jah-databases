"""Demo program for the Macroeconomic Model Calculator Database (macroeconomic-model-calculator-signature).
Run: python3 demo-macroeconomic-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# macroeconomic-model-calculator-signature record 1: What A Macroeconomic Model Calculator Is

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
    cons = inp.get("consumption")
    inv = inp.get("investment")
    gov = inp.get("government")
    nx = inp.get("net_exports")
    mpc = inp.get("mpc")
    if not _is_num(cons) or cons < 0 or cons > 1000000:
        return {"error": "The consumption must be a number from zero to one million."}
    if not _is_num(inv) or inv < 0 or inv > 1000000:
        return {"error": "The investment must be a number from zero to one million."}
    if not _is_num(gov) or gov < 0 or gov > 1000000:
        return {"error": "The government spending must be a number from zero to one million."}
    if not _is_num(nx) or nx < -1000000 or nx > 1000000:
        return {"error": "The net exports must be a number from minus one million to one million."}
    if not _is_num(mpc) or mpc < 0 or mpc >= 1:
        return {"error": "The marginal propensity must be a number from zero to below one."}
    cons = float(cons)
    inv = float(inv)
    gov = float(gov)
    nx = float(nx)
    mpc = float(mpc)
    gdp = _r5(cons + inv + gov + nx)
    savings = _r5(gdp - cons - gov)
    multiplier = _r5(1 / (1 - mpc))
    return {"consumption": cons, "investment": inv, "government": gov,
            "net_exports": nx, "mpc": mpc, "gdp": gdp, "savings": savings,
            "multiplier": multiplier}

def _inputs_phrase(inp):
    return (f"consumption {_fmt(inp.get('consumption'))}, investment {_fmt(inp.get('investment'))}, "
            f"government {_fmt(inp.get('government'))}, net exports {_fmt(inp.get('net_exports'))}, "
            f"and marginal propensity {_fmt(inp.get('mpc'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The gross domestic product is consumption plus investment plus government plus net "
            f"exports, which is {_fmt(res['consumption'])} plus {_fmt(res['investment'])} plus "
            f"{_fmt(res['government'])} plus {_fmt(res['net_exports'])}, which is {_fmt(res['gdp'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The gross domestic product is {_fmt(inp.get('consumption'))} plus {_fmt(inp.get('investment'))} plus {_fmt(inp.get('government'))} plus {_fmt(inp.get('net_exports'))}, which is {_fmt(res['gdp'])}.",
            f"The savings are {_fmt(res['gdp'])} minus {_fmt(inp.get('consumption'))} minus {_fmt(inp.get('government'))}, which is {_fmt(res['savings'])}.",
            f"The multiplier is one over one minus {_fmt(inp.get('mpc'))}, which is {_fmt(res['multiplier'])}."]

def alt_line(inp, res):
    return (f"Work it from the savings: {_fmt(res['gdp'])} minus {_fmt(res['consumption'])} minus "
            f"{_fmt(res['government'])} is {_fmt(res['savings'])}, the savings.")

def alt_agrees(inp, res):
    return _r5(res["gdp"] - res["consumption"] - res["government"]) == res["savings"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gross domestic product {_fmt(res['gdp'])}",
            f"savings {_fmt(res['savings'])}",
            f"multiplier {_fmt(res['multiplier'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cons = rng.randrange(1000, 10001)
        inv = rng.randrange(500, 5001)
        gov = rng.randrange(500, 5001)
        nx = rng.randrange(-1000, 1001)
        if _r5(cons + inv + gov + nx) > 10000:
            over += 1
    return f"100 seeded economies: {over} with a product over ten thousand and {100 - over} at or under it."

inputs = {'consumption': 1000, 'investment': 400, 'government': 300, 'net_exports': -50, 'mpc': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

