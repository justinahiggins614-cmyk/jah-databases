"""Demo program for the Global Illumination Calculator Database (global-illumination-calculator-signature).
Run: python3 demo-global-illumination-calculator-signature.py
The calculator computes from the numbers given.
"""
# global-illumination-calculator-signature record 1: What A Global Illumination Calculator Is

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

def _albedo_power(albedo, bounces):
    p = 1.0
    for _ in range(int(bounces)):
        p *= albedo
    return p

def calc_compute(inp):
    direct = inp.get("direct_light")
    sources = inp.get("sources")
    albedo = inp.get("albedo")
    bounces = inp.get("bounces")
    if not _is_num(direct) or direct < 0 or direct > 10000:
        return {"error": "The direct light must be a number from zero to ten thousand."}
    if not _is_whole(sources) or sources < 1 or sources > 1000:
        return {"error": "The sources must be a whole number from one to one thousand."}
    if not _is_num(albedo) or albedo < 0.01 or albedo > 1:
        return {"error": "The albedo must be a number from one hundredth to one."}
    if not _is_whole(bounces) or bounces < 0 or bounces > 100:
        return {"error": "The bounces must be a whole number from zero to one hundred."}
    sources = int(sources)
    bounces = int(bounces)
    total_direct = _r5(direct * sources)
    indirect = _r5(total_direct * _albedo_power(albedo, bounces))
    total = _r5(total_direct + indirect)
    ratio = _r5(indirect / total * 100) if total > 0 else 0
    return {"direct_light": _r5(direct), "sources": sources, "albedo": _r5(albedo),
            "bounces": bounces, "total_direct": total_direct, "indirect_light": indirect,
            "total_light": total, "indirect_percent": ratio}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('direct_light'))} direct light from {_fmt(inp.get('sources'))} sources, "
            f"albedo {_fmt(inp.get('albedo'))}, and {_fmt(inp.get('bounces'))} bounces")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total direct light is the direct light times the sources, which is "
            f"{_fmt(res['direct_light'])} times {_fmt(res['sources'])}, which is "
            f"{_fmt(res['total_direct'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total direct light is {_fmt(inp.get('direct_light'))} times {_fmt(inp.get('sources'))}, which is {_fmt(res['total_direct'])}.",
            f"The indirect light is {_fmt(res['total_direct'])} times the albedo to the bounces, which is {_fmt(res['indirect_light'])}.",
            f"The total light is {_fmt(res['total_direct'])} plus {_fmt(res['indirect_light'])}, which is {_fmt(res['total_light'])}."]

def alt_line(inp, res):
    return (f"Work it from the two lights: {_fmt(res['total_direct'])} plus {_fmt(res['indirect_light'])} "
            f"is {_fmt(res['total_light'])}, the total light.")

def alt_agrees(inp, res):
    return _r5(res["total_direct"] + res["indirect_light"]) == res["total_light"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total direct {_fmt(res['total_direct'])}",
            f"indirect {_fmt(res['indirect_light'])}",
            f"total light {_fmt(res['total_light'])}",
            f"indirect share {_fmt(res['indirect_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        direct = rng.randrange(10, 201)
        sources = rng.randrange(1, 5)
        albedo = rng.randrange(10, 91) / 100.0
        bounces = rng.randrange(1, 5)
        total = _r5(_r5(direct * sources) + _r5(_r5(direct * sources) * _albedo_power(albedo, bounces)))
        if total > 500:
            over += 1
    return f"100 seeded scenes: {over} with a total light over five hundred and {100 - over} at or under it."

inputs = {'direct_light': 100, 'sources': 2, 'albedo': 0.5, 'bounces': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

