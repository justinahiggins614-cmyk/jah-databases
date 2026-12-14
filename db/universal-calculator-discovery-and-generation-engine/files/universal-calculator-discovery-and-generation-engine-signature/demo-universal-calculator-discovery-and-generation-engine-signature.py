"""Demo program for the Universal Calculator Discovery and Generation Engine Database (universal-calculator-discovery-and-generation-engine-signature).
Run: python3 demo-universal-calculator-discovery-and-generation-engine-signature.py
The engine computes from the numbers given.
"""
# universal-calculator-discovery-and-generation-engine-signature record 1: What a Discovery Engine Is

import math, re
def _fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _num(v):
    return str(int(v)) if isinstance(v, float) and v == int(v) else _fmt(v)
def _fnv1a(s):
    h = 0x811C9DC5
    for ch in s:
        h ^= ord(ch)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return h
def _tok(s):
    out = []
    i = 0
    while i < len(s):
        c = s[i]
        if c.isspace():
            i += 1
        elif c.isdigit() or c == ".":
            j = i
            while j < len(s) and (s[j].isdigit() or s[j] == "."):
                j += 1
            out.append(("num", float(s[i:j])))
            i = j
        elif c.isalpha() or c == "_":
            j = i
            while j < len(s) and (s[j].isalnum() or s[j] == "_"):
                j += 1
            out.append(("name", s[i:j]))
            i = j
        elif c in "+-*/^(),":
            out.append(("op", c))
            i += 1
        else:
            raise ValueError("bad character " + c)
    return out
class _P:
    def __init__(self, toks, env):
        self.t = toks
        self.i = 0
        self.env = env
    def peek(self):
        return self.t[self.i] if self.i < len(self.t) else ("end", None)
    def eat(self, kind=None, val=None):
        tok = self.peek()
        if kind and tok[0] != kind:
            raise ValueError("expected " + str(kind))
        if val is not None and tok[1] != val:
            raise ValueError("expected " + str(val))
        self.i += 1
        return tok
    def expr(self):
        v = self.term()
        while self.peek() == ("op", "+") or self.peek() == ("op", "-"):
            op = self.eat()[1]
            r = self.term()
            v = v + r if op == "+" else v - r
        return v
    def term(self):
        v = self.factor()
        while self.peek() == ("op", "*") or self.peek() == ("op", "/"):
            op = self.eat()[1]
            r = self.factor()
            if op == "*":
                v = v * r
            else:
                if r == 0:
                    raise ValueError("division by zero")
                v = v / r
        return v
    def factor(self):
        v = self.unary()
        if self.peek() == ("op", "^"):
            self.eat()
            e = self.factor()
            v = v ** e
        return v
    def unary(self):
        if self.peek() == ("op", "-"):
            self.eat()
            return -self.unary()
        if self.peek() == ("op", "+"):
            self.eat()
            return self.unary()
        return self.primary()
    def primary(self):
        tok = self.peek()
        if tok[0] == "num":
            self.eat()
            return tok[1]
        if tok[0] == "name":
            name = self.eat()[1]
            if self.peek() == ("op", "("):
                self.eat()
                args = [self.expr()]
                while self.peek() == ("op", ","):
                    self.eat()
                    args.append(self.expr())
                self.eat("op", ")")
                fn = {"sqrt": math.sqrt, "sin": math.sin, "cos": math.cos,
                      "tan": math.tan, "log": math.log, "exp": math.exp,
                      "abs": abs}.get(name)
                if fn is None:
                    raise ValueError("unknown function " + name)
                return fn(*args)
            if name == "pi":
                return math.pi
            if name == "e":
                return math.e
            if name in self.env:
                return self.env[name]
            raise ValueError("unknown variable " + name)
        if tok == ("op", "("):
            self.eat()
            v = self.expr()
            self.eat("op", ")")
            return v
        raise ValueError("unexpected input")
def _eval_expr(expr, env):
    p = _P(_tok(expr), env)
    v = p.expr()
    if p.i != len(p.t):
        raise ValueError("trailing input after the formula")
    return v
_EDITION = "public"
def _src():
    return "public-harvest" if _EDITION == "public" else "signature-generated-completion"
