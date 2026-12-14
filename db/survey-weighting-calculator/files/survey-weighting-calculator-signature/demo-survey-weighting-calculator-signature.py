"""Demo program for the Survey Weighting Calculator Database (survey-weighting-calculator-signature).
Run: python3 demo-survey-weighting-calculator-signature.py
The calculator computes from the numbers given.
"""
# survey-weighting-calculator-signature record 1: What A Survey Weighting Calculator Is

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
    sample_size = inp.get("sample_size")
    population = inp.get("population")
    response_rate_pct = inp.get("response_rate_pct")
    if not _is_whole(sample_size) or sample_size < 1 or sample_size > 10000000:
        return {"error": "The sample size must be a whole number from one to ten million."}
    if not _is_whole(population) or population < 1 or population > 10000000000:
        return {"error": "The population must be a whole number from one to ten billion."}
    if not _is_num(response_rate_pct) or response_rate_pct < 0.01 or response_rate_pct > 100:
        return {"error": "The response rate must be a number greater than zero and no more than one hundred."}
    respondents = _r5(sample_size * response_rate_pct / 100)
    weight = _r5(population / respondents)
    weighted_total = _r5(respondents * weight)
    sampling_fraction_pct = _r5(sample_size / population * 100)
    return {"sample_size": int(sample_size), "population": int(population), "response_rate_pct": response_rate_pct, "respondents": respondents, "weight": weight, "weighted_total": weighted_total, "sampling_fraction_pct": sampling_fraction_pct}
def _inputs_phrase(inp):
    return f"a survey of {_fmt(inp.get('sample_size'))} people from a population of {_fmt(inp.get('population'))} with a response rate of {_fmt(inp.get('response_rate_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The respondents are {_fmt(inp.get('sample_size'))} times {_fmt(inp.get('response_rate_pct'))} over one hundred, which is {_fmt(res['respondents'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The respondents is the sample times the response rate over one hundred, which is {_fmt(res['respondents'])}." , f"The weight is the population over the respondents, which is {_fmt(res['weight'])}." , f"The weighted total is the respondents times the weight, which is {_fmt(res['weighted_total'])}." ]
def alt_line(inp, res):
    return f"Check the weight the other way: the population over the respondents is {_fmt(_r5(res['population'] / res['respondents']))}, which is the weight." 
def alt_agrees(inp, res):
    return abs(_r5(res["population"] / res["respondents"]) - res["weight"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"respondents {_fmt(res['respondents'])}", f"weight {_fmt(res['weight'])}", f"weighted total {_fmt(res['weighted_total'])}", f"sampling share {_fmt(res['sampling_fraction_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "sample_size": rng.randrange(1, 10000001),
        "population": rng.randrange(1, 10000000001),
        "response_rate_pct": rng.randrange(1, 10001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["respondents"] > 1000:
            over += 1
    return f'100 seeded survey weighting calculators: {over} with respondents over one thousand and {100 - over} at or under it.'

inputs = {'sample_size': 10000, 'population': 1000000, 'response_rate_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

