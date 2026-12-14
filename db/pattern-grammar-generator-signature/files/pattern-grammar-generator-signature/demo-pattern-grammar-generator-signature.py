pat='anbn'; word='aabb'
def _match(p,w):
    import re
    if p=='an': return len(w)>=1 and all(c=='a' for c in w)
    if p=='abn': return len(w)>=2 and len(w)%2==0 and w=='ab'*(len(w)//2)
    if p=='anbn':
        n=len(w)//2
        return len(w)>=2 and len(w)%2==0 and w=='a'*n+'b'*n
    if p=='anbncn':
        n=len(w)//3
        return len(w)>=3 and len(w)%3==0 and w=='a'*n+'b'*n+'c'*n
print('match = yes' if _match(pat,word) else 'match = no')
