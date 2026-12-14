"""Demo program for the Wind Energy Calculator Database (wind-energy-calculator-signature).
Run: python3 demo-wind-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# wind-energy-calculator-signature record 1: What A Wind Energy Calculator Is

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
    v = inp.get("wind_speed_m_s")
    if not _is_num(v) or v < 0 or v > 50:
        return {"error": "The wind speed must be a number zero or larger."}
    wind_speed_m_s = v
    v = inp.get("rotor_diameter_m")
    if not _is_num(v) or v < 0.1 or v > 200:
        return {"error": "The rotor width must be a number from one tenth of a metre to two hundred metres."}
    rotor_diameter_m = v
    v = inp.get("air_density_kg_m3")
    if not _is_num(v) or v < 0.5 or v > 3:
        return {"error": "The air weight must be a number from half a kilogram to three kilograms per cubic metre."}
    air_density_kg_m3 = v
    v = inp.get("efficiency_percent")
    if not _is_num(v) or v < 0 or v > 59:
        return {"error": "The share turned into power must be a number from zero to fifty-nine."}
    efficiency_percent = v

    swept_area_m2 = math.pi * (rotor_diameter_m / 2.0) * (rotor_diameter_m / 2.0)
    power_w = 0.5 * air_density_kg_m3 * swept_area_m2 * wind_speed_m_s * wind_speed_m_s * wind_speed_m_s * (efficiency_percent / 100.0)
    power_kw = power_w / 1000.0
    daily_energy_kwh = power_kw * 24.0

    res = {"wind_speed_m_s": wind_speed_m_s, "rotor_diameter_m": rotor_diameter_m, "air_density_kg_m3": air_density_kg_m3, "efficiency_percent": efficiency_percent}
    res["swept_area_m2"] = _r5(swept_area_m2)
    res["power_w"] = _r5(power_w)
    res["power_kw"] = _r5(power_kw)
    res["daily_energy_kwh"] = _r5(daily_energy_kwh)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("wind speed " + _fmt(res["wind_speed_m_s"]) + " metres per second")
    parts.append("rotor width " + _fmt(res["rotor_diameter_m"]) + " metres")
    parts.append("air weight " + _fmt(res["air_density_kg_m3"]) + " kilograms per cubic metre")
    parts.append("share turned into power " + _fmt(res["efficiency_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("wind speed " + _fmt(inp.get("wind_speed_m_s")) + " metres per second")
    parts.append("rotor width " + _fmt(inp.get("rotor_diameter_m")) + " metres")
    parts.append("air weight " + _fmt(inp.get("air_density_kg_m3")) + " kilograms per cubic metre")
    parts.append("share turned into power " + _fmt(inp.get("efficiency_percent")) + " percent")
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
    return [f"swept area {_fmt(res['swept_area_m2'])} square metres", f"power {_fmt(res['power_w'])} watts", f"power {_fmt(res['power_kw'])} kilowatts", f"daily energy {_fmt(res['daily_energy_kwh'])} kilowatt hours"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["swept_area_m2"] > 1000:
            over += 1
    return f"100 seeded wind power values: {over} with swept area over 1000 and {100 - over} at or under it."

TABLES = {'wind_speed_m_s': [0, 3, 5, 10, 15], 'rotor_diameter_m': [1, 5, 10, 20], 'air_density_kg_m3': [1.0, 1.225, 1.5], 'efficiency_percent': [20, 25, 30, 35]}

inputs = {'wind_speed_m_s': 10, 'rotor_diameter_m': 10, 'air_density_kg_m3': 1.225, 'efficiency_percent': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

