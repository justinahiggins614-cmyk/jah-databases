"""Demo program for the Ephemeris Calculator Database (ephemeris-calculator-signature).
Run: python3 demo-ephemeris-calculator-signature.py
The calculator computes from the numbers given.
"""
# ephemeris-calculator-signature record 1: What An Ephemeris Calculator Is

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
    semi_major_axis_au = inp.get("semi_major_axis_au")
    eccentricity = inp.get("eccentricity")
    mean_anomaly_deg = inp.get("mean_anomaly_deg")
    days_since_epoch = inp.get("days_since_epoch")
    if not _is_num(semi_major_axis_au) or semi_major_axis_au < 0.3 or semi_major_axis_au > 50:
        return {"error": "The semi-major axis must be a number from three tenths to fifty."}
    if not _is_num(eccentricity) or eccentricity < 0 or eccentricity > 0.9:
        return {"error": "The eccentricity must be a number from zero to nine tenths."}
    if not _is_num(mean_anomaly_deg) or mean_anomaly_deg < 0 or mean_anomaly_deg > 360:
        return {"error": "The mean anomaly must be a number from zero to three hundred and sixty."}
    if not _is_num(days_since_epoch) or days_since_epoch < 0 or days_since_epoch > 1000:
        return {"error": "The days since epoch must be a number from zero to one thousand."}
    mean_anomaly_now = _r5((mean_anomaly_deg + 0.9856076686 / semi_major_axis_au ** 1.5 * days_since_epoch) % 360)
    eccentric_anomaly = _r5(mean_anomaly_now + eccentricity * math.sin(mean_anomaly_now * math.pi / 180) * 180 / math.pi)
    true_anomaly = _r5(2 * math.atan2(math.sqrt(1 + eccentricity) * math.sin(eccentric_anomaly * math.pi / 360), math.sqrt(1 - eccentricity) * math.cos(eccentric_anomaly * math.pi / 360)) * 180 / math.pi)
    radius_au = _r5(semi_major_axis_au * (1 - eccentricity * math.cos(eccentric_anomaly * math.pi / 180)))
    return {"semi_major_axis_au": semi_major_axis_au, "eccentricity": eccentricity, "mean_anomaly_deg": mean_anomaly_deg, "days_since_epoch": days_since_epoch, "mean_anomaly_now": mean_anomaly_now, "eccentric_anomaly": eccentric_anomaly, "true_anomaly": true_anomaly, "radius_au": radius_au}
def _inputs_phrase(inp):
    return f"a ephemeris calculator with semi-major axis {_fmt(inp.get('semi_major_axis_au'))} astronomical units, eccentricity {_fmt(inp.get('eccentricity'))}, mean anomaly {_fmt(inp.get('mean_anomaly_deg'))} degrees and days since epoch {_fmt(inp.get('days_since_epoch'))} days" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From semi-major axis {_fmt(inp.get('semi_major_axis_au'))} astronomical units, eccentricity {_fmt(inp.get('eccentricity'))}, mean anomaly {_fmt(inp.get('mean_anomaly_deg'))} degrees and days since epoch {_fmt(inp.get('days_since_epoch'))} days, the radius is {_fmt(res['radius_au'])} astronomical units." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Mean anomaly now is the mean anomaly plus the daily motion times the days since epoch, wrapped to a full circle, which is {_fmt(res['mean_anomaly_now'])} degrees." , f"Eccentric anomaly is the mean anomaly plus the eccentricity times the sine of the mean anomaly, in degrees, which is {_fmt(res['eccentric_anomaly'])} degrees." , f"True anomaly is twice the angle whose sine and cosine come from the eccentric anomaly and the eccentricity, which is {_fmt(res['true_anomaly'])} degrees." ]
def alt_line(inp, res):
    return f"Check the radius the other way: the semi-major axis times one minus the eccentricity times the cosine of the eccentric anomaly, which is {_fmt(res['semi_major_axis_au'] * (1 - res['eccentricity'] * math.cos(res['eccentric_anomaly'] * math.pi / 180)))}." 
def alt_agrees(inp, res):
    return abs(res["radius_au"] - (res['semi_major_axis_au'] * (1 - res['eccentricity'] * math.cos(res['eccentric_anomaly'] * math.pi / 180)))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean anomaly now {_fmt(res['mean_anomaly_now'])}", f"eccentric anomaly {_fmt(res['eccentric_anomaly'])}", f"true anomaly {_fmt(res['true_anomaly'])}", f"radius {_fmt(res['radius_au'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(3, 501) / 10
        if s > 1:
            over += 1
    return f'100 seeded ephemeris calculators: {over} above 1 and {100 - over} at or under it.'

inputs = {'semi_major_axis_au': 1, 'eccentricity': 0.0167, 'mean_anomaly_deg': 100, 'days_since_epoch': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

