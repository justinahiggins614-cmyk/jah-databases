"""Demo program for the Plasma Instability Calculator Database (plasma-instability-calculator-signature).
Run: python3 demo-plasma-instability-calculator-signature.py
The calculator computes from the numbers given.
"""
# plasma-instability-calculator-signature record 1: What A Plasma Instability Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    gradient = inp.get("gradient")
    field_t = inp.get("field_t")
    density = inp.get("density")
    if not _is_num(gradient) or gradient < 0.1 or gradient > 10:
        return {"error": "The gradient must be a number from one tenth to ten."}
    if not _is_num(field_t) or field_t < 0.1 or field_t > 20:
        return {"error": "The field must be a number from one tenth to twenty."}
    if not _is_num(density) or density < 0.1 or density > 100:
        return {"error": "The density must be a number from one tenth to one hundred."}
    growth_rate = _r5(gradient * math.sqrt(density) / field_t)
    alfven_speed = _r5(field_t / math.sqrt(density) * 100)
    critical_gradient = _r5(field_t * field_t / density)
    stability_margin = _r5(critical_gradient - gradient)
    return {"gradient": gradient, "field_t": field_t, "density": density, "growth_rate": growth_rate, "alfven_speed": alfven_speed, "critical_gradient": critical_gradient, "stability_margin": stability_margin}
def _inputs_phrase(inp):
    return f"A plasma instability calculator with gradient {_fmt(inp.get('gradient'))}, field {_fmt(inp.get('field_t'))} teslas, density {_fmt(inp.get('density'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The growth rate is {_fmt(inp.get('gradient'))} times the square root of {_fmt(inp.get('density'))} over {_fmt(inp.get('field_t'))}, which is {_fmt(res['growth_rate'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The growth rate is {_fmt(inp.get('gradient'))} times the square root of {_fmt(inp.get('density'))} over {_fmt(inp.get('field_t'))}, which is {_fmt(res['growth_rate'])}.", f"The Alfven speed is {_fmt(inp.get('field_t'))} over the square root of {_fmt(inp.get('density'))} times one hundred, which is {_fmt(res['alfven_speed'])}.", f"The critical gradient is {_fmt(inp.get('field_t'))} squared over {_fmt(inp.get('density'))}, which is {_fmt(res['critical_gradient'])}."]
def alt_line(inp, res):
    return f"Check the growth rate the other way: the gradient times the square root of the density over the field is {_fmt(_r5(res['gradient'] * math.sqrt(res['density']) / res['field_t']))}, which is the growth rate."
def alt_agrees(inp, res):
    return abs(res['growth_rate'] - (res['gradient'] * math.sqrt(res['density']) / res['field_t'])) <= 0.00001 * max(1, abs(res['growth_rate']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"growth rate {_fmt(res['growth_rate'])}", f"Alfven speed {_fmt(res['alfven_speed'])}", f"critical gradient {_fmt(res['critical_gradient'])}", f"stability margin {_fmt(res['stability_margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"gradient": rng.randrange(10, 1001) / 100, "field_t": rng.randrange(10, 2001) / 100, "density": rng.randrange(10, 10001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['growth_rate'] > 1:
            over += 1
    return f'100 seeded plasma instability calculators: {over} with growth rate over 1 and {100 - over} at or under it.'

inputs = {'gradient': 2, 'field_t': 5, 'density': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

