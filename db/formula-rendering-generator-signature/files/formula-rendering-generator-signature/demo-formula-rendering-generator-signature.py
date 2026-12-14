import re
def _latex(s):
    for g in ("alpha","beta","gamma","pi"):
        s=re.sub(r"\b"+g+r"\b", lambda m, g=g: "\\"+g, s)
    while "sqrt(" in s:
        i=s.index("sqrt(")
        j=i+5; depth=1
        while depth>0:
            if s[j]=="(": depth+=1
            elif s[j]==")": depth-=1
            j+=1
        s=s[:i]+"\\sqrt{"+s[i+5:j-1]+"}"+s[j:]
    s=re.sub(r"([A-Za-z0-9]+)/([A-Za-z0-9]+)",r"\\frac{\1}{\2}",s)
    def _exp(m):
        inner=m.group(1)
        if inner.startswith("(") and inner.endswith(")"):
            inner=inner[1:-1]
        return "^{"+inner+"}"
    s=re.sub(r"\^((?:\([^)]*\))|[A-Za-z0-9])",_exp,s)
    s=re.sub(r"_([A-Za-z0-9])",r"_{\1}",s)
    return s
expr='x^2 + 1'
print(f'LaTeX = {_latex(expr)}')
