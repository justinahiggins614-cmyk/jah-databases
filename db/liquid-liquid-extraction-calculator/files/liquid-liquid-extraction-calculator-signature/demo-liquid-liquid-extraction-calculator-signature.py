"""Demo program for the Liquid Liquid Extraction Calculator Database (liquid-liquid-extraction-calculator-signature).
Run: python3 demo-liquid-liquid-extraction-calculator-signature.py
The calculator computes from the numbers given.
"""
# liquid-liquid-extraction-calculator-signature record 1: What A Liquid Liquid Extraction Calculator Is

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
    K = inp.get("distribution_coefficient")
    S = inp.get("solvent_flow")
    F = inp.get("feed_flow")
    xf = inp.get("feed_conc")
    if not _is_num(K) or K < 0.1 or K > 10:
        return {"error": "The distribution coefficient must be a number from one tenth to ten."}
    if not _is_num(S) or S < 1 or S > 1000:
        return {"error": "The solvent flow must be a number from one to one thousand."}
    if not _is_num(F) or F < 1 or F > 1000:
        return {"error": "The feed flow must be a number from one to one thousand."}
    if not _is_num(xf) or xf < 0.01 or xf > 1:
        return {"error": "The feed concentration must be a number from one hundredth to one."}
    E = _r5(K * S / F)
    xr = _r5(xf / (1 + E))
    y = _r5(K * xr)
    rec = _r5(E / (1 + E) * 100)
    stages = _r5(math.log(100) / math.log(E)) if E > 1 else 0
    return {"distribution_coefficient": K, "solvent_flow": S, "feed_flow": F,
            "feed_conc": xf, "extraction_factor": E, "raffinate_conc": xr,
            "extract_conc": y, "recovery_pct": rec, "stages_required": stages}
def _inputs_phrase(inp):
    return f"a distribution coefficient of {_fmt(inp.get('distribution_coefficient'))}, a solvent flow of {_fmt(inp.get('solvent_flow'))}, a feed flow of {_fmt(inp.get('feed_flow'))}, and a feed concentration of {_fmt(inp.get('feed_conc'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The extraction factor is {_fmt(res['extraction_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The extraction factor is the distribution coefficient times the solvent flow over the feed flow, which is {_fmt(res['extraction_factor'])}." , f"The raffinate concentration is the feed concentration over one plus the extraction factor, which is {_fmt(res['raffinate_conc'])}, and the extract concentration is {_fmt(res['extract_conc'])}." , f"The recovery is {_fmt(res['recovery_pct'])} percent, and the stages required are {_fmt(res['stages_required'])}." ]
def alt_line(inp, res):
    return f"Check the recovery the other way: the extraction factor over one plus the extraction factor times one hundred is {_fmt(_r5(res['extraction_factor'] / (1 + res['extraction_factor']) * 100))}, which is the recovery." 
def alt_agrees(inp, res):
    return abs(res["recovery_pct"] - res["extraction_factor"] / (1 + res["extraction_factor"]) * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"extraction factor {_fmt(res['extraction_factor'])}", f"raffinate concentration {_fmt(res['raffinate_conc'])}", f"extract concentration {_fmt(res['extract_conc'])}", f"recovery {_fmt(res['recovery_pct'])}", f"stages required {_fmt(res['stages_required'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        K = rng.randrange(1, 101) / 10
        S = rng.randrange(1, 1001)
        F = rng.randrange(1, 1001)
        E = K * S / F
        if E / (1 + E) * 100 > 80:
            over += 1
    return f'100 seeded extractions: {over} recover more than eighty percent and {100 - over} recover less.'

inputs = {'distribution_coefficient': 2, 'solvent_flow': 100, 'feed_flow': 50, 'feed_conc': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

