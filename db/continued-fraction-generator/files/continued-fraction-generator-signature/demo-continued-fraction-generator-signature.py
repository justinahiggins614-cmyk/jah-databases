def cf_rat(n, d):
    terms=[]
    while d:
        a=n//d; terms.append(a); n,d=d,n-a*d
    return terms
def fmt_cf(terms):
    return '[' + str(terms[0]) + '; ' + ', '.join(str(x) for x in terms[1:]) + ']'
print(f'22/7 = {fmt_cf(cf_rat(22,7))}')
