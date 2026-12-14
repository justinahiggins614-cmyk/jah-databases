"""Demo program for the Calculator AI Assistant Database (calculator-ai-assistant-signature).
Run: python3 demo-calculator-ai-assistant-signature.py
The calculator computes from the numbers given.
"""
# calculator-ai-assistant-signature record 1: What A Calculator AI Assistant Is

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
    que = inp.get("queries")
    ses = inp.get("sessions")
    min_ = inp.get("minutes")
    if not _is_whole(que) or que < 10 or que > 1000:
        return {"error": "The queries must be a whole number from ten to one thousand."}
    if not _is_whole(ses) or ses < 1 or ses > 100:
        return {"error": "The sessions must be a whole number from one to one hundred."}
    if not _is_num(min_) or min_ < 1 or min_ > 1440:
        return {"error": "The minutes must be a number from one to one thousand four hundred forty."}
    per_session = _r5(que / ses)
    per_minute = _r5(que / min_)
    total_time = _r5(ses * min_)
    avg_session = _r5(total_time / ses)
    return {"queries": que, "sessions": ses, "minutes": min_,
            "per_session": per_session, "per_minute": per_minute,
            "total_time": total_time, "avg_session": avg_session}
def _inputs_phrase(inp):
    return f"an assistant handling {_fmt(inp.get('queries'))} queries over {_fmt(inp.get('sessions'))} sessions of {_fmt(inp.get('minutes'))} minutes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The per session is {_fmt(inp.get('queries'))} over {_fmt(inp.get('sessions'))}, which is {_fmt(res['per_session'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The per session is {_fmt(inp.get('queries'))} over {_fmt(inp.get('sessions'))}, which is {_fmt(res['per_session'])}." , f"The total time is {_fmt(inp.get('sessions'))} times {_fmt(inp.get('minutes'))}, which is {_fmt(res['total_time'])}." , f"The average session is {_fmt(res['total_time'])} over {_fmt(inp.get('sessions'))}, which is {_fmt(res['avg_session'])}." ]
def alt_line(inp, res):
    return f"Check the queries the other way: the per session times the sessions are {_fmt(_r5(res['per_session'] * res['sessions']))}, which is the queries." 
def alt_agrees(inp, res):
    return abs(res["queries"] - res["per_session"] * res["sessions"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"per session {_fmt(res['per_session'])}", f"per minute {_fmt(res['per_minute'])}", f"total time {_fmt(res['total_time'])}", f"average session {_fmt(res['avg_session'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"queries": rng.randrange(10, 1001), "sessions": rng.randrange(1, 101), "minutes": rng.randrange(100, 144001) / 100}
        res = calc_compute(inp)
        if res["total_time"] > 500:
            over += 1
    return f'100 seeded calculator ai assistants: {over} over five hundred minutes in total and {100 - over} at or under five hundred minutes in total.'

inputs = {'queries': 100, 'sessions': 10, 'minutes': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

