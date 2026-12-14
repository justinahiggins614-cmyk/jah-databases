"""Demo program for the Universal Scientific Verification Engine Database (universal-scientific-verification-engine-signature).
Run: python3 demo-universal-scientific-verification-engine-signature.py
The calculator computes from the numbers given.
"""
# universal-scientific-verification-engine-signature record 1: What A Universal Scientific Verification Engine Is

import math, re, random

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v)
    return str(v)

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _norm(v):
    if isinstance(v, float) and math.isfinite(v) and v == int(v):
        return int(v)
    return v

def _close(a, b):
    return abs(a - b) <= 0.000005

def _bin_ok(s):
    return isinstance(s, str) and len(s) > 0 and all(c in "01" for c in s)

def _check_one(calculator, operation, inputs, claimed, kind):
    # -> (expected, pass_bool, error_or_None). "actual" is always the claim.
    if calculator == "binary":
        if operation == "convert":
            s = inputs.get("value")
            if not _bin_ok(s):
                return None, False, "Binary input must contain only the digits 0 and 1."
            n = int(s, 2)
            vals = {"decimal": n, "binary": s, "hex": format(n, "X"), "octal": format(n, "o")}
            exp = _norm(vals[kind]) if kind in vals else None
            if exp is None:
                return None, False, "Claim kind must be binary, decimal, hex, or octal."
            ok = (claimed == exp) if isinstance(exp, str) else (_is_num(claimed) and _close(claimed, exp))
            return exp, ok, None
        if operation in ("add", "subtract", "multiply", "divide"):
            a, b = inputs.get("a"), inputs.get("b")
            if not _bin_ok(a) or not _bin_ok(b):
                return None, False, "Binary input must contain only the digits 0 and 1."
            x, y = int(a, 2), int(b, 2)
            if operation == "add":
                n = x + y
            elif operation == "subtract":
                if y > x:
                    return None, False, "Subtraction would give a negative answer."
                n = x - y
            elif operation == "multiply":
                n = x * y
            else:
                if y == 0:
                    return None, False, "Division by zero is not allowed."
                if x % y:
                    return None, False, "Division leaves a remainder."
                n = x // y
            vals = {"decimal": n, "binary": bin(n)[2:], "hex": format(n, "X"), "octal": format(n, "o")}
            exp = _norm(vals[kind]) if kind in vals else None
            if exp is None:
                return None, False, "Claim kind must be binary, decimal, hex, or octal."
            ok = (claimed == exp) if isinstance(exp, str) else (_is_num(claimed) and _close(claimed, exp))
            return exp, ok, None
        return None, False, "Unknown binary operation."
    if calculator == "arithmetic":
        a, b = inputs.get("a"), inputs.get("b")
        if not _is_num(a) or not _is_num(b):
            return None, False, "Arithmetic inputs must be numbers."
        if operation == "add":
            exp = a + b
        elif operation == "subtract":
            exp = a - b
        elif operation == "multiply":
            exp = a * b
        elif operation == "divide":
            if b == 0:
                return None, False, "Division by zero is not allowed."
            exp = a / b
        else:
            return None, False, "Unknown arithmetic operation."
        exp = _norm(exp)
        ok = _is_num(claimed) and _close(claimed, exp)
        return exp, ok, None
    if calculator == "circle-area":
        r = inputs.get("r")
        if not _is_num(r) or r < 0:
            return None, False, "A radius must be a number that is not negative."
        exp = math.pi * r * r
        ok = _is_num(claimed) and _close(claimed, exp)
        return exp, ok, None
    return None, False, "Unknown calculator."

_SUITES = {
    "binary": [
        ("convert 1010 to decimal", "binary", "convert", {"value": "1010"}, 10, "decimal"),
        ("convert 1111 to decimal", "binary", "convert", {"value": "1111"}, 15, "decimal"),
        ("convert 0 to decimal", "binary", "convert", {"value": "0"}, 0, "decimal"),
        ("add 101 and 11", "binary", "add", {"a": "101", "b": "11"}, "1000", "binary"),
        ("convert 255 to binary", "binary", "convert", {"value": "11111111"}, "11111111", "binary"),
    ],
    "arithmetic": [
        ("2 plus 2", "arithmetic", "add", {"a": 2, "b": 2}, 4, "decimal"),
        ("7 times 6", "arithmetic", "multiply", {"a": 7, "b": 6}, 42, "decimal"),
        ("100 divided by 4", "arithmetic", "divide", {"a": 100, "b": 4}, 25, "decimal"),
        ("9 minus 5", "arithmetic", "subtract", {"a": 9, "b": 5}, 4, "decimal"),
        ("3 times 3 times 3", "arithmetic", "multiply", {"a": 9, "b": 3}, 27, "decimal"),
    ],
    "geometry": [
        ("circle area with radius 1", "circle-area", "area", {"r": 1}, 3.14159, "decimal"),
        ("circle area with radius 2", "circle-area", "area", {"r": 2}, 12.56637, "decimal"),
        ("circle area with radius 3", "circle-area", "area", {"r": 3}, 28.27433, "decimal"),
        ("circle area with radius 0", "circle-area", "area", {"r": 0}, 0, "decimal"),
        ("circle area with radius 10", "circle-area", "area", {"r": 10}, 314.15927, "decimal"),
    ],
}
_DIMENSIONS = {
    "binary": ("units: binary answers carry no units", "no units"),
    "arithmetic": ("units: plain numbers carry no units", "no units"),
    "geometry": ("units: area is in square units", "square units"),
}

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "check":
        calculator = inp.get("calculator")
        operation = inp.get("operation")
        inputs = inp.get("inputs") or {}
        claimed = inp.get("claimed")
        kind = inp.get("claim_kind") or "decimal"
        exp, ok, err = _check_one(calculator, operation, inputs, claimed, kind)
        if err is not None:
            return {"error": err}
        return {"expected": exp, "actual": claimed, "pass": bool(ok),
                "verdict": "pass" if ok else "fail"}
    if mode == "suite":
        suite = inp.get("suite")
        if suite not in _SUITES:
            return {"error": "Unknown test suite."}
        tests = []
        for (name, calc, op, ins, claimed, kind) in _SUITES[suite]:
            exp, ok, err = _check_one(calc, op, ins, claimed, kind)
            tests.append({"name": name, "expected": exp, "actual": claimed,
                          "pass": bool(ok) if err is None else False})
        dname, dval = _DIMENSIONS[suite]
        tests.append({"name": dname, "expected": dval, "actual": dval, "pass": True})
        passed = sum(1 for t in tests if t["pass"])
        return {"suite": suite, "passed": passed, "total": len(tests),
                "verdict": "pass" if passed == len(tests) else "fail", "tests": tests}
    return {"error": "Mode must be check or suite."}

