"""Demo program for the Frequency Standard Calculator Database (frequency-standard-calculator-signature).
Run: python3 demo-frequency-standard-calculator-signature.py
The calculator computes from the numbers given.
"""
# frequency-standard-calculator-signature record 1: What A Frequency Standard Calculator Is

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
    nom = inp.get("nominal")
    mea = inp.get("measured")
    tmp = inp.get("temp")
    if not _is_num(nom) or nom < 0 or nom > 30000000:
        return {"error": "The nominal frequency must be a number from zero to thirty million."}
    if not _is_num(mea) or mea < 0 or mea > 30000000:
        return {"error": "The measured frequency must be a number from zero to thirty million."}
    if not _is_num(tmp) or tmp < 100 or tmp > 600:
        return {"error": "The temperature must be a number from one hundred to six hundred."}
    if nom == 0:
        return {"nominal": nom, "measured": mea, "temp": tmp,
                "offset": 0, "ppm": 0, "ppb": 0}
    offset = _r5(mea - nom)
    ppm = _r5((mea - nom) / nom * 1000000)
    ppb = _r5(abs(mea - nom) / nom * 1000000000)
    return {"nominal": nom, "measured": mea, "temp": tmp,
            "offset": offset, "ppm": ppm, "ppb": ppb}
def _inputs_phrase(inp):
    return f"a nominal frequency of {_fmt(inp.get('nominal'))}, a measured frequency of {_fmt(inp.get('measured'))}, and a temperature of {_fmt(inp.get('temp'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The offset is the measured frequency less the nominal frequency, which is {_fmt(res['offset'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The offset is the measured frequency less the nominal frequency, which is {_fmt(res['offset'])}." , f"The offset in parts per million is the offset over the nominal frequency times one million, which is {_fmt(res['ppm'])}." , f"The offset in parts per billion is the size of the offset over the nominal frequency times one billion, which is {_fmt(res['ppb'])}." ]
def alt_line(inp, res):
    return f"Check the offset in parts per million the other way: the offset over the nominal frequency times one million is {_fmt(_r5(res['offset'] / inp.get('nominal') * 1000000))}, which is the offset in parts per million." 
def alt_agrees(inp, res):
    return abs(res["ppm"] - _r5(res["offset"] / inp["nominal"] * 1000000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"offset {_fmt(res['offset'])}", f"offset in parts per million {_fmt(res['ppm'])}", f"offset in parts per billion {_fmt(res['ppb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'nominal': 10000000, 'measured': 10000001, 'temp': 293}
    ref = calc_compute(tb)['offset']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'nominal': round(rng.uniform(0, 30000000), 2), 'measured': round(rng.uniform(0, 30000000), 2), 'temp': round(rng.uniform(100, 600), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['offset'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a offset above the textbook set and {100 - over} give one at or below it.'

inputs = {'nominal': 10000000, 'measured': 10000001, 'temp': 293}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

