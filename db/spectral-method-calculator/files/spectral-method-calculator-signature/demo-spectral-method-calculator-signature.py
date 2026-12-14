"""Demo program for the Spectral Method Calculator Database (spectral-method-calculator-signature).
Run: python3 demo-spectral-method-calculator-signature.py
The calculator computes from the numbers given.
"""
# spectral-method-calculator-signature record 1: What A Spectral Method Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    N = inp.get("samples")
    L = inp.get("length")
    k = inp.get("mode")
    if not _is_whole(N) or N < 1 or N > 1024:
        return {"error": "The samples must be a whole number from one to one thousand and twenty-four."}
    if not _is_num(L):
        return {"error": "The length must be a number."}
    if not _is_whole(k) or k < 1 or k > 100:
        return {"error": "The mode must be a whole number from one to one hundred."}
    N = int(N)
    k = int(k)
    if L <= 0 or L > 1000:
        return {"error": "The length must be larger than zero and no larger than one thousand."}
    wl = _r5(L * k / 2)
    freq = _r5(1 / wl) if wl != 0 else 0.0
    return {"samples": N, "length": L, "mode": k,
            "wavelength": wl, "frequency": freq,
            "energy": _r5(k * k / 2), "nyquist": _r5(N / 2), "modes": N}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('samples'))} samples over a length of {_fmt(inp.get('length'))}, "
            f"mode {_fmt(inp.get('mode'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The wavelength is {_fmt(inp.get('length'))} times {_fmt(inp.get('mode'))}, "
            f"over two, which is {_fmt(res['wavelength'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The wavelength is {_fmt(inp.get('length'))} times {_fmt(inp.get('mode'))}, over two, which is {_fmt(res['wavelength'])}.",
            f"The frequency is one over the wavelength, which is {_fmt(res['frequency'])}.",
            f"The energy is the mode squared over two, which is {_fmt(res['energy'])}."]

def alt_line(inp, res):
    return (f"One over the wavelength is the frequency: one over "
            f"{_fmt(res['wavelength'])} is {_fmt(res['frequency'])}.")

def alt_agrees(inp, res):
    if res["wavelength"] == 0:
        return res["frequency"] == 0.0
    return _r5(1.0 / res["wavelength"]) == res["frequency"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"wavelength {_fmt(res['wavelength'])}",
            f"frequency {_fmt(res['frequency'])}",
            f"energy {_fmt(res['energy'])}",
            f"nyquist {_fmt(res['nyquist'])}",
            f"modes {_fmt(res['modes'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(1, 5)
        if k * k / 2 > 4:
            over += 1
    return f"100 seeded spectra: {over} with an energy above four and {100 - over} at or under it."

inputs = {'samples': 8, 'length': 2.0, 'mode': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

