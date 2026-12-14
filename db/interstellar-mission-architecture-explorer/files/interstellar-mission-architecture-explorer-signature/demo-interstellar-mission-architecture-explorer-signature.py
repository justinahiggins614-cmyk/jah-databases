"""Demo program for the Interstellar Mission Architecture Explorer Database (interstellar-mission-architecture-explorer-signature).
Run: python3 demo-interstellar-mission-architecture-explorer-signature.py
The calculator computes from the numbers given.
"""
# interstellar-mission-architecture-explorer-signature record 1: What An Interstellar Mission Architecture Explorer Is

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
    probes = inp.get("probes")
    stars = inp.get("stars")
    years = inp.get("years")
    signals = inp.get("signals")
    if not _is_whole(probes) or probes < 2 or probes > 10000:
        return {"error": "The probe count must be a whole number from two to ten thousand."}
    if not _is_whole(stars) or stars < 2 or stars > 1000:
        return {"error": "The star count must be a whole number from two to one thousand."}
    if not _is_whole(years) or years < 2 or years > 10000:
        return {"error": "The year count must be a whole number from two to ten thousand."}
    if not _is_whole(signals) or signals < 2 or signals > 100000:
        return {"error": "The signal count must be a whole number from two to one hundred thousand."}
    probes_per_star = _r5(inp.get("probes") / inp.get("stars") if inp.get("stars") > 0 else 0)
    signals_per_probe = _r5(inp.get("signals") / inp.get("probes") if inp.get("probes") > 0 else 0)
    years_per_probe = _r5(inp.get("years") / inp.get("probes") if inp.get("probes") > 0 else 0)
    total_mission = _r5(inp.get("signals") + inp.get("probes"))
    return {"probes": probes, "stars": stars, "years": years, "signals": signals, "probes_per_star": probes_per_star, "signals_per_probe": signals_per_probe, "years_per_probe": years_per_probe, "total_mission": total_mission}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('probes'))}, {_fmt(inp.get('stars'))}, {_fmt(inp.get('years'))}, and {_fmt(inp.get('signals'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The probes per star is {_fmt(res['probes_per_star'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The probes per star are the probes over the stars, which is {_fmt(res['probes_per_star'])}." , f"The signals per probe are the signals over the probes, which is {_fmt(res['signals_per_probe'])}." , f"The years per probe are the years over the probes, which is {_fmt(res['years_per_probe'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the probes per star times the stars gives {_fmt(_r5(res['probes_per_star'] * (inp.get('stars'))))} which is the probe count." 
def alt_agrees(inp, res):
    return abs(_r5(res['probes_per_star'] * (inp.get('stars'))) - (inp.get('probes'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"probes per star {_fmt(res['probes_per_star'])}", f"signals per probe {_fmt(res['signals_per_probe'])}", f"years per probe {_fmt(res['years_per_probe'])}", f"total mission {_fmt(res['total_mission'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'probes': rng.randrange(2, 10001), 'stars': rng.randrange(2, 1001), 'years': rng.randrange(2, 10001), 'signals': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["probes_per_star"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a probes per star above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'probes': 20, 'stars': 10, 'years': 100, 'signals': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

