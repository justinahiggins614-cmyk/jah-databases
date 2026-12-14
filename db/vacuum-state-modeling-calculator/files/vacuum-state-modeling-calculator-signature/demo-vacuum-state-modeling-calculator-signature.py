"""Demo program for the Vacuum State Modeling Calculator Database (vacuum-state-modeling-calculator-signature).
Run: python3 demo-vacuum-state-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# vacuum-state-modeling-calculator-signature record 1: What A Vacuum State Modeling Calculator Is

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
    states = inp.get("states")
    fluctuations = inp.get("fluctuations")
    modes = inp.get("modes")
    pairs = inp.get("pairs")
    if not _is_whole(states) or states < 2 or states > 1000:
        return {"error": "The state count must be a whole number from two to one thousand."}
    if not _is_whole(fluctuations) or fluctuations < 2 or fluctuations > 100000:
        return {"error": "The fluctuation count must be a whole number from two to one hundred thousand."}
    if not _is_whole(modes) or modes < 2 or modes > 10000:
        return {"error": "The mode count must be a whole number from two to ten thousand."}
    if not _is_whole(pairs) or pairs < 0 or pairs > 10000:
        return {"error": "The pair count must be a whole number from zero to ten thousand."}
    fluctuations_per_state = _r5(inp.get("fluctuations") / inp.get("states") if inp.get("states") > 0 else 0)
    modes_per_state = _r5(inp.get("modes") / inp.get("states") if inp.get("states") > 0 else 0)
    pairs_per_mode = _r5(inp.get("pairs") / inp.get("modes") if inp.get("modes") > 0 else 0)
    total_events = _r5(inp.get("fluctuations") + inp.get("modes"))
    return {"states": states, "fluctuations": fluctuations, "modes": modes, "pairs": pairs, "fluctuations_per_state": fluctuations_per_state, "modes_per_state": modes_per_state, "pairs_per_mode": pairs_per_mode, "total_events": total_events}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('states'))}, {_fmt(inp.get('fluctuations'))}, {_fmt(inp.get('modes'))}, and {_fmt(inp.get('pairs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fluctuations per state is {_fmt(res['fluctuations_per_state'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fluctuations per state are the fluctuations over the states, which is {_fmt(res['fluctuations_per_state'])}." , f"The modes per state are the modes over the states, which is {_fmt(res['modes_per_state'])}." , f"The pairs per mode are the pairs over the modes, which is {_fmt(res['pairs_per_mode'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the fluctuations per state times the states gives {_fmt(_r5(res['fluctuations_per_state'] * (inp.get('states'))))} which is the fluctuation count." 
def alt_agrees(inp, res):
    return abs(_r5(res['fluctuations_per_state'] * (inp.get('states'))) - (inp.get('fluctuations'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fluctuations per state {_fmt(res['fluctuations_per_state'])}", f"modes per state {_fmt(res['modes_per_state'])}", f"pairs per mode {_fmt(res['pairs_per_mode'])}", f"total events {_fmt(res['total_events'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'states': rng.randrange(2, 1001), 'fluctuations': rng.randrange(2, 100001), 'modes': rng.randrange(2, 10001), 'pairs': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["fluctuations_per_state"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a fluctuations per state above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'states': 20, 'fluctuations': 20000, 'modes': 2000, 'pairs': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

