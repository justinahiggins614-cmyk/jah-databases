"""Demo program for the Geographic Coordinate Calculator Database (geographic-coordinate-calculator-signature).
Run: python3 demo-geographic-coordinate-calculator-signature.py
The calculator computes from the numbers given.
"""
# geographic-coordinate-calculator-signature record 1: What A Geographic Coordinate Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("degrees")
    if not _is_whole(v) or v < -180 or v > 180:
        return {"error": "The degrees must be a whole number from minus one hundred and eighty to one hundred and eighty."}
    degrees = int(v)
    v = inp.get("minutes")
    if not _is_num(v) or v < 0 or v > 59:
        return {"error": "The minutes must be a number from zero to fifty-nine."}
    minutes = v
    v = inp.get("seconds")
    if not _is_num(v) or v < 0 or v > 59.999:
        return {"error": "The seconds must be a number from zero to just under sixty."}
    seconds = v

    decimal_degrees = (degrees + minutes / 60.0 + seconds / 3600.0) if degrees >= 0 else (degrees - minutes / 60.0 - seconds / 3600.0)
    radians = decimal_degrees * math.pi / 180.0
    total_seconds = abs(degrees) * 3600.0 + minutes * 60.0 + seconds
    decimal_minutes = decimal_degrees * 60.0

    res = {"degrees": degrees, "minutes": minutes, "seconds": seconds}
    res["decimal_degrees"] = _r5(decimal_degrees)
    res["radians"] = _r5(radians)
    res["total_seconds"] = _r5(total_seconds)
    res["decimal_minutes"] = _r5(decimal_minutes)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("degrees " + _fmt(res["degrees"]) + " degrees")
    parts.append("minutes " + _fmt(res["minutes"]) + " minutes of arc")
    parts.append("seconds " + _fmt(res["seconds"]) + " seconds of arc")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("degrees " + _fmt(inp.get("degrees")) + " degrees")
    parts.append("minutes " + _fmt(inp.get("minutes")) + " minutes of arc")
    parts.append("seconds " + _fmt(inp.get("seconds")) + " seconds of arc")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"decimal degrees {_fmt(res['decimal_degrees'])} degrees", f"radians {_fmt(res['radians'])} radians", f"total arc seconds {_fmt(res['total_seconds'])} seconds of arc", f"decimal minutes {_fmt(res['decimal_minutes'])} minutes of arc"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["decimal_degrees"] > 30:
            over += 1
    return f"100 seeded geographic coordinates: {over} with decimal degrees over 30 and {100 - over} at or under it."

TABLES = {'degrees': [0, 10, 20, 51, -73], 'minutes': [0, 15, 30, 45], 'seconds': [0, 15, 30, 45]}

inputs = {'degrees': 20, 'minutes': 20, 'seconds': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

