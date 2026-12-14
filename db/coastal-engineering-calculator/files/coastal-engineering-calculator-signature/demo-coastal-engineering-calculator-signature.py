"""Demo program for the Coastal Engineering Calculator Database (coastal-engineering-calculator-signature).
Run: python3 demo-coastal-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# coastal-engineering-calculator-signature record 1: What A Coastal Engineering Calculator Is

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
    hei = inp.get("height")
    per = inp.get("period")
    dep = inp.get("depth")
    if not _is_num(hei) or hei < 0.1 or hei > 15:
        return {"error": "The wave height must be a number from one tenth to fifteen."}
    if not _is_num(per) or per < 2 or per > 20:
        return {"error": "The wave period must be a number from two to twenty."}
    if not _is_num(dep) or dep < 1 or dep > 100:
        return {"error": "The water depth must be a number from one to one hundred."}
    wave_len = _r5(1.56 * per * per)
    cel = _r5(wave_len / per)
    power = _r5(0.5 * hei * hei * per)
    runup = _r5(1.5 * hei)
    return {"height": hei, "period": per, "depth": dep,
            "wavelength": wave_len, "celerity": cel,
            "wave_power": power, "runup": runup}
def _inputs_phrase(inp):
    return f"a wave {_fmt(inp.get('height'))} metres high with a period of {_fmt(inp.get('period'))} seconds in {_fmt(inp.get('depth'))} metres of water" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is one point five six times {_fmt(inp.get('period'))} squared, which is {_fmt(res['wavelength'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is one point five six times {_fmt(inp.get('period'))} squared, which is {_fmt(res['wavelength'])}." , f"The celerity is {_fmt(res['wavelength'])} over {_fmt(inp.get('period'))}, which is {_fmt(res['celerity'])}." , f"The wave power is one half times {_fmt(inp.get('height'))} squared times {_fmt(inp.get('period'))}, which is {_fmt(res['wave_power'])}." ]
def alt_line(inp, res):
    return f"Check the wavelength the other way: the celerity times the period is {_fmt(_r5(res['celerity'] * res['period']))}, which is close to the wavelength." 
def alt_agrees(inp, res):
    return abs(res["wavelength"] - res["celerity"] * res["period"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength'])}", f"celerity {_fmt(res['celerity'])}", f"wave power {_fmt(res['wave_power'])}", f"runup {_fmt(res['runup'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"height": rng.randrange(10, 1501) / 100, "period": rng.randrange(200, 2001) / 100, "depth": rng.randrange(100, 10001) / 100}
        res = calc_compute(inp)
        if res["wave_power"] > 100:
            over += 1
    return f'100 seeded coastal engineering calculators: {over} over one hundred kilowatts per metre of wave power and {100 - over} at or under one hundred kilowatts per metre of wave power.'

inputs = {'height': 2, 'period': 8, 'depth': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

