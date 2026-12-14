import re
def _latextoinfix(s):
    s=re.sub(r"\\frac\{([^{}]*)\}\{([^{}]*)\}",r"\1/\2",s)
    s=re.sub(r"\\sqrt\{([^{}]*)\}",r"sqrt(\1)",s)
    def _exp(m):
        inner=m.group(1)
        return "^"+inner if re.match(r"^[A-Za-z0-9]$",inner) else "^("+inner+")"
    s=re.sub(r"\^\{([^{}]*)\}",_exp,s)
    s=re.sub(r"_\{([^{}]*)\}",r"_\1",s)
    s=re.sub(r"\\([a-z]+)",r"\1",s)
    return s
latex='x^{2} + 1'
print(f'infix = {_latextoinfix(latex)}')
