"""Demo program for the Animal Population Genetics Calculator Database (animal-population-genetics-calculator-signature).
Run: python3 demo-animal-population-genetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# animal-population-genetics-calculator-signature record 1: What An Animal Population Genetics Calculator Is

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
    p = inp.get("allele_p")
    n = inp.get("population")
    if not _is_num(p) or p <= 0 or p >= 1:
        return {"error": "The allele share must be a number greater than zero and less than one."}
    if not _is_whole(n) or n < 10 or n > 100000:
        return {"error": "The population must be a whole number from ten to one hundred thousand."}
    q = _r5(1 - p)
    hom_dom = _r5(p * p * n)
    het = _r5(2 * p * q * n)
    hom_rec = _r5(q * q * n)
    rate = _r5(2 * p * q)
    return {"allele_p": p, "population": int(n), "allele_q": q,
            "hom_dom": hom_dom, "het": het, "hom_rec": hom_rec,
            "heterozygosity": rate}
def _inputs_phrase(inp):
    return f"a population of {_fmt(inp.get('population'))} with allele share {_fmt(inp.get('allele_p'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heterozygotes are twice {_fmt(inp.get('allele_p'))} times {_fmt(res['allele_q'])} times {_fmt(inp.get('population'))}, which is {_fmt(res['het'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The other allele share is one minus {_fmt(inp.get('allele_p'))}, which is {_fmt(res['allele_q'])}." , f"The heterozygotes are twice {_fmt(inp.get('allele_p'))} times {_fmt(res['allele_q'])} times {_fmt(inp.get('population'))}, which is {_fmt(res['het'])}." , f"The dominant homozygotes are {_fmt(inp.get('allele_p'))} squared times {_fmt(inp.get('population'))}, which is {_fmt(res['hom_dom'])}." ]
def alt_line(inp, res):
    return f"Check the counts the other way: the three genotype counts add to {_fmt(_r5(res['hom_dom'] + res['het'] + res['hom_rec']))}, against a population of {_fmt(res['population'])}." 
def alt_agrees(inp, res):
    return abs((res["hom_dom"] + res["het"] + res["hom_rec"]) - res["population"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"other allele share {_fmt(res['allele_q'])}", f"dominant homozygotes {_fmt(res['hom_dom'])}", f"heterozygotes {_fmt(res['het'])}", f"recessive homozygotes {_fmt(res['hom_rec'])}", f"heterozygosity {_fmt(res['heterozygosity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 100) / 100
        if 2 * p * (1 - p) > 0.4:
            over += 1
    return f'100 seeded populations: {over} with heterozygosity over four tenths and {100 - over} at or under it.'

inputs = {'allele_p': 0.4, 'population': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

