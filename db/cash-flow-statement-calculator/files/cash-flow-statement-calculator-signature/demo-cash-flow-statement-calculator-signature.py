"""Demo program for the Cash Flow Statement Calculator Database (cash-flow-statement-calculator-signature).
Run: python3 demo-cash-flow-statement-calculator-signature.py
The calculator computes from the numbers given.
"""
# cash-flow-statement-calculator-signature record 1: What A Cash Flow Statement Calculator Is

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
    operating_inflow = inp.get("operating_inflow")
    if not _is_num(operating_inflow) or operating_inflow < 0 or operating_inflow > 100000000:
        return {"error": "The operating inflow must be a number from zero to one hundred million."}
    investing_outflow = inp.get("investing_outflow")
    if not _is_num(investing_outflow) or investing_outflow < 0 or investing_outflow > 100000000:
        return {"error": "The investing outflow must be a number from zero to one hundred million."}
    financing_inflow = inp.get("financing_inflow")
    if not _is_num(financing_inflow) or financing_inflow < 0 or financing_inflow > 100000000:
        return {"error": "The financing inflow must be a number from zero to one hundred million."}
    beginning_cash = inp.get("beginning_cash")
    if not _is_num(beginning_cash) or beginning_cash < 0 or beginning_cash > 100000000:
        return {"error": "The beginning cash must be a number from zero to one hundred million."}
    net_cash_flow = _r5(operating_inflow - investing_outflow + financing_inflow)
    ending_cash = _r5(beginning_cash + net_cash_flow)
    total_inflows = _r5(operating_inflow + financing_inflow)
    total_outflows = _r5(investing_outflow)
    return {"operating_inflow": operating_inflow, "investing_outflow": investing_outflow, "financing_inflow": financing_inflow, "beginning_cash": beginning_cash, "net_cash_flow": net_cash_flow, "ending_cash": ending_cash, "total_inflows": total_inflows, "total_outflows": total_outflows}
def _inputs_phrase(inp):
    return f"a cash flow statement with an operating inflow of {_fmt(inp.get('operating_inflow'))}, an investing outflow of {_fmt(inp.get('investing_outflow'))}, a financing inflow of {_fmt(inp.get('financing_inflow'))} and beginning cash of {_fmt(inp.get('beginning_cash'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The net cash flow is {_fmt(inp.get('operating_inflow'))} minus {_fmt(inp.get('investing_outflow'))} plus {_fmt(inp.get('financing_inflow'))}, which is {_fmt(res['net_cash_flow'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The net cash flow is {_fmt(inp.get('operating_inflow'))} minus {_fmt(inp.get('investing_outflow'))} plus {_fmt(inp.get('financing_inflow'))}, which is {_fmt(res['net_cash_flow'])}." , f"The ending cash is {_fmt(inp.get('beginning_cash'))} plus {_fmt(res['net_cash_flow'])}, which is {_fmt(res['ending_cash'])}." , f"The total inflows are {_fmt(inp.get('operating_inflow'))} plus {_fmt(inp.get('financing_inflow'))}, which is {_fmt(res['total_inflows'])}." ]
def alt_line(inp, res):
    return f"Check the net cash flow the other way: the total inflows minus the total outflows is {_fmt(_r5(res['total_inflows'] - res['total_outflows']))}, which is the net cash flow." 
def alt_agrees(inp, res):
    return abs(res["net_cash_flow"] - _r5(res["total_inflows"] - res["total_outflows"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"net cash flow {_fmt(res['net_cash_flow'])}", f"ending cash {_fmt(res['ending_cash'])}", f"total inflows {_fmt(res['total_inflows'])}", f"total outflows {_fmt(res['total_outflows'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'operating_inflow': 30000, 'investing_outflow': 10000, 'financing_inflow': 5000, 'beginning_cash': 20000}
        inp2['operating_inflow'] = rng.randrange(0, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['net_cash_flow'] > 25000.0:
            over += 1
    return f'100 seeded cash flow statement calculators: {over} above the textbook net cash flow and {100 - over} at or under it.'

inputs = {'operating_inflow': 30000, 'investing_outflow': 10000, 'financing_inflow': 5000, 'beginning_cash': 20000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

