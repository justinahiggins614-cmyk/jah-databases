n=3
s=sum(i*i for i in range(1,n+1)); f=n*(n+1)*(2*n+1)//6
print('the sum of the first ' + str(n) + ' squares is ' + str(s) + ': the generalization n times (n + 1) times (2n + 1) divided by 6 gives ' + str(f))
