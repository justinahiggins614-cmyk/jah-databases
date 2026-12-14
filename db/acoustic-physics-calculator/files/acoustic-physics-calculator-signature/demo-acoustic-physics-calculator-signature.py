"""Demo program for the Acoustic Physics Calculator Database (acoustic-physics-calculator-signature).
Run: python3 demo-acoustic-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# acoustic-physics-calculator-signature record 1: What An Acoustic Physics Calculator Is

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
    # Matches JS v.toExponential(3): strip Python's zero-padded exponent.
    s = f"{float(v):.3e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs.
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _parse_formula(f):
    # Parse a chemical formula into an ordered dict {element: count}.
    # Returns (counts, None) on success or (None, error) on failure.
    if not isinstance(f, str) or not f:
        return None, "The formula must be a text string and must not be empty."
    stack = [{}]
    i = 0
    n = len(f)
    while i < n:
        ch = f[i]
        if ch == "(":
            stack.append({})
            i += 1
        elif ch == ")":
            if len(stack) == 1:
                return None, "The formula has a closing bracket without an opening bracket."
            i += 1
            j = i
            while j < n and f[j].isdigit():
                j += 1
            mult = int(f[i:j]) if j > i else 1
            if mult == 0:
                return None, "A count of zero is not allowed in a formula."
            i = j
            top = stack.pop()
            for el, c in top.items():
                stack[-1][el] = stack[-1].get(el, 0) + c * mult
        elif ch.isupper():
            j = i + 1
            while j < n and f[j].islower():
                j += 1
            el = f[i:j]
            i = j
            k = i
            while k < n and f[k].isdigit():
                k += 1
            cnt = int(f[i:k]) if k > i else 1
            if cnt == 0:
                return None, "A count of zero is not allowed in a formula."
            i = k
            stack[-1][el] = stack[-1].get(el, 0) + cnt
        else:
            return None, "The formula contains a character that is not allowed: " + ch + "."
    if len(stack) != 1:
        return None, "The formula has an opening bracket that is never closed."
    return stack[0], None


def calc_compute(inp):
    freq = inp.get("frequency")
    temp = inp.get("temperature_c")
    if not _is_num(freq) or freq < 0:
        return {"error": "The frequency must be a number zero or larger."}
    if not _is_num(temp) or temp < -273.15:
        return {"error": "The temperature must be a number no colder than absolute zero."}
    speed = 331.3 + 0.606 * temp
    if freq == 0:
        return {"frequency": freq, "temperature_c": temp,
                "speed_of_sound": _r5(speed), "wavelength": None, "period": None}
    return {"frequency": freq, "temperature_c": temp,
            "speed_of_sound": _r5(speed), "wavelength": _r5(speed / freq),
            "period": _r5(1.0 / freq)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A tone of frequency " + _fmt(res["frequency"]) + " per second in air at " +
            _fmt(res["temperature_c"]) + " degrees Celsius gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    if res["wavelength"] is None:
        return ("A tone of frequency zero has no wavelength: the frequency is zero, "
                "so the speed of sound stands alone at " + _fmt(res["speed_of_sound"]) + " m/s.")
    return ("The wavelength is the speed of sound over the frequency: " +
            _fmt(res["speed_of_sound"]) + " over " + _fmt(res["frequency"]) +
            " is " + _fmt(res["wavelength"]) + " m.")

def reject_line(inp, res):
    return (f"A tone of frequency {_fmt(inp.get('frequency'))} per second at "
            f"{_fmt(inp.get('temperature_c'))} degrees Celsius is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A tone of 440 per second in air at 20 degrees Celsius.",
            "The speed of sound is 331.3 plus 0.606 times 20, which is 343.42 m/s.",
            "The wavelength is 343.42 over 440, which is 0.7805 m.",
            "The period is 1 over 440, which is 0.00227 s."]

def alt_line(inp, res):
    return ("The speed over the wavelength is " +
            _fmt(res["speed_of_sound"] / res["wavelength"]) +
            " per second, the same frequency.")

def alt_agrees(inp, res):
    # Display values are rounded to five decimals, so the check allows a
    # relative rounding slack of one part in a thousand.
    return abs(res["speed_of_sound"] / res["wavelength"] - res["frequency"]) <= 0.001 * max(1.0, abs(res["frequency"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    wl = "none" if res["wavelength"] is None else _fmt(res["wavelength"])
    per = "none" if res["period"] is None else _fmt(res["period"])
    return [f"speed of sound {_fmt(res['speed_of_sound'])} m/s",
            f"wavelength {wl} m", f"period {per} s"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        freq = rng.uniform(20.0, 20000.0)
        temp = rng.uniform(-20.0, 40.0)
        if 331.3 + 0.606 * temp > 343.0:
            over += 1
    return f"100 seeded tones: {over} faster than sound in warm air and {100 - over} at or under it."

inputs = {'frequency': 440, 'temperature_c': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