def _parse_formula(text):
    if not isinstance(text, str) or not text.strip():
        return None, "Give a formula in words and symbols, such as area = length * width."
    parts = text.split("=")
    if len(parts) != 2:
        return None, "A formula needs exactly one '=' sign: a left-hand side and a right-hand side."
    lhs = parts[0].strip()
    rhs = parts[1].strip()
    if not lhs:
        return None, "A formula needs a left-hand side before the '=' sign."
    if not rhs:
        return None, "A formula needs a right-hand side after the '=' sign."
    if not re.match(r"^[A-Za-z_][A-Za-z0-9_ ]*$", lhs):
        return None, "The left-hand side must be a plain name, such as area or F."
    names = re.findall(r"[A-Za-z_][A-Za-z0-9_]*", rhs)
    known = {"pi", "e", "sqrt", "sin", "cos", "tan", "log", "exp", "abs"}
    variables = sorted(set(n for n in names if n not in known))
    return {"lhs": lhs, "rhs": rhs, "variables": variables,
            "formula": lhs + " = " + rhs}, None
_KNOWN_FORMULAS = {
    "area": "area = length * width",
    "area of a rectangle": "area = length * width",
    "force": "F = m * a",
    "circumference": "C = 2 * pi * r",
    "volume": "volume = length * width * height",
    "volume of a box": "volume = length * width * height",
    "speed": "speed = distance / time",
    "energy": "E = m * c ^ 2",
    "power": "power = voltage * current",
    "density": "density = mass / volume",
}
_NAME = {
    "area": "Rectangle Area Calculator",
    "F": "Force Calculator",
    "C": "Circumference Calculator",
    "volume": "Box Volume Calculator",
    "speed": "Speed Calculator",
    "E": "Energy Calculator",
    "power": "Electrical Power Calculator",
    "density": "Density Calculator",
}
def _discipline(formula):
    parsed, err = _parse_formula(formula)
    text = formula.lower()
    lhs = parsed["lhs"].lower() if parsed else ""
    if any(w in text for w in ["voltage", "current", "resistance", "capacitor", "circuit"]):
        return "electrical"
    if lhs in ("f", "e", "speed", "density", "velocity", "momentum", "acceleration") or any(w in text for w in ["force", "mass", "acceleration", "velocity", "speed", "energy", "momentum", "density", "pressure"]):
        return "physics"
    if lhs in ("area", "c", "volume", "circumference", "perimeter") or any(w in text for w in ["area", "length", "width", "radius", "circumference", "volume", "height", "circle", "triangle", "sphere", "perimeter"]):
        return "geometry"
    if any(w in text for w in ["interest", "principal", "payment", "loan"]):
        return "finance"
    if any(w in text for w in ["mole", "concentration", "reaction"]):
        return "chemistry"
    return "general mathematics"
