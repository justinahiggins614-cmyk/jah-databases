"""Demo program for the Ship Stability Calculator Database (ship-stability-calculator-signature).
Run: python3 demo-ship-stability-calculator-signature.py
The calculator computes from the numbers given.
"""
# ship-stability-calculator-signature record 1: What A Ship Stability Calculator Is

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
    kg = inp.get("kg_m")
    if not _is_num(length) or length < 0 or length > 1000:
        return {"error": "The length must be a number from zero to one thousand."}
    if not _is_num(beam) or beam < 0 or beam > 100:
        return {"error": "The beam must be a number from zero to one hundred."}
    if not _is_num(draft) or draft < 0 or draft > 50:
        return {"error": "The draft must be a number from zero to fifty."}
    if not _is_num(cb) or cb < 0.05 or cb > 1:
        return {"error": "The block coefficient must be a number from five hundredths to one."}
    if not _is_num(kg) or kg < 0 or kg > 20:
        return {"error": "The centre of gravity height must be a number from zero to twenty."}
    volume = _r5(length * beam * draft * cb)
    inertia = _r5(length * beam * beam * beam / 12)
    bm = _r5(inertia / volume) if volume > 0 else 0
    kb = _r5(draft / 2)
    gm = _r5(kb + bm - kg)
    return {"length_m": _r5(length), "beam_m": _r5(beam), "draft_m": _r5(draft),
            "block_coefficient": _r5(cb), "kg_m": _r5(kg), "volume_m3": volume,
            "second_moment": inertia, "metacentric_radius": bm, "kb_m": kb,
            "metacentric_height": gm}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('length_m'))} metres long with a beam of "
            f"{_fmt(inp.get('beam_m'))} metres, a draft of {_fmt(inp.get('draft_m'))} metres, "
            f"a block coefficient of {_fmt(inp.get('block_coefficient'))}, and a centre of "
            f"gravity height of {_fmt(inp.get('kg_m'))} metres")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The metacentric height is the centre of buoyancy plus the metacentric radius "
            f"minus the centre of gravity height, which is {_fmt(res['kb_m'])} plus "
            f"{_fmt(res['metacentric_radius'])} minus {_fmt(inp.get('kg_m'))}, which is "
            f"{_fmt(res['metacentric_height'])} metres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The volume is {_fmt(inp.get('length_m'))} times {_fmt(inp.get('beam_m'))} times {_fmt(inp.get('draft_m'))} times {_fmt(inp.get('block_coefficient'))}, which is {_fmt(res['volume_m3'])} cubic metres.",
            f"The second moment is {_fmt(inp.get('length_m'))} times {_fmt(inp.get('beam_m'))} times {_fmt(inp.get('beam_m'))} times {_fmt(inp.get('beam_m'))} over twelve, which is {_fmt(res['second_moment'])}.",
            f"The metacentric height is {_fmt(res['kb_m'])} plus {_fmt(res['metacentric_radius'])} minus {_fmt(inp.get('kg_m'))}, which is {_fmt(res['metacentric_height'])} metres."]

def alt_line(inp, res):
    return (f"Work it from the second moment: {_fmt(res['second_moment'])} over "
            f"{_fmt(res['volume_m3'])} is {_fmt(res['metacentric_radius'])}, the metacentric radius.")

def alt_agrees(inp, res):
    if res["volume_m3"] > 0:
        return _r5(res["second_moment"] / res["volume_m3"]) == res["metacentric_radius"]
    return res["metacentric_radius"] == 0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"volume {_fmt(res['volume_m3'])} cubic metres",
            f"second moment {_fmt(res['second_moment'])}",
            f"metacentric radius {_fmt(res['metacentric_radius'])} metres",
            f"centre of buoyancy {_fmt(res['kb_m'])} metres",
            f"metacentric height {_fmt(res['metacentric_height'])} metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        length = rng.randrange(50, 201)
        beam = rng.randrange(10, 31)
        draft = rng.randrange(3, 11)
        cb = rng.randrange(20, 61) / 100.0
        kg = rng.randrange(200, 801) / 100.0
        volume = _r5(length * beam * draft * cb)
        inertia = _r5(length * beam * beam * beam / 12)
        bm = _r5(inertia / volume) if volume > 0 else 0
        gm = _r5(_r5(draft / 2) + bm - kg)
        if gm > 5:
            over += 1
    return f"100 seeded ships: {over} with a metacentric height over five metres and {100 - over} at or under it."

inputs = {'length_m': 100, 'beam_m': 15, 'draft_m': 5, 'block_coefficient': 0.35, 'kg_m': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

