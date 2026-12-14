name='Triangle'; n0=3; n1=3; n2=1; r1=2; r2=1
b0=n0-r1; b1=n1-r1-r2; b2=n2-r2
def fr(r):
    return '0' if r==0 else ('Z' if r==1 else f'Z^{r}')
print(f'H_0 = {fr(b0)}, H_1 = {fr(b1)}, H_2 = {fr(b2)}')