def _identify_problem(text):
    t = (text or "").lower()
    quantity = None
    for q in ["area", "force", "circumference", "volume", "speed", "energy", "power", "density", "perimeter", "diameter"]:
        if q in t:
            quantity = q
            break
    numbers = [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", text or "")]
    hint = _KNOWN_FORMULAS.get(quantity) if quantity else None
    return {"quantity": quantity, "numbers": numbers, "formula_hint": hint,
            "problem": (text or "").strip()}
def _discover_formula(quantity, context=""):
    key = (quantity or "").strip().lower()
    tries = [key]
    if context:
        tries.append(key + " of " + context.strip().lower())
        tries.append(context.strip().lower() + " " + key)
    for k in tries:
        if k in _KNOWN_FORMULAS:
            f = _KNOWN_FORMULAS[k]
            return {"ok": True, "formula": f, "discipline": _discipline(f)}
    return {"ok": False, "error": "No known formula for '" + str(quantity) + "': the engine can still take a formula you write yourself."}
def _generate_calculator(formula, inputs):
    parsed, err = _parse_formula(formula)
    if err:
        return {"ok": False, "error": err}
    inputs = inputs or {}
    missing = [v for v in parsed["variables"] if v not in inputs]
    if missing:
        return {"ok": False, "error": "Missing a value for " + ", ".join(missing) + ": give every variable a number."}
    for v in parsed["variables"]:
        val = inputs[v]
        if isinstance(val, bool) or not isinstance(val, (int, float)):
            return {"ok": False, "error": "Input " + v + " must be a finite number."}
        if isinstance(val, float) and (math.isnan(val) or math.isinf(val)):
            return {"ok": False, "error": "Input " + v + " must be a finite number."}
        if val < 0:
            return {"ok": False, "error": "Input " + v + " must not be negative."}
    try:
        result = _eval_expr(parsed["rhs"], inputs)
    except ValueError as e:
        return {"ok": False, "error": str(e)}
    if isinstance(result, float) and (math.isnan(result) or math.isinf(result)):
        return {"ok": False, "error": "The formula gives no finite answer for these inputs."}
    name = _NAME.get(parsed["lhs"], parsed["lhs"].title() + " Calculator")
    given = ", ".join(v + " " + _fmt(inputs[v]) for v in parsed["variables"])
    worked = ("Worked example: " + parsed["formula"] + " with " + given +
              " — " + parsed["lhs"] + " " + _fmt(result) + ".")
    return {"ok": True, "name": name, "discipline": _discipline(formula),
            "formula": parsed["formula"], "lhs": parsed["lhs"],
            "variables": parsed["variables"], "inputs": dict(inputs),
            "result": result, "worked_example": worked}
def _compute(formula, inputs):
    calc = _generate_calculator(formula, inputs)
    if not calc["ok"]:
        return {"error": calc["error"]}
    return {"result": calc["result"], "lhs": calc["lhs"],
            "discipline": calc["discipline"]}
def _test_calculator(formula, inputs, expected):
    calc = _generate_calculator(formula, inputs)
    if not calc["ok"]:
        return {"ok": False, "pass": False, "error": calc["error"]}
    computed = calc["result"]
    return {"ok": True, "pass": abs(computed - expected) <= 0.00001,
            "computed": computed, "expected": expected}
def _generate_code_ui(formula, inputs):
    parsed, err = _parse_formula(formula)
    if err:
        return {"ok": False, "error": err}
    inputs = inputs or {}
    py = ["import math", "pi = math.pi", "e = math.e", "sqrt = math.sqrt",
          "sin = math.sin", "cos = math.cos", "tan = math.tan",
          "log = math.log", "exp = math.exp", "abs = abs"]
    for v in parsed["variables"]:
        py.append(v + " = " + repr(inputs.get(v, 1)))
    py.append("result = " + parsed["rhs"].replace("^", "**"))
    py.append('print(f"Result: {result:.5f}")')
    html = " ".join('<label>' + v + ': <input type="number" id="in-' + v +
                    '" value="' + str(inputs.get(v, 1)) + '"></label>'
                    for v in parsed["variables"])
    html += ' <button onclick="compute()">Compute</button>'
    return {"ok": True, "python": "\n".join(py), "html": html,
            "formula": parsed["formula"]}
def _reg_id(formula):
    p = "JAH-DGDV-S-REG-" if _EDITION == "signature" else "JAH-DGDV-REG-"
    return p + ("%08x" % _fnv1a(formula))
_REGISTRY = {}
def _register(formula):
    parsed, err = _parse_formula(formula)
    if err:
        return {"ok": False, "error": err}
    rid = _reg_id(formula)
    _REGISTRY[rid] = {"formula": parsed["formula"], "id": rid,
                      "slug": "universal-calculator-discovery-and-generation-engine",
                      "discipline": _discipline(formula)}
    return {"ok": True, "registered": True, "id": rid,
            "slug": "universal-calculator-discovery-and-generation-engine",
            "formula": parsed["formula"], "discipline": _discipline(formula)}
_ROUTES = {
    "Discovery": ("Calculator Discovery Engine", "calculator-discovery-engine"),
    "Creation": ("Calculator Generator", "calculator-generator"),
    "Verification": ("Calculator Verification Engine", "calculator-verification-engine"),
    "Interconnection": ("Calculator Network", "calculator-network"),
    "Expansion": ("Calculator Auto-Expansion Engine", "calculator-auto-expansion-engine"),
}
def _route(capability, request=None):
    if capability not in _ROUTES:
        return {"ok": False, "error": "Unknown capability '" + str(capability) + "': use Discovery, Creation, Verification, Interconnection or Expansion."}
    system, slug = _ROUTES[capability]
    url = "https://justinahiggins614-cmyk.github.io/jah-databases/db/" + slug + "/"
    req = request if request is not None else ""
    demo = ""
    if capability == "Discovery":
        prob = _identify_problem(req or "area of a rectangle")
        found = _discover_formula(prob["quantity"]) if prob["quantity"] else {"ok": False}
        demo = ("Discovery request routes to the Calculator Discovery Engine: formula " +
                (found["formula"] if found.get("ok") else "not found") + ".")
    elif capability == "Creation":
        calc = _generate_calculator(req or "area = length * width",
                                    {"length": 5, "width": 4})
        demo = ("Creation request routes to the Calculator Generator: " +
                (calc["name"] + " generated." if calc.get("ok") else calc["error"]))
    elif capability == "Verification":
        t = _test_calculator(req or "area = length * width",
                             {"length": 5, "width": 4}, 20)
        demo = ("Verification request routes to the Calculator Verification Engine: test " +
                ("passed." if t.get("pass") else "failed."))
    elif capability == "Interconnection":
        conns = _connect(req or "area = length * width")
        demo = ("Interconnection request routes to the Calculator Network: " +
                (str(len(conns["connections"])) + " connections listed." if conns.get("ok") else conns["error"]))
    elif capability == "Expansion":
        cats = _discover_categories([req or "interest = principal * rate * time"])
        demo = ("Expansion request routes to the Calculator Auto-Expansion Engine: " +
                str(len(cats["new_categories"])) + " new category found.")
    return {"ok": True, "capability": capability, "system": system, "slug": slug,
            "url": url, "demonstration": demo}
def _connect(formula):
    parsed, err = _parse_formula(formula)
    if err:
        return {"ok": False, "error": err}
    conns = []
    for cap in ["Discovery", "Creation", "Verification", "Interconnection", "Expansion"]:
        system, slug = _ROUTES[cap]
        conns.append({"capability": cap, "system": system, "slug": slug,
                      "url": "https://justinahiggins614-cmyk.github.io/jah-databases/db/" + slug + "/",
                      "relation": "routes through the " + cap + " capability"})
    conns.append({"capability": "Directory", "system": "Universal Calculator Discovery and Generation Engine",
                  "slug": "universal-calculator-discovery-and-generation-engine",
                  "url": "https://justinahiggins614-cmyk.github.io/jah-databases/db/universal-calculator-discovery-and-generation-engine/",
                  "relation": "the engine itself, discipline " + _discipline(formula)})
    return {"ok": True, "connections": conns}
def _preserve(formula, tests=None):
    parsed, err = _parse_formula(formula)
    if err:
        return {"ok": False, "error": err}
    reg = _register(formula)
    return {"ok": True, "formula": parsed["formula"], "version": "1.0",
            "source": _src(), "tests": list(tests or []),
            "registered_id": reg["id"],
            "note": "Formulas, versions, provenance and tests are kept with the record."}
_KNOWN_CATEGORIES = ["geometry", "physics", "electrical", "general mathematics"]
def _discover_categories(formulas):
    groups = {}
    for f in formulas or []:
        d = _discipline(f)
        groups.setdefault(d, []).append(f)
    known = {d: fs for d, fs in groups.items() if d in _KNOWN_CATEGORIES}
    new = [{"category": d, "formulas": fs} for d, fs in groups.items()
           if d not in _KNOWN_CATEGORIES]
    return {"known": known, "new_categories": new}
_CANON = [
    ("area = length * width", ["length", "width"]),
    ("F = m * a", ["m", "a"]),
    ("C = 2 * pi * r", ["r"]),
    ("volume = length * width * height", ["length", "width", "height"]),
    ("speed = distance / time", ["distance", "time"]),
    ("E = m * c ^ 2", ["m", "c"]),
    ("power = voltage * current", ["voltage", "current"]),
    ("density = mass / volume", ["mass", "volume"]),
]
def _discover(formula, inputs, expected=None):
    parsed, err = _parse_formula(formula)
    if err:
        return {"ok": False, "error": err}
    calc = _generate_calculator(formula, inputs)
    if not calc["ok"]:
        return {"ok": False, "error": calc["error"]}
    out = {"ok": True, "formula": calc["formula"],
           "discipline": calc["discipline"], "calculator": calc}
    if expected is not None:
        out["test"] = _test_calculator(formula, inputs, expected)
    out["code"] = _generate_code_ui(formula, inputs)
    out["registration"] = _register(formula)
    out["connections"] = _connect(formula)
    out["provenance"] = _preserve(formula, [out.get("test")] if expected is not None else [])
    out["routes"] = {cap: _route(cap, formula) for cap in _ROUTES}
    return out
_EDITION = "signature"
formula = 'area = length * width'
inputs = {'length': 5, 'width': 4}
calc = _generate_calculator(formula, inputs)
print(calc["worked_example"])
print("Equation: " + formula + " = " + _fmt(calc["result"]) + ".")

