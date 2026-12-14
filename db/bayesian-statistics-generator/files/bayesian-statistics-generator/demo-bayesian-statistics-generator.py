from fractions import Fraction as F
sens,spec,prev=F(99,100),F(99,100),F(1,100)
num=sens*prev; den=num+(1-spec)*(1-prev); post=num/den
print(f'posterior = {post} = {float(post):.4f}')
