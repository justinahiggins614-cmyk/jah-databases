"""Demo program for the Photonic Integrated Circuit Calculator Database (photonic-integrated-circuit-calculator-signature).
Run: python3 demo-photonic-integrated-circuit-calculator-signature.py
The calculator computes from the numbers given.
"""
# photonic-integrated-circuit-calculator-signature record 1: What A Photonic Integrated Circuit Calculator Is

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
    wg = inp.get("waveguides")
    length = inp.get("length_mm")
    loss = inp.get("loss_per_cm_db")
    P = inp.get("power_mw")
    if not _is_whole(wg) or wg < 1 or wg > 10000:
        return {"error": "The waveguides must be a whole number from one to ten thousand."}
    if not _is_num(length) or length < 0 or length > 100:
        return {"error": "The length must be a number from zero to one hundred."}
    if not _is_num(loss) or loss < 0 or loss > 10:
        return {"error": "The loss must be a number from zero to ten."}
    if not _is_num(P) or P < 0 or P > 10000:
        return {"error": "The power must be a number from zero to ten thousand."}
    total = _r5(wg * length / 10)
    loss_db = _r5(loss * total)
    out = _r5(P * (10 ** (-loss_db / 10)))
    yld = _r5(100 * (0.999 ** wg))
    return {"waveguides": int(wg), "length_mm": length, "loss_per_cm_db": loss, "power_mw": P,
            "total_length_cm": total, "loss_db": loss_db, "output_mw": out,
            "yield_pct": yld}
def _inputs_phrase(inp):
    return f"a chip with {_fmt(inp.get('waveguides'))} waveguides of {_fmt(inp.get('length_mm'))} millimetres at {_fmt(inp.get('loss_per_cm_db'))} loss, carrying {_fmt(inp.get('power_mw'))} milliwatts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total length is the waveguides times the length over ten, which is {_fmt(res['total_length_cm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total length is {_fmt(inp.get('waveguides'))} times {_fmt(inp.get('length_mm'))} over ten, which is {_fmt(res['total_length_cm'])}." , f"The loss is {_fmt(inp.get('loss_per_cm_db'))} times {_fmt(res['total_length_cm'])}, which is {_fmt(res['loss_db'])}." , f"The output is {_fmt(inp.get('power_mw'))} times ten to the power of minus {_fmt(res['loss_db'])} over ten, which is {_fmt(res['output_mw'])}." ]
def alt_line(inp, res):
    return f"Check the yield the other way: one hundred times ninety-nine thousand nine hundred ninety-nine hundred thousandths to the power of {_fmt(inp.get('waveguides'))} is {_fmt(_r5(100 * (0.999 ** inp.get('waveguides'))))}, which is the yield." 
def alt_agrees(inp, res):
    return abs(res["yield_pct"] - 100 * (0.999 ** inp["waveguides"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total length {_fmt(res['total_length_cm'])}", f"loss {_fmt(res['loss_db'])}", f"output {_fmt(res['output_mw'])}", f"yield {_fmt(res['yield_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        wg = rng.randrange(1, 10001)
        if 100 * (0.999 ** wg) < 50:
            over += 1
    return f'100 seeded chips: {over} with a yield under fifty and {100 - over} at or over it.'

inputs = {'waveguides': 100, 'length_mm': 5, 'loss_per_cm_db': 0.5, 'power_mw': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

