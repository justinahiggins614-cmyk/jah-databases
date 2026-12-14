import re
def _parse(s):
    toks=re.findall(r"\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*|[+\-*/^()]",s)
    i=[0]
    def peek():
        return toks[i[0]] if i[0]<len(toks) else None
    def nxt():
        t=peek(); i[0]+=1; return t
    def expr():
        n=term()
        while peek() in ("+","-"):
            op=nxt(); n=("bin",op,n,term())
        return n
    def term():
        n=factor()
        while True:
            t=peek()
            if t in ("*","/"):
                op=nxt(); n=("bin",op,n,factor())
            elif t is not None and (re.match(r"\d",t) or re.match(r"[A-Za-z_]",t) or t=="("):
                n=("bin","*",n,factor())
            else:
                return n
    def factor():
        n=unary()
        if peek()=="^":
            nxt(); n=("bin","^",n,factor())
        return n
    def unary():
        if peek()=="-":
            nxt(); return ("un","-",unary())
        if peek()=="+":
            nxt(); return unary()
        return primary()
    def primary():
        t=peek()
        if t is None:
            raise ValueError("unexpected end of input")
        if re.match(r"\d",t):
            nxt(); return ("num",float(t))
        if t=="(":
            nxt(); n=expr()
            if nxt()!=")":
                raise ValueError("expected )")
            return n
        if re.match(r"[A-Za-z_]",t):
            nxt()
            if peek()=="(":
                nxt(); a=expr()
                if nxt()!=")":
                    raise ValueError("expected )")
                return ("call",t,a)
            if t in ("pi","e"):
                return ("const",t)
            return ("var",t)
        raise ValueError("unexpected token "+t)
    n=expr()
    if peek() is not None:
        raise ValueError("unexpected trailing input")
    return n
def _nodes(n):
    if n[0]=="bin":
        return 1+_nodes(n[2])+_nodes(n[3])
    if n[0]=="call":
        return 1+_nodes(n[2])
    if n[0]=="un":
        return 1+_nodes(n[2])
    return 1
def _root(n):
    if n[0]=="bin":
        return n[1]
    if n[0]=="call":
        return n[1]
    if n[0]=="un":
        return "-"
    if n[0]=="const":
        return n[1]
    return "variable"
def _vars(n,out=None):
    if out is None:
        out=[]
    if n[0]=="var":
        if n[1] not in out:
            out.append(n[1])
    elif n[0]=="bin":
        _vars(n[2],out); _vars(n[3],out)
    elif n[0] in ("call","un"):
        _vars(n[2],out)
    return out
def _tostr(n):
    P={"+":1,"-":1,"*":2,"/":2,"^":3}
    if n[0]=="num":
        v=n[1]
        return str(int(v)) if v==int(v) else str(v)
    if n[0] in ("var","const"):
        return n[1]
    if n[0]=="call":
        return n[1]+"("+_tostr(n[2])+")"
    if n[0]=="un":
        inner=_tostr(n[2])
        return "-("+inner+")" if n[2][0]=="bin" else "-"+inner
    l=_tostr(n[2]); r=_tostr(n[3])
    if n[2][0]=="bin" and P[n[2][1]]<P[n[1]]:
        l="("+l+")"
    if n[3][0]=="bin" and (P[n[3][1]]<P[n[1]] or (n[1]=="^" and P[n[3][1]]<=P[n[1]]) or (n[1] in ("-","/") and P[n[3][1]]<=P[n[1]])):
        r="("+r+")"
    return l+" "+n[1]+" "+r
def _tomathml(n):
    if n[0]=="num":
        v=n[1]
        return "<mn>"+(str(int(v)) if v==int(v) else str(v))+"</mn>"
    if n[0] in ("var","const"):
        return "<mi>"+n[1]+"</mi>"
    if n[0]=="call":
        return "<mrow><mi>"+n[1]+"</mi><mo>(</mo>"+_tomathml(n[2])+"<mo>)</mo></mrow>"
    if n[0]=="un":
        return "<mrow><mo>-</mo>"+_tomathml(n[2])+"</mrow>"
    if n[1]=="^":
        return "<msup>"+_tomathml(n[2])+_tomathml(n[3])+"</msup>"
    if n[1]=="/":
        return "<mfrac>"+_tomathml(n[2])+_tomathml(n[3])+"</mfrac>"
    return "<mrow>"+_tomathml(n[2])+"<mo>"+n[1]+"</mo>"+_tomathml(n[3])+"</mrow>"
def _fmt(v):
    f=float(v)
    return str(int(f)) if f==int(f) else repr(f)
ocr='2*x+3'; truth='2*x+3'
same=_tostr(_parse(ocr))==_tostr(_parse(truth))
print('verdict = pass: OCR transcription matches the equation' if same else 'verdict = fail: OCR transcription does not match the equation')
