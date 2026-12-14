"""Demo program for the Network Security Metrics Calculator Database (network-security-metrics-calculator-signature).
Run: python3 demo-network-security-metrics-calculator-signature.py
The calculator computes from the numbers given.
"""
# network-security-metrics-calculator-signature record 1: What A Network Security Metrics Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    total = inp.get("total_events")
    threats = inp.get("threats")
    blocked = inp.get("blocked")
    vuln = inp.get("vulnerabilities")
    if not _is_whole(total) or total < 1 or total > 1000000000:
        return {"error": "The total events must be a whole number from one to one billion."}
    if not _is_whole(threats) or threats < 0 or threats > total:
        return {"error": "The threats must be a whole number from zero to the total events."}
    if not _is_whole(blocked) or blocked < 0 or blocked > threats:
        return {"error": "The blocked must be a whole number from zero to the threats."}
    if not _is_whole(vuln) or vuln < 0 or vuln > total:
        return {"error": "The vulnerabilities must be a whole number from zero to the total events."}
    threat_rate = _r5(threats / total)
    block_rate = _r5(blocked / threats) if threats > 0 else 0.0
    vuln_rate = _r5(vuln / total)
    risk = _r5((threats + vuln) / total * 100)
    return {"total_events": int(total), "threats": int(threats),
            "blocked": int(blocked), "vulnerabilities": int(vuln),
            "threat_rate": threat_rate, "block_rate": block_rate,
            "vulnerability_rate": vuln_rate, "risk_score": risk}
def _inputs_phrase(inp):
    return f"a network with {_fmt(inp.get('total_events'))} events, {_fmt(inp.get('threats'))} threats, {_fmt(inp.get('blocked'))} blocked, and {_fmt(inp.get('vulnerabilities'))} vulnerabilities" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The threat rate is {_fmt(inp.get('threats'))} over {_fmt(inp.get('total_events'))}, which is {_fmt(res['threat_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The threat rate is {_fmt(inp.get('threats'))} over {_fmt(inp.get('total_events'))}, which is {_fmt(res['threat_rate'])}." , f"The block rate is {_fmt(inp.get('blocked'))} over {_fmt(inp.get('threats'))}, which is {_fmt(res['block_rate'])}." , f"The risk score is {_fmt(inp.get('threats'))} plus {_fmt(inp.get('vulnerabilities'))} over {_fmt(inp.get('total_events'))} times one hundred, which is {_fmt(res['risk_score'])}." ]
def alt_line(inp, res):
    return f"Check the risk the other way: the risk score minus the vulnerability rate times one hundred is {_fmt(_r5(res['risk_score'] - res['vulnerability_rate'] * 100))}, near the threat rate times one hundred." 
def alt_agrees(inp, res):
    return abs((res["risk_score"] - res["vulnerability_rate"] * 100) - res["threat_rate"] * 100) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"threat rate {_fmt(res['threat_rate'])}", f"block rate {_fmt(res['block_rate'])}", f"vulnerability rate {_fmt(res['vulnerability_rate'])}", f"risk score {_fmt(res['risk_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 1000001)
        th = rng.randrange(0, t + 1)
        if th / t > 0.1:
            over += 1
    return f'100 seeded networks: {over} with a threat rate over one tenth and {100 - over} at or under it.'

inputs = {'total_events': 1000, 'threats': 50, 'blocked': 40, 'vulnerabilities': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

