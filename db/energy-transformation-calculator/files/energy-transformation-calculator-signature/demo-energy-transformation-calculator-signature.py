"""Demo program for the Energy Transformation Calculator Database (energy-transformation-calculator-signature).
Run: python3 demo-energy-transformation-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-transformation-calculator-signature record 1: What An Energy Transformation Calculator Is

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
    energy = inp.get("energy")
    eff_pct = inp.get("eff_pct")
    if not _is_num(energy) or energy < 0.1 or energy > 1000000:
        return {"error": "The input energy must be a number from 0.1 to 1000000."}
    if not _is_num(eff_pct) or eff_pct < 0 or eff_pct > 100:
        return {"error": "The efficiency must be a number from 0 to 100."}
    out_u = energy * eff_pct / 100
    output_energy = _r5(out_u)
    wasted_energy = _r5(energy - out_u)
    output_kj = _r5(out_u / 1000)
    return {"energy": energy, "eff_pct": eff_pct, "output_energy": output_energy, "wasted_energy": wasted_energy, "output_kj": output_kj}
def _inputs_phrase(inp):
    return f"a energy transformation calculator with input energy {_fmt(inp.get('energy'))} and efficiency {_fmt(inp.get('eff_pct'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The output energy is {_fmt(res['output_energy'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The output energy is {_fmt(res['output_energy'])}.", f"The wasted energy is {_fmt(res['wasted_energy'])}.", f"The efficiency is {_fmt(res['eff_pct'])}."]
def alt_line(inp, res):
    return f"Check the energy the other way: the output energy plus the wasted energy is {_fmt(_r5(res['output_energy'] + res['wasted_energy']))}, which is the input energy."
def alt_agrees(inp, res):
    return abs(res["output_energy"] + res["wasted_energy"] - res["energy"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"output energy {_fmt(res['output_energy'])}", f"wasted energy {_fmt(res['wasted_energy'])}", f"efficiency {_fmt(res['eff_pct'])}", f"output in kilojoules {_fmt(res['output_kj'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['energy'] = rng.randrange(10, 100000000 + 1) / 100
        inp['eff_pct'] = rng.randrange(0, 10000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['output_energy'] > 400:
            over += 1
    return f'100 seeded energy transformation calculators: {over} with output energy over 400 and {100 - over} at or under it.'

inputs = {'energy': 1000, 'eff_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

