"""Demo program for the Process Safety Engineering Calculator Database (process-safety-engineering-calculator-signature).
Run: python3 demo-process-safety-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# process-safety-engineering-calculator-signature record 1: What A Process Safety Engineering Calculator Is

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
    pres = inp.get("pressure")
    vol = inp.get("volume")
    temp = inp.get("temperature")
    if not _is_num(pres) or pres < 1 or pres > 200:
        return {"error": "The pressure must be a number from one to two hundred."}
    if not _is_num(vol) or vol < 0.1 or vol > 1000:
        return {"error": "The volume must be a number from one tenth to one thousand."}
    if not _is_num(temp) or temp < 200 or temp > 1000:
        return {"error": "The temperature must be a number from two hundred to one thousand."}
    moles = _r5(pres * vol / (0.08314 * temp))
    energy = _r5(pres * vol * 100)
    relief = _r5(moles * 10)
    hazard = _r5(pres * temp / 1000)
    return {"pressure": pres, "volume": vol, "temperature": temp,
            "moles": moles, "stored_energy": energy,
            "relief_flow": relief, "hazard_index": hazard}
def _inputs_phrase(inp):
    return f"a vessel at {_fmt(inp.get('pressure'))} bar with {_fmt(inp.get('volume'))} cubic metres at {_fmt(inp.get('temperature'))} kelvin" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The moles are {_fmt(inp.get('pressure'))} times {_fmt(inp.get('volume'))} over eighty-three thousandths times {_fmt(inp.get('temperature'))}, which is {_fmt(res['moles'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The moles are {_fmt(inp.get('pressure'))} times {_fmt(inp.get('volume'))} over eighty-three thousandths times {_fmt(inp.get('temperature'))}, which is {_fmt(res['moles'])}." , f"The stored energy is {_fmt(inp.get('pressure'))} times {_fmt(inp.get('volume'))} times one hundred, which is {_fmt(res['stored_energy'])}." , f"The relief flow is {_fmt(res['moles'])} times ten, which is {_fmt(res['relief_flow'])}." ]
def alt_line(inp, res):
    return f"Check the moles the other way: the relief flow over ten is {_fmt(_r5(res['relief_flow'] / 10))}, which is the moles." 
def alt_agrees(inp, res):
    return abs(res["moles"] - res["relief_flow"] / 10) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"moles {_fmt(res['moles'])}", f"stored energy {_fmt(res['stored_energy'])}", f"relief flow {_fmt(res['relief_flow'])}", f"hazard index {_fmt(res['hazard_index'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"pressure": rng.randrange(100, 20001) / 100, "volume": rng.randrange(10, 100001) / 100, "temperature": rng.randrange(20000, 100001) / 100}
        res = calc_compute(inp)
        if res["hazard_index"] > 50:
            over += 1
    return f'100 seeded process safety engineering calculators: {over} over fifty in hazard index and {100 - over} at or under fifty in hazard index.'

inputs = {'pressure': 10, 'volume': 5, 'temperature': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

