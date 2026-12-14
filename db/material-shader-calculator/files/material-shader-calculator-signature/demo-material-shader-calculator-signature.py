"""Demo program for the Material Shader Calculator Database (material-shader-calculator-signature).
Run: python3 demo-material-shader-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-shader-calculator-signature record 1: What A Material Shader Calculator Is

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
    albedo = inp.get("albedo")
    roughness = inp.get("roughness")
    metallic = inp.get("metallic")
    light = inp.get("light")
    if not _is_num(albedo) or albedo < 0 or albedo > 1:
        return {"error": "The albedo must be a number from zero to one."}
    if not _is_num(roughness) or roughness < 0 or roughness > 1:
        return {"error": "The roughness must be a number from zero to one."}
    if not _is_num(metallic) or metallic < 0 or metallic > 1:
        return {"error": "The metallic must be a number from zero to one."}
    if not _is_num(light) or light < 0 or light > 10000:
        return {"error": "The light must be a number from zero to ten thousand."}
    diffuse = _r5(albedo * (1 - metallic) * light)
    specular = _r5(light * metallic * (1 - roughness))
    total = _r5(diffuse + specular)
    reflectance = _r5(total / light) if light > 0 else 0
    return {"albedo": _r5(albedo), "roughness": _r5(roughness), "metallic": _r5(metallic),
            "light": _r5(light), "diffuse": diffuse, "specular": specular,
            "total_light": total, "reflectance": reflectance}

def _inputs_phrase(inp):
    return (f"albedo {_fmt(inp.get('albedo'))}, roughness {_fmt(inp.get('roughness'))}, "
            f"metallic {_fmt(inp.get('metallic'))}, and light {_fmt(inp.get('light'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The diffuse light is the albedo times one minus the metallic times the light, which is "
            f"{_fmt(res['albedo'])} times one minus {_fmt(res['metallic'])} times {_fmt(res['light'])}, "
            f"which is {_fmt(res['diffuse'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The diffuse light is {_fmt(inp.get('albedo'))} times one minus {_fmt(inp.get('metallic'))} times {_fmt(inp.get('light'))}, which is {_fmt(res['diffuse'])}.",
            f"The specular light is {_fmt(inp.get('light'))} times {_fmt(inp.get('metallic'))} times one minus {_fmt(inp.get('roughness'))}, which is {_fmt(res['specular'])}.",
            f"The total light is {_fmt(res['diffuse'])} plus {_fmt(res['specular'])}, which is {_fmt(res['total_light'])}."]

def alt_line(inp, res):
    return (f"Work it from the two lights: {_fmt(res['diffuse'])} plus {_fmt(res['specular'])} "
            f"is {_fmt(res['total_light'])}, the total light.")

def alt_agrees(inp, res):
    return _r5(res["diffuse"] + res["specular"]) == res["total_light"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"diffuse {_fmt(res['diffuse'])}",
            f"specular {_fmt(res['specular'])}",
            f"total light {_fmt(res['total_light'])}",
            f"reflectance {_fmt(res['reflectance'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        albedo = rng.randrange(10, 91) / 100.0
        metallic = rng.randrange(0, 51) / 100.0
        light = rng.randrange(10, 201)
        total = _r5(_r5(albedo * (1 - metallic) * light) + _r5(light * metallic * (1 - 0.5)))
        if total > 50:
            over += 1
    return f"100 seeded materials: {over} with a total light over fifty and {100 - over} at or under it."

inputs = {'albedo': 0.4, 'roughness': 0.25, 'metallic': 0.1, 'light': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

