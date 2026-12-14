"""Demo program for the Telescope Resolution Calculator Database (telescope-resolution-calculator-signature).
Run: python3 demo-telescope-resolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# telescope-resolution-calculator-signature record 1: What A Telescope Resolution Calculator Is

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
    v = inp.get("aperture_mm")
    if not _is_num(v) or v < 10 or v > 10000:
        return {"error": "The aperture must be a number from ten to ten thousand millimetres."}
    aperture_mm = v
    v = inp.get("wavelength_nm")
    if not _is_num(v) or v < 380 or v > 1600:
        return {"error": "The wavelength must be a number from three hundred and eighty to one thousand six hundred nanometres."}
    wavelength_nm = v

    rayleigh_arcsec = 1.22 * (wavelength_nm * 1e-9) / (aperture_mm * 1e-3) * 206265.0
    dawes_arcsec = 116.0 / aperture_mm
    max_magnification = 2.0 * aperture_mm
    aperture_inches = aperture_mm / 25.4

    res = {"aperture_mm": aperture_mm, "wavelength_nm": wavelength_nm}
    res["rayleigh_arcsec"] = _r5(rayleigh_arcsec)
    res["dawes_arcsec"] = _r5(dawes_arcsec)
    res["max_magnification"] = _r5(max_magnification)
    res["aperture_inches"] = _r5(aperture_inches)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("aperture " + _fmt(res["aperture_mm"]) + " millimetres")
    parts.append("wavelength " + _fmt(res["wavelength_nm"]) + " nanometres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("aperture " + _fmt(inp.get("aperture_mm")) + " millimetres")
    parts.append("wavelength " + _fmt(inp.get("wavelength_nm")) + " nanometres")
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
    return [f"Rayleigh limit {_fmt(res['rayleigh_arcsec'])} arcseconds", f"Dawes limit {_fmt(res['dawes_arcsec'])} arcseconds", f"greatest useful magnification {_fmt(res['max_magnification'])} times", f"aperture {_fmt(res['aperture_inches'])} inches"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["rayleigh_arcsec"] > 1:
            over += 1
    return f"100 seeded telescope resolutions: {over} with Rayleigh limit over 1 and {100 - over} at or under it."

TABLES = {'aperture_mm': [50, 100, 200, 500], 'wavelength_nm': [380, 486, 550, 656]}

inputs = {'aperture_mm': 200, 'wavelength_nm': 760}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