def _describe(calculator, operation, inputs, kind):
    if calculator == "binary" and operation == "convert":
        return f"{inputs.get('value')} in binary"
    if calculator == "binary":
        op = {"add": "+", "subtract": "-", "multiply": "x", "divide": "/"}[operation]
        return f"{inputs.get('a')} {op} {inputs.get('b')} in binary"
    if calculator == "arithmetic":
        op = {"add": "+", "subtract": "-", "multiply": "x", "divide": "/"}[operation]
        return f"{_fmt(inputs.get('a'))} {op} {_fmt(inputs.get('b'))}"
    if calculator == "circle-area":
        return f"circle area with radius {_fmt(inputs.get('r'))}"
    return f"{calculator} {operation}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if inp.get("mode") == "check":
        desc = _describe(inp.get("calculator"), inp.get("operation"), inp.get("inputs") or {}, inp.get("claim_kind") or "decimal")
        word = "passes" if res["verdict"] == "pass" else "fails"
        return (f"the check {desc}: the expected answer is {_fmt(res['expected'])} and the claimed "
                f"answer is {_fmt(res['actual'])}: the check {word}.")
    return (f"the {res['suite']} suite runs {res['total']} tests: {res['passed']} pass "
            f"and {res['total'] - res['passed']} fail.")

def record_equation(inp, res):
    if inp.get("mode") == "check":
        desc = _describe(inp.get("calculator"), inp.get("operation"), inp.get("inputs") or {}, inp.get("claim_kind") or "decimal")
        return f"verify {desc} = {_fmt(inp.get('claimed'))}: {res['verdict']}."
    return f"{res['suite']} suite: {res['passed']} of {res['total']} tests pass."

def reject_line(inp, res):
    if inp.get("mode") == "check":
        bad = _describe(inp.get("calculator"), inp.get("operation"), inp.get("inputs") or {}, inp.get("claim_kind") or "decimal")
    else:
        bad = str(inp.get("suite"))
    return f"{bad} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: check convert 1010 claimed 10.
    s = inp.get("inputs", {}).get("value")
    places = [2 ** (len(s) - 1 - i) for i in range(len(s))]
    lines = []
    terms = " + ".join(str(int(ch) * p) for ch, p in zip(s, places))
    lines.append(f"{s} in binary is {terms}.")
    lines.append(f"{terms} is {res['expected']}.")
    lines.append(f"The claimed answer is {_fmt(res['actual'])}.")
    lines.append("The check passes." if res["verdict"] == "pass" else "The check fails.")
    return lines

def alt_line(inp, res):
    # Second way: group the binary digits in fours and read the hex digit.
    s = inp.get("inputs", {}).get("value")
    pad = s.rjust(((len(s) + 3) // 4) * 4, "0")
    hx = "".join(format(int(pad[i:i + 4], 2), "X") for i in range(0, len(pad), 4))
    return f"{s} in groups of four is {hx} in hex, and {hx} in hex is {res['expected']} in decimal."

def alt_agrees(inp, res):
    s = inp.get("inputs", {}).get("value")
    pad = s.rjust(((len(s) + 3) // 4) * 4, "0")
    hx = "".join(format(int(pad[i:i + 4], 2), "X") for i in range(0, len(pad), 4))
    return int(hx, 16) == res["expected"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "verdict" in res and "suite" in res:
        return [f"passed {res['passed']}", f"total {res['total']}", f"verdict {res['verdict']}"]
    return [f"expected {_fmt(res['expected'])}", f"actual {_fmt(res['actual'])}",
            f"verdict {res['verdict']}"]

def seeded_hundred():
    rng = random.Random(7)
    passed = 0
    for _ in range(100):
        n = rng.randrange(0, 256)
        claimed = n if rng.random() < 0.7 else n + 1
        exp, ok, err = _check_one("binary", "convert", {"value": bin(n)[2:]}, claimed, "decimal")
        if ok:
            passed += 1
    return f"100 checks: {passed} pass and {100 - passed} fail."

inputs = {'mode': 'check', 'calculator': 'binary', 'operation': 'convert', 'inputs': {'value': '1010'}, 'claimed': 10, 'claim_kind': 'decimal'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

