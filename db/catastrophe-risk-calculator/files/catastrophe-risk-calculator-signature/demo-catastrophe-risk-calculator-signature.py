"""Demo program for the Catastrophe Risk Calculator Database (catastrophe-risk-calculator-signature).
Run: python3 demo-catastrophe-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# catastrophe-risk-calculator-signature record 1: What A Catastrophe Risk Calculator Is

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
    total_exposure = inp.get("total_exposure")
    if not _is_num(total_exposure) or total_exposure < 1 or total_exposure > 1000000000:
        return {"error": "The total exposure must be a number from one to one billion."}
    annual_probability_pct = inp.get("annual_probability_pct")
    if not _is_num(annual_probability_pct) or annual_probability_pct < 0.01 or annual_probability_pct > 100:
        return {"error": "The annual probability in percent must be a number from one hundredth to one hundred."}
    loss_given_event_pct = inp.get("loss_given_event_pct")
    if not _is_num(loss_given_event_pct) or loss_given_event_pct < 0 or loss_given_event_pct > 100:
        return {"error": "The loss given event in percent must be a number from zero to one hundred."}
    expected_annual_loss = _r5(total_exposure * annual_probability_pct / 100 * loss_given_event_pct / 100)
    probable_max_loss = _r5(total_exposure * loss_given_event_pct / 100)
    loss_ratio = _r5(expected_annual_loss / total_exposure * 100)
    return_period_years = _r5(100 / annual_probability_pct)
    return {"total_exposure": total_exposure, "annual_probability_pct": annual_probability_pct, "loss_given_event_pct": loss_given_event_pct, "expected_annual_loss": expected_annual_loss, "probable_max_loss": probable_max_loss, "loss_ratio": loss_ratio, "return_period_years": return_period_years}
def _inputs_phrase(inp):
    return f"a catastrophe risk with a total exposure of {_fmt(inp.get('total_exposure'))}, an annual probability of {_fmt(inp.get('annual_probability_pct'))} percent and a loss given event of {_fmt(inp.get('loss_given_event_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected annual loss is the exposure times the annual probability over one hundred times the loss given event over one hundred, which is {_fmt(res['expected_annual_loss'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected annual loss is {_fmt(inp.get('total_exposure'))} times {_fmt(inp.get('annual_probability_pct'))} over one hundred times {_fmt(inp.get('loss_given_event_pct'))} over one hundred, which is {_fmt(res['expected_annual_loss'])}." , f"The probable maximum loss is {_fmt(inp.get('total_exposure'))} times {_fmt(inp.get('loss_given_event_pct'))} over one hundred, which is {_fmt(res['probable_max_loss'])}." , f"The return period is one hundred over {_fmt(inp.get('annual_probability_pct'))}, which is {_fmt(res['return_period_years'])} years." ]
def alt_line(inp, res):
    return f"Check the expected annual loss the other way: the probable maximum loss over the return period is {_fmt(_r5(res['probable_max_loss'] / res['return_period_years']))}, which is the expected annual loss." 
def alt_agrees(inp, res):
    return abs(res["expected_annual_loss"] - _r5(res["probable_max_loss"] / res["return_period_years"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected annual loss {_fmt(res['expected_annual_loss'])}", f"probable maximum loss {_fmt(res['probable_max_loss'])}", f"loss ratio {_fmt(res['loss_ratio'])}", f"return period in years {_fmt(res['return_period_years'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'total_exposure': 100000000, 'annual_probability_pct': 1, 'loss_given_event_pct': 40}
        inp2['total_exposure'] = rng.randrange(100, 100000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['expected_annual_loss'] > 400000.0:
            over += 1
    return f'100 seeded catastrophe risk calculators: {over} above the textbook expected annual loss and {100 - over} at or under it.'

inputs = {'total_exposure': 100000000, 'annual_probability_pct': 1, 'loss_given_event_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

