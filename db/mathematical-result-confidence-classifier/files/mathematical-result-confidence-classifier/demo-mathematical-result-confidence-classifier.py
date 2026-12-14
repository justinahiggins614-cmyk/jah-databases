m,r=2,1
cls='UNVERIFIED' if m==0 else 'HIGH' if m>=2 and r>=1 else 'MEDIUM' if r>=1 else 'LOW'
print('the result has ' + str(m) + ' agreeing ' + ('method' if m==1 else 'methods') + ' and ' + str(r) + ' passed ' + ('reproduction' if r==1 else 'reproductions') + ': confidence class ' + cls)
