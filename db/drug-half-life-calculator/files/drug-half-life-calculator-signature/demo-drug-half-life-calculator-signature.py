"""Demo program for the Drug Half-Life Calculator Database (drug-half-life-calculator-signature).
Run: python3 demo-drug-half-life-calculator-signature.py
The calculator computes from the numbers given.
"""
# drug-half-life-calculator-signature record 1: What A Drug Half-Life Calculator Is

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
    c0 = inp.get("initial_conc")
    hl = inp.get("half_life_h")
    t = inp.get("time_h")
    if not _is_num(c0) or c0 <= 0 or c0 > 10000:
        return {"error": "The initial concentration must be a number greater than zero and no more than ten thousand."}
    if not _is_num(hl) or hl <= 0 or hl > 1000:
        return {"error": "The half-life must be a number greater than zero and no more than one thousand."}
    if not _is_num(t) or t < 0 or t > 10000:
        return {"error": "The time must be a number from zero to ten thousand."}
    n = _r5(t / hl)
    frac = _r5(0.5 ** n)
    conc = _r5(c0 * frac)
    elim = _r5(1 - frac)
    return {"initial_conc": c0, "half_life_h": hl, "time_h": t,
            "half_lives_elapsed": n, "fraction_remaining": frac,
            "concentration_remaining": conc, "fraction_eliminated": elim}
def _inputs_phrase(inp):
    return f"an initial concentration of {_fmt(inp.get('initial_conc'))} with a half-life of {_fmt(inp.get('half_life_h'))} hours over {_fmt(inp.get('time_h'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The half-lives elapsed are {_fmt(inp.get('time_h'))} over {_fmt(inp.get('half_life_h'))}, which is {_fmt(res['half_lives_elapsed'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The half-lives elapsed are {_fmt(inp.get('time_h'))} over {_fmt(inp.get('half_life_h'))}, which is {_fmt(res['half_lives_elapsed'])}." , f"The fraction remaining is one half to the power of {_fmt(res['half_lives_elapsed'])}, which is {_fmt(res['fraction_remaining'])}." , f"The concentration remaining is {_fmt(inp.get('initial_conc'))} times {_fmt(res['fraction_remaining'])}, which is {_fmt(res['concentration_remaining'])}." ]
def alt_line(inp, res):
    return f"Check the fractions the other way: the fraction remaining plus the fraction eliminated is {_fmt(_r5(res['fraction_remaining'] + res['fraction_eliminated']))}, which is one." 
def alt_agrees(inp, res):
    return abs((res["fraction_remaining"] + res["fraction_eliminated"]) - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"half-lives elapsed {_fmt(res['half_lives_elapsed'])}", f"fraction remaining {_fmt(res['fraction_remaining'])}", f"concentration remaining {_fmt(res['concentration_remaining'])}", f"fraction eliminated {_fmt(res['fraction_eliminated'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        hl = rng.randrange(1, 10001) / 10
        t = rng.randrange(0, 100001) / 10
        if t / hl > 2:
            over += 1
    return f'100 seeded doses: {over} past two half-lives and {100 - over} within two.'

inputs = {'initial_conc': 100, 'half_life_h': 4, 'time_h': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

