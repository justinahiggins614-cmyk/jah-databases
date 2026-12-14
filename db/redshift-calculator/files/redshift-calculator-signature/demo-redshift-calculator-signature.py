"""Demo program for the Redshift Calculator Database (redshift-calculator-signature).
Run: python3 demo-redshift-calculator-signature.py
The calculator computes from the numbers given.
"""
# redshift-calculator-signature record 1: What A Redshift Calculator Is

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

# Astronomy constants, identical in the Python prelude and the JS prelude
# below, and matching wave 56's general-relativity calculator (G, c,
# solar mass, Earth mass) so Schwarzschild radii agree exactly.
G_CONST = 6.67430e-11
C_LIGHT = 299792458
C_LIGHT_KMS = 299792.458
M_SUN = 1.98847e30
M_EARTH = 5.972e24
R_SUN_M = 6.9634e8
R_SUN_KM = 696340.0
R_EARTH_KM = 6371.0
AU_KM = 1.495978707e8
MPC_KM = 3.085677581e19
SIGMA = 5.670374419e-8
SEC_YEAR = 31557600.0
LIGHT_MIN_KM = 17987547.48
T_SUN_K = 5778.0


def calc_compute(inp):
    v = inp.get("observed_nm")
    if not _is_num(v) or v < 1 or v > 100000:
        return {"error": "The observed wavelength must be a number from one to one hundred thousand."}
    observed_nm = v
    v = inp.get("emitted_nm")
    if not _is_num(v) or v < 1 or v > 100000:
        return {"error": "The emitted wavelength must be a number from one to one hundred thousand."}
    emitted_nm = v

    redshift = observed_nm / emitted_nm - 1.0
    recession_velocity_km_s = C_LIGHT_KMS * ((1.0 + redshift) ** 2 - 1.0) / ((1.0 + redshift) ** 2 + 1.0)
    scale_factor = 1.0 / (1.0 + redshift)
    wavelength_shift_nm = observed_nm - emitted_nm

    res = {"observed_nm": observed_nm, "emitted_nm": emitted_nm}
    res["redshift"] = _r5(redshift)
    res["recession_velocity_km_s"] = _r5(recession_velocity_km_s)
    res["scale_factor"] = _r5(scale_factor)
    res["wavelength_shift_nm"] = _r5(wavelength_shift_nm)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("observed wavelength " + _fmt(res["observed_nm"]) + " nanometres")
    parts.append("emitted wavelength " + _fmt(res["emitted_nm"]) + " nanometres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("observed wavelength " + _fmt(inp.get("observed_nm")) + " nanometres")
    parts.append("emitted wavelength " + _fmt(inp.get("emitted_nm")) + " nanometres")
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
    return [f"redshift {_fmt(res['redshift'])} times", f"recession velocity {_fmt(res['recession_velocity_km_s'])} kilometres per second", f"scale factor {_fmt(res['scale_factor'])} of the present size", f"wavelength shift {_fmt(res['wavelength_shift_nm'])} nanometres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["redshift"] > 0.05:
            over += 1
    return f"100 seeded redshifts: {over} with redshift over 0.05 and {100 - over} at or under it."

TABLES = {'observed_nm': [400, 486.1, 656.28, 700, 1000], 'emitted_nm': [400, 486.1, 656.28, 700]}

inputs = {'observed_nm': 700, 'emitted_nm': 656.28}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

