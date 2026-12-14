"""Demo program for the Boundless Calculator Ecosystem Database (boundless-calculator-ecosystem-signature).
Run: python3 demo-boundless-calculator-ecosystem-signature.py
The calculator computes from the numbers given.
"""
# boundless-calculator-ecosystem-signature record 1: What A Boundless Calculator Ecosystem Is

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
    cal = inp.get("calculators")
    usr = inp.get("users")
    dat = inp.get("databases")
    if not _is_whole(cal) or cal < 10 or cal > 1000:
        return {"error": "The calculators must be a whole number from ten to one thousand."}
    if not _is_whole(usr) or usr < 100 or usr > 100000:
        return {"error": "The users must be a whole number from one hundred to one hundred thousand."}
    if not _is_whole(dat) or dat < 10 or dat > 500:
        return {"error": "The databases must be a whole number from ten to five hundred."}
    per_calc = _r5(usr / cal)
    per_db = _r5(dat / cal)
    total = cal + usr + dat
    calc_per_db = _r5(cal / dat)
    return {"calculators": cal, "users": usr, "databases": dat,
            "users_per_calculator": per_calc, "databases_per_calculator": per_db,
            "total_assets": total, "calculators_per_database": calc_per_db}
def _inputs_phrase(inp):
    return f"an ecosystem of {_fmt(inp.get('calculators'))} calculators with {_fmt(inp.get('users'))} users and {_fmt(inp.get('databases'))} databases" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The users per calculator are {_fmt(inp.get('users'))} over {_fmt(inp.get('calculators'))}, which is {_fmt(res['users_per_calculator'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The users per calculator are {_fmt(inp.get('users'))} over {_fmt(inp.get('calculators'))}, which is {_fmt(res['users_per_calculator'])}." , f"The databases per calculator are {_fmt(inp.get('databases'))} over {_fmt(inp.get('calculators'))}, which is {_fmt(res['databases_per_calculator'])}." , f"The total assets are {_fmt(inp.get('calculators'))} plus {_fmt(inp.get('users'))} plus {_fmt(inp.get('databases'))}, which is {_fmt(res['total_assets'])}." ]
def alt_line(inp, res):
    return f"Check the users the other way: the users per calculator times the calculators are {_fmt(_r5(res['users_per_calculator'] * res['calculators']))}, which is the users." 
def alt_agrees(inp, res):
    return abs(res["users"] - res["users_per_calculator"] * res["calculators"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"users per calculator {_fmt(res['users_per_calculator'])}", f"databases per calculator {_fmt(res['databases_per_calculator'])}", f"total assets {_fmt(res['total_assets'])}", f"calculators per database {_fmt(res['calculators_per_database'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"calculators": rng.randrange(10, 1001), "users": rng.randrange(100, 100001), "databases": rng.randrange(10, 501)}
        res = calc_compute(inp)
        if res["total_assets"] > 10000:
            over += 1
    return f'100 seeded boundless calculator ecosystems: {over} over ten thousand assets in total and {100 - over} at or under ten thousand assets in total.'

inputs = {'calculators': 100, 'users': 10000, 'databases': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

