"""Demo program for the Mission Fuel Calculator Database (mission-fuel-calculator-signature).
Run: python3 demo-mission-fuel-calculator-signature.py
The calculator computes from the numbers given.
"""
# mission-fuel-calculator-signature record 1: What A Mission Fuel Calculator Is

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
    v = inp.get("dry_mass_kg")
    if not _is_num(v) or v < 100 or v > 100000:
        return {"error": "The dry mass must be a number from one hundred to one hundred thousand kilograms."}
    dry_mass_kg = v
    v = inp.get("delta_v_m_s")
    if not _is_num(v) or v < 0 or v > 20000:
        return {"error": "The change in speed must be a number from zero to twenty thousand metres per second."}
    delta_v_m_s = v
    v = inp.get("exhaust_velocity_m_s")
    if not _is_num(v) or v < 1000 or v > 10000:
        return {"error": "The exhaust velocity must be a number from one thousand to ten thousand metres per second."}
    exhaust_velocity_m_s = v

    mass_ratio = math.exp(delta_v_m_s / exhaust_velocity_m_s)
    initial_mass_kg = dry_mass_kg * mass_ratio
    propellant_kg = initial_mass_kg - dry_mass_kg
    propellant_percent = propellant_kg / initial_mass_kg * 100.0

    res = {"dry_mass_kg": dry_mass_kg, "delta_v_m_s": delta_v_m_s, "exhaust_velocity_m_s": exhaust_velocity_m_s}
    res["mass_ratio"] = _r5(mass_ratio)
    res["initial_mass_kg"] = _r5(initial_mass_kg)
    res["propellant_kg"] = _r5(propellant_kg)
    res["propellant_percent"] = _r5(propellant_percent)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("dry mass " + _fmt(res["dry_mass_kg"]) + " kilograms")
    parts.append("change in speed " + _fmt(res["delta_v_m_s"]) + " metres per second")
    parts.append("exhaust velocity " + _fmt(res["exhaust_velocity_m_s"]) + " metres per second")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("dry mass " + _fmt(inp.get("dry_mass_kg")) + " kilograms")
    parts.append("change in speed " + _fmt(inp.get("delta_v_m_s")) + " metres per second")
    parts.append("exhaust velocity " + _fmt(inp.get("exhaust_velocity_m_s")) + " metres per second")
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
    return [f"mass ratio {_fmt(res['mass_ratio'])} to one", f"initial mass {_fmt(res['initial_mass_kg'])} kilograms", f"propellant mass {_fmt(res['propellant_kg'])} kilograms", f"propellant share {_fmt(res['propellant_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["mass_ratio"] > 2:
            over += 1
    return f"100 seeded mission fuel ratios: {over} with mass ratio over 2 and {100 - over} at or under it."

TABLES = {'dry_mass_kg': [100, 1000, 5000, 10000], 'delta_v_m_s': [0, 1000, 3000, 9000], 'exhaust_velocity_m_s': [1000, 2000, 3000, 4500]}

inputs = {'dry_mass_kg': 1000, 'delta_v_m_s': 3000, 'exhaust_velocity_m_s': 3000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

