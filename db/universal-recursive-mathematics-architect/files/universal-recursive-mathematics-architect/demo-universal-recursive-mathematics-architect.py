import re
name='star-sum'; definition='f(x, y) = x + 2*y'; examples=[([2, 3], 8), ([1, 5], 11)]
formula=definition.split('=',1)[1].strip()
slug=re.sub(r'[^a-z0-9]+','-',name.lower().strip()).strip('-')
vs=[]
for ch in formula:
    if ch.isalpha() and ch not in vs: vs.append(ch)
npass=sum(1 for inp,exp in examples if eval(formula.replace('^','**'),{},{vs[0]:inp[0],vs[1]:inp[1]})==exp)
print('the architect specifies the operation ' + chr(39) + name + chr(39) + ' from ' + chr(39) + definition + chr(39) + ': slug ' + chr(39) + slug + chr(39) + ', variables ' + ' and '.join(vs) + ', domain pairs of real numbers (' + vs[0] + ', ' + vs[1] + '), ' + str(npass) + ' of ' + str(len(examples)) + ' tests pass')
