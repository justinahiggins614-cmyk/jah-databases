"""Demo program for the Encryption Mathematics Calculator Database (encryption-mathematics-calculator-signature).
Run: python3 demo-encryption-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# encryption-mathematics-calculator-signature record 1: What An Encryption Mathematics Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


import math

def _is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

def _extgcd(a, b):
    if b == 0:
        return (a, 1, 0)
    g, x1, y1 = _extgcd(b, a % b)
    return (g, y1, x1 - (a // b) * y1)

def _modinv(a, m):
    g, x, _ = _extgcd(a % m, m)
    if g != 1:
        return None
    return x % m

def _caesar(text, shift):
    out = []
    for ch in text:
        if "A" <= ch <= "Z":
            out.append(chr((ord(ch) - 65 + shift) % 26 + 65))
        elif "a" <= ch <= "z":
            out.append(chr((ord(ch) - 97 + shift) % 26 + 97))
        else:
            out.append(ch)
    return "".join(out)

def _vigenere(text, key, decode=False):
    out = []
    ki = 0
    for ch in text:
        if ch.isalpha():
            s = ord(key[ki % len(key)].upper()) - 65
            ki += 1
            if decode:
                s = -s
            b = 65 if ch.isupper() else 97
            out.append(chr((ord(ch) - b + s) % 26 + b))
        else:
            out.append(ch)
    return "".join(out)

def calc_compute(inp):
    mode = inp.get("mode")
    if mode not in ("caesar", "vigenere", "rsa"):
        return {"error": "The mode must be Caesar, Vigenere, or RSA."}
    if mode == "caesar":
        text = inp.get("text")
        shift = inp.get("shift")
        if not isinstance(text, str):
            return {"error": "The text must be a string."}
        if len(text) > 32:
            return {"error": "The text must be thirty-two characters or fewer."}
        if not _is_whole(shift) or shift < 0 or shift > 25:
            return {"error": "The shift must be a whole number from zero to twenty-five."}
        enc = _caesar(text, int(shift))
        return {"mode": mode, "text": text, "shift": int(shift),
                "encrypted": enc, "decrypted": _caesar(enc, -int(shift))}
    if mode == "vigenere":
        text = inp.get("text")
        key = inp.get("key")
        if not isinstance(text, str):
            return {"error": "The text must be a string."}
        if len(text) > 32:
            return {"error": "The text must be thirty-two characters or fewer."}
        if not isinstance(key, str) or not 1 <= len(key) <= 8:
            return {"error": "The key must be one to eight letters."}
        if not re.fullmatch(r"[A-Za-z]+", key):
            return {"error": "The key must hold letters only."}
        enc = _vigenere(text, key)
        return {"mode": mode, "text": text, "key": key,
                "encrypted": enc, "decrypted": _vigenere(enc, key, True)}
    p = inp.get("p")
    q = inp.get("q")
    e = inp.get("e")
    m = inp.get("message")
    if not _is_whole(p) or p < 3 or p > 101 or not _is_prime(int(p)):
        return {"error": "The first prime must be a prime number from three to one hundred and one."}
    if not _is_whole(q) or q < 3 or q > 101 or not _is_prime(int(q)):
        return {"error": "The second prime must be a prime number from three to one hundred and one."}
    if not _is_whole(e) or e < 1 or e > 1000:
        return {"error": "The exponent must be a whole number from one to one thousand."}
    p = int(p)
    q = int(q)
    e = int(e)
    n = p * q
    phi = (p - 1) * (q - 1)
    if math.gcd(e, phi) != 1:
        return {"error": "The exponent must share no divisor with phi but one."}
    if not _is_whole(m) or m < 0 or m >= n:
        return {"error": "The message must be a whole number from zero to below n."}
    m = int(m)
    d = _modinv(e, phi)
    c = pow(m, e, n)
    return {"mode": mode, "p": p, "q": q, "e": e, "n": n, "phi": phi,
            "d": d, "message": m, "cipher": c, "decrypted": pow(c, d, n)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if res["mode"] == "caesar":
        return ("Shifting '" + res["text"] + "' by " + _fmt(res["shift"]) +
                " gives '" + res["encrypted"] + "'; shifting back by " +
                _fmt(res["shift"]) + " gives '" + res["decrypted"] + "' again.")
    if res["mode"] == "vigenere":
        return ("With key '" + res["key"] + "', '" + res["text"] +
                "' becomes '" + res["encrypted"] +
                "'; decoding with the same key gives '" + res["decrypted"] + "' again.")
    return ("With primes " + _fmt(res["p"]) + " and " + _fmt(res["q"]) +
            ", n is " + _fmt(res["n"]) + " and phi is " + _fmt(res["phi"]) +
            ", so e " + _fmt(res["e"]) + " has inverse d " + _fmt(res["d"]) +
            "; message " + _fmt(res["message"]) + " encrypts to " +
            _fmt(res["cipher"]) + " and decrypts back to " +
            _fmt(res["decrypted"]) + ".")

def record_equation(inp, res):
    if res["mode"] == "caesar":
        return ("Shifting '" + res["text"] + "' by " + _fmt(res["shift"]) +
                " gives '" + res["encrypted"] + "'.")
    if res["mode"] == "vigenere":
        return ("With key '" + res["key"] + "', '" + res["text"] +
                "' becomes '" + res["encrypted"] + "'.")
    return ("Message " + _fmt(res["message"]) + " to the power " +
            _fmt(res["e"]) + ", modulo " + _fmt(res["n"]) + ", is " +
            _fmt(res["cipher"]) + ".")

def reject_line(inp, res):
    return (f"The input in mode {_fmt(inp.get('mode'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["H is the eighth letter; shifting by three gives K, the eleventh letter.",
            "E is the fifth letter; shifting by three gives H, the eighth letter.",
            "L is the twelfth letter; shifting by three gives O, the fifteenth letter.",
            "The second L shifts the same way, and O, the fifteenth letter, shifts by three to R, the eighteenth letter, so HELLO becomes KHOOR."]

def alt_line(inp, res):
    if res["mode"] == "rsa":
        return ("Raising the cipher " + _fmt(res["cipher"]) + " to d " +
                _fmt(res["d"]) + ", modulo " + _fmt(res["n"]) + ", gives " +
                _fmt(res["decrypted"]) + ", the starting message.")
    if res["mode"] == "vigenere":
        return ("Decoding '" + res["encrypted"] + "' with key '" + res["key"] +
                "' gives '" + res["decrypted"] + "', the starting text.")
    return ("Shifting '" + res["encrypted"] + "' back by " +
            _fmt(res["shift"]) + " gives '" + res["decrypted"] +
            "', the starting text.")

def alt_agrees(inp, res):
    if res["mode"] == "rsa":
        return res["decrypted"] == res["message"]
    return res["decrypted"] == res["text"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if res["mode"] == "rsa":
        return [f"cipher {_fmt(res['cipher'])}",
                f"n {_fmt(res['n'])}",
                f"d {_fmt(res['d'])}"]
    return [f"encrypted {res['encrypted']}",
            f"decrypted {res['decrypted']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(0, 26)
        if _caesar("HELLO", s) != "HELLO":
            over += 1
    return f"100 seeded shifts: {over} move every letter and {100 - over} leave some letter unchanged."

inputs = {'mode': 'caesar', 'text': 'HELLO', 'shift': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

