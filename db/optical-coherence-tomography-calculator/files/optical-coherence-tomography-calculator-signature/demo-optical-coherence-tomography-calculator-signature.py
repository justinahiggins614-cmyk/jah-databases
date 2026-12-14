"""Demo program for the Optical Coherence Tomography Calculator Database (optical-coherence-tomography-calculator-signature).
Run: python3 demo-optical-coherence-tomography-calculator-signature.py
The calculator computes from the numbers given.
"""
# optical-coherence-tomography-calculator-signature record 1: What An Optical Coherence Tomography Calculator Is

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
    lam = inp.get("wavelength")
    bw = inp.get("bandwidth")
    n = inp.get("index")
    if not _is_num(lam) or lam < 0 or lam > 2000:
        return {"error": "The wavelength must be a number from zero to two thousand."}
    if not _is_num(bw) or bw < 0 or bw > 200:
        return {"error": "The bandwidth must be a number from zero to two hundred."}
    if not _is_num(n) or n < 0 or n > 4:
        return {"error": "The index must be a number from zero to four."}
    if lam == 0 or bw == 0 or n == 0:
        return {"wavelength": lam, "bandwidth": bw, "index": n,
                "axial": 0, "tissue": 0, "depth": 0}
    axial = _r5(0.44 * lam * lam / bw)
    tissue = _r5(0.44 * lam * lam / bw / n)
    depth = _r5(lam * lam / (4 * bw))
    return {"wavelength": lam, "bandwidth": bw, "index": n,
            "axial": axial, "tissue": tissue, "depth": depth}
def _inputs_phrase(inp):
    return f"a wavelength of {_fmt(inp.get('wavelength'))}, a bandwidth of {_fmt(inp.get('bandwidth'))}, and an index of {_fmt(inp.get('index'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The axial resolution is nought point four four times the wavelength squared over the bandwidth, which is {_fmt(res['axial'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The axial resolution is nought point four four times the wavelength squared over the bandwidth, which is {_fmt(res['axial'])}." , f"The tissue resolution is the axial resolution over the index, which is {_fmt(res['tissue'])}." , f"The imaging depth is the wavelength squared over four times the bandwidth, which is {_fmt(res['depth'])}." ]
def alt_line(inp, res):
    return f"Check the imaging depth the other way: the wavelength squared over four times the bandwidth is {_fmt(_r5(inp.get('wavelength') * inp.get('wavelength') / (4 * inp.get('bandwidth'))))}, which is the imaging depth." 
def alt_agrees(inp, res):
    return abs(res["depth"] - _r5(inp["wavelength"] * inp["wavelength"] / (4 * inp["bandwidth"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"axial resolution {_fmt(res['axial'])}", f"tissue resolution {_fmt(res['tissue'])}", f"imaging depth {_fmt(res['depth'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'wavelength': 850, 'bandwidth': 50, 'index': 1.5}
    ref = calc_compute(tb)['axial']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'wavelength': round(rng.uniform(0, 2000), 2), 'bandwidth': round(rng.uniform(0, 200), 2), 'index': round(rng.uniform(0, 4), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['axial'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a axial resolution above the textbook set and {100 - over} give one at or below it.'

inputs = {'wavelength': 850, 'bandwidth': 50, 'index': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

