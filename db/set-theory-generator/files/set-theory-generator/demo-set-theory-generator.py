A=[1, 2, 3]; B=[2, 3, 4]
a=set(A); b=set(B)
def f(s):
    return '{' + ', '.join(str(v) for v in sorted(s)) + '}' if s else '{}'
print('union ' + f(a|b) + ' (' + str(len(a|b)) + '), intersection ' + f(a&b) + ' (' + str(len(a&b)) + '), difference ' + f(a-b) + ' (' + str(len(a-b)) + '), symmetric difference ' + f(a^b) + ' (' + str(len(a^b)) + ')')
