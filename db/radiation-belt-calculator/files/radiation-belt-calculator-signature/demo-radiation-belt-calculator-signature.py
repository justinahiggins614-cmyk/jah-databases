"""Demo program for the Radiation Belt Calculator Database (radiation-belt-calculator-signature).
Run: python3 demo-radiation-belt-calculator-signature.py
The calculator computes from the numbers given.
"""
# radiation-belt-calculator-signature record 1: What A Radiation Belt Calculator Is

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
    ls = inp.get("l_shell")
    e = inp.get("energy")
    fl = inp.get("flux")
    pitch = inp.get("pitch")
    for k, val, lo, hi in (("L shell", ls, 1.2, 10), ("energy", e, 0.01, 10), ("flux", fl, 1, 1000000), ("pitch angle", pitch, 1, 89)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    drift = _r5(43.8 / (ls * e))
    bounce = _r5(0.117 * ls / math.sqrt(e))
    fpe = _r5(fl / e)
    loss = _r5(math.degrees(math.asin(1 / math.pow(ls, 1.5))))
    return {"l_shell": ls, "energy": e, "flux": fl, "pitch": pitch,
            "drift_period": drift, "bounce_period": bounce, "flux_per_energy": fpe, "loss_cone": loss}
def _inputs_phrase(inp):
    return f"shell {_fmt(inp.get('l_shell'))}, energy {_fmt(inp.get('energy'))}, flux {_fmt(inp.get('flux'))}, and pitch {_fmt(inp.get('pitch'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The drift is forty-three point eight over the shell times the energy, which is {_fmt(res['drift_period'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The drift is forty-three point eight over the shell times the energy, which is {_fmt(res['drift_period'])}." , f"The bounce is nought point one one seven times the shell over the root of the energy, which is {_fmt(res['bounce_period'])}." , f"The flux per energy is the flux over the energy, which is {_fmt(res['flux_per_energy'])}." ]
def alt_line(inp, res):
    return f"Check the flux per energy the other way: the flux over the energy is {_fmt(res['flux_per_energy'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["flux"] / res["energy"]) - res["flux_per_energy"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"drift {_fmt(res['drift_period'])}", f"bounce {_fmt(res['bounce_period'])}", f"flux per energy {_fmt(res['flux_per_energy'])}", f"loss cone {_fmt(res['loss_cone'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ls = rng.randrange(120, 1001) / 100
        e = rng.randrange(1, 1001) / 100
        if 43.8 / (ls * e) < 20:
            over += 1
    return f'100 seeded belts: {over} drift faster than twenty and {100 - over} drift twenty or slower.'

inputs = {'l_shell': 4, 'energy': 1, 'flux': 1000, 'pitch': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

