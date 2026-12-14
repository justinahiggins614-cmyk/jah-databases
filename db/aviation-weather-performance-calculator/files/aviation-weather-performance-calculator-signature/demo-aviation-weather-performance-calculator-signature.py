"""Demo program for the Aviation Weather Performance Calculator Database (aviation-weather-performance-calculator-signature).
Run: python3 demo-aviation-weather-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# aviation-weather-performance-calculator-signature record 1: What An Aviation Weather Performance Calculator Is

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
    tp = inp.get("temp")
    pr = inp.get("pressure")
    hu = inp.get("humidity")
    wn = inp.get("wind")
    if not _is_num(tp) or tp < 100 or tp > 600:
        return {"error": "The temperature must be a number from one hundred to six hundred."}
    if not _is_num(pr) or pr < 50 or pr > 300:
        return {"error": "The pressure must be a number from fifty to three hundred."}
    if not _is_num(hu) or hu < 0 or hu > 100:
        return {"error": "The humidity must be a number from zero to one hundred."}
    if not _is_num(wn) or wn < 0 or wn > 100:
        return {"error": "The wind speed must be a number from zero to one hundred."}
    density = _r5(pr * 1000 / (287 * tp))
    density_alt = _r5((1.225 - density) / 1.225 * 10000)
    pressure_alt = _r5((1 - (pr / 101.325) ** 0.190284) * 145366.45)
    return {"temp": tp, "pressure": pr, "humidity": hu, "wind": wn,
            "density": density, "density_alt": density_alt, "pressure_alt": pressure_alt}
def _inputs_phrase(inp):
    return f"a temperature of {_fmt(inp.get('temp'))}, a pressure of {_fmt(inp.get('pressure'))}, a humidity of {_fmt(inp.get('humidity'))}, and a wind speed of {_fmt(inp.get('wind'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The air density is the pressure times one thousand over two hundred and eighty-seven times the temperature, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The air density is the pressure times one thousand over two hundred and eighty-seven times the temperature, which is {_fmt(res['density'])}." , f"The density altitude is one point two two five less the air density over one point two two five times ten thousand, which is {_fmt(res['density_alt'])}." , f"The pressure altitude is one less the pressure over one hundred and one point three two five to the power nought point one nine nought two eight four, times one hundred and forty-five thousand three hundred and sixty-six point four five, which is {_fmt(res['pressure_alt'])}." ]
def alt_line(inp, res):
    return f"Check the air density the other way: the pressure times one thousand over two hundred and eighty-seven times the temperature is {_fmt(_r5(inp.get('pressure') * 1000 / (287 * inp.get('temp'))))}, which is the air density." 
def alt_agrees(inp, res):
    return abs(res["density"] - _r5(inp["pressure"] * 1000 / (287 * inp["temp"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"air density {_fmt(res['density'])}", f"density altitude {_fmt(res['density_alt'])}", f"pressure altitude {_fmt(res['pressure_alt'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'temp': 293, 'pressure': 101.325, 'humidity': 50, 'wind': 15}
    ref = calc_compute(tb)['density']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'temp': round(rng.uniform(100, 600), 2), 'pressure': round(rng.uniform(50, 300), 2), 'humidity': round(rng.uniform(0, 100), 2), 'wind': round(rng.uniform(0, 100), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['density'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a air density above the textbook set and {100 - over} give one at or below it.'

inputs = {'temp': 293, 'pressure': 101.325, 'humidity': 50, 'wind': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

