"""Demo program for the Ecosystem Energy Calculator Database (ecosystem-energy-calculator-signature).
Run: python3 demo-ecosystem-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-energy-calculator-signature record 1: What An Ecosystem Energy Calculator Is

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
    eff = inp.get("eff")
    level = inp.get("level")
    if not _is_num(energy) or energy < 0 or energy > 1000000:
        return {"error": "The producer energy must be a number from 0 to 1000000."}
    if not _is_num(eff) or eff < 1 or eff > 100:
        return {"error": "The transfer efficiency must be a number from 1 to 100."}
    if not _is_whole(level) or level < 1 or level > 10:
        return {"error": "The trophic level must be a whole number from 1 to 10."}
    level_energy = _r5(energy * math.pow(eff / 100, level - 1))
    next_energy = _r5(energy * math.pow(eff / 100, level))
    loss = _r5(100 - eff)
    return {"energy": energy, "eff": eff, "level": level, "level_energy": level_energy, "next_energy": next_energy, "loss": loss}
def _inputs_phrase(inp):
    return f"a ecosystem energy calculator with producer energy {_fmt(inp.get('energy'))}, transfer efficiency {_fmt(inp.get('eff'))} and trophic level {_fmt(inp.get('level'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The energy at level is {_fmt(res['level_energy'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The energy at level is {_fmt(res['level_energy'])}.", f"The energy at next level is {_fmt(res['next_energy'])}.", f"The loss is {_fmt(res['loss'])}."]
def alt_line(inp, res):
    return f"Check the level energy the other way: the next level energy over the efficiency times one hundred is {_fmt(_r5(res['next_energy'] / res['eff'] * 100))}, which is the energy at the level."
def alt_agrees(inp, res):
    return abs(res["next_energy"] / res["eff"] * 100 - res["level_energy"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"energy at level {_fmt(res['level_energy'])}", f"energy at next level {_fmt(res['next_energy'])}", f"loss {_fmt(res['loss'])}", f"trophic level {_fmt(res['level'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['energy'] = rng.randrange(0, 100000000 + 1) / 100
        inp['eff'] = rng.randrange(100, 10000 + 1) / 100
        inp['level'] = rng.randrange(1, 10 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['level_energy'] > 10:
            over += 1
    return f'100 seeded ecosystem energy calculators: {over} with energy at level over 10 and {100 - over} at or under it.'

inputs = {'energy': 10000, 'eff': 10, 'level': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

