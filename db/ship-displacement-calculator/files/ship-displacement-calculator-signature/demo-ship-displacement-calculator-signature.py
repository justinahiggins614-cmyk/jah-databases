"""Demo program for the Ship Displacement Calculator Database (ship-displacement-calculator-signature).
Run: python3 demo-ship-displacement-calculator-signature.py
The calculator computes from the numbers given.
"""
# ship-displacement-calculator-signature record 1: What A Ship Displacement Calculator Is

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
    length = inp.get("length_m")
    beam = inp.get("beam_m")
    draft = inp.get("draft_m")
    cb = inp.get("block_coefficient")
    if not _is_num(length) or length < 0 or length > 1000:
        return {"error": "The length must be a number from zero to one thousand."}
    if not _is_num(beam) or beam < 0 or beam > 100:
        return {"error": "The beam must be a number from zero to one hundred."}
    if not _is_num(draft) or draft < 0 or draft > 50:
        return {"error": "The draft must be a number from zero to fifty."}
    if not _is_num(cb) or cb < 0.05 or cb > 1:
        return {"error": "The block coefficient must be a number from five hundredths to one."}
    volume = _r5(length * beam * draft * cb)
    disp_t = _r5(volume * 1.025)
    disp_lt = _r5(disp_t / 1.016)
    return {"length_m": _r5(length), "beam_m": _r5(beam), "draft_m": _r5(draft),
            "block_coefficient": _r5(cb), "volume_m3": volume,
            "displacement_tonnes": disp_t, "displacement_long_tons": disp_lt}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('length_m'))} metres long with a beam of "
            f"{_fmt(inp.get('beam_m'))} metres, a draft of {_fmt(inp.get('draft_m'))} metres, "
            f"and a block coefficient of {_fmt(inp.get('block_coefficient'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The displacement is the volume times one point zero two five, which is "
            f"{_fmt(res['volume_m3'])} times one point zero two five, which is "
            f"{_fmt(res['displacement_tonnes'])} tonnes.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The volume is {_fmt(inp.get('length_m'))} times {_fmt(inp.get('beam_m'))} times {_fmt(inp.get('draft_m'))} times {_fmt(inp.get('block_coefficient'))}, which is {_fmt(res['volume_m3'])} cubic metres.",
            f"The displacement in tonnes is {_fmt(res['volume_m3'])} times one point zero two five, which is {_fmt(res['displacement_tonnes'])} tonnes.",
            f"The displacement in long tons is {_fmt(res['displacement_tonnes'])} over one point zero one six, which is {_fmt(res['displacement_long_tons'])} long tons."]

def alt_line(inp, res):
    return (f"Work it from the volume: {_fmt(res['volume_m3'])} times one point zero two five "
            f"is {_fmt(res['displacement_tonnes'])}, the displacement in tonnes.")

def alt_agrees(inp, res):
    return _r5(res["volume_m3"] * 1.025) == res["displacement_tonnes"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"volume {_fmt(res['volume_m3'])} cubic metres",
            f"displacement {_fmt(res['displacement_tonnes'])} tonnes",
            f"displacement {_fmt(res['displacement_long_tons'])} long tons"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        length = rng.randrange(50, 201)
        beam = rng.randrange(10, 31)
        draft = rng.randrange(3, 11)
        cb = rng.randrange(20, 61) / 100.0
        disp = _r5(_r5(length * beam * draft * cb) * 1.025)
        if disp > 1000:
            over += 1
    return f"100 seeded ships: {over} with a displacement over one thousand tonnes and {100 - over} at or under it."

inputs = {'length_m': 100, 'beam_m': 15, 'draft_m': 5, 'block_coefficient': 0.35}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

