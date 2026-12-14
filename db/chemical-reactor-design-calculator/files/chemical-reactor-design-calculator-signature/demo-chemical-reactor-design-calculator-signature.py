"""Demo program for the Chemical Reactor Design Calculator Database (chemical-reactor-design-calculator-signature).
Run: python3 demo-chemical-reactor-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-reactor-design-calculator-signature record 1: What A Chemical Reactor Design Calculator Is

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
    F = inp.get("feed_rate_mol_per_min")
    X = inp.get("conversion")
    k = inp.get("rate_constant")
    C0 = inp.get("initial_conc_mol_per_l")
    if not _is_num(F) or F < 1 or F > 1000:
        return {"error": "The feed rate must be a number from one to one thousand."}
    if not _is_num(X) or X < 0.01 or X > 0.99:
        return {"error": "The conversion must be a number from one hundredth to ninety-nine hundredths."}
    if not _is_num(k) or k < 0.01 or k > 10:
        return {"error": "The rate constant must be a number from one hundredth to ten."}
    if not _is_num(C0) or C0 < 0.1 or C0 > 10:
        return {"error": "The initial concentration must be a number from one tenth to ten."}
    vc = _r5(F * X / (k * C0 * (1 - X)))
    vp = _r5(-F / (k * C0) * math.log(1 - X))
    ratio = _r5(vp / vc)
    saving = _r5((vc - vp) / vc * 100)
    return {"feed_rate_mol_per_min": F, "conversion": X, "rate_constant": k,
            "initial_conc_mol_per_l": C0, "cstr_volume_l": vc, "pfr_volume_l": vp,
            "volume_ratio": ratio, "volume_saving_pct": saving}
def _inputs_phrase(inp):
    return f"a feed rate of {_fmt(inp.get('feed_rate_mol_per_min'))} moles per minute, a conversion of {_fmt(inp.get('conversion'))}, a rate constant of {_fmt(inp.get('rate_constant'))} per minute, and an initial concentration of {_fmt(inp.get('initial_conc_mol_per_l'))} moles per liter" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stirred tank volume is {_fmt(res['cstr_volume_l'])} liters." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The stirred tank volume is the feed rate times the conversion over the rate constant times the initial concentration times one minus the conversion, which is {_fmt(res['cstr_volume_l'])} liters." , f"The plug flow volume is the feed rate over the rate constant times the initial concentration times the negative natural logarithm of one minus the conversion, which is {_fmt(res['pfr_volume_l'])} liters." , f"The plug flow volume over the stirred tank volume is {_fmt(res['volume_ratio'])}, so the saving is {_fmt(res['volume_saving_pct'])} percent." ]
def alt_line(inp, res):
    return f"Check the saving the other way: the stirred tank volume minus the plug flow volume over the stirred tank volume times one hundred is {_fmt(_r5((res['cstr_volume_l'] - res['pfr_volume_l']) / res['cstr_volume_l'] * 100))}, which is the saving." 
def alt_agrees(inp, res):
    return abs(res["volume_saving_pct"] - (res["cstr_volume_l"] - res["pfr_volume_l"]) / res["cstr_volume_l"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stirred tank volume {_fmt(res['cstr_volume_l'])}", f"plug flow volume {_fmt(res['pfr_volume_l'])}", f"volume ratio {_fmt(res['volume_ratio'])}", f"volume saving {_fmt(res['volume_saving_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        F = rng.randrange(1, 1001)
        X = rng.randrange(1, 100) / 100
        k = rng.randrange(1, 1001) / 100
        C0 = rng.randrange(1, 101) / 10
        vc = F * X / (k * C0 * (1 - X))
        vp = -F / (k * C0) * math.log(1 - X)
        if (vc - vp) / vc * 100 > 20:
            over += 1
    return f'100 seeded reactor designs: {over} save more than twenty percent and {100 - over} save less.'

inputs = {'feed_rate_mol_per_min': 10, 'conversion': 0.4, 'rate_constant': 0.5, 'initial_conc_mol_per_l': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

