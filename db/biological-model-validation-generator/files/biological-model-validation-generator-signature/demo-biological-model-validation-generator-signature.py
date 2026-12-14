obs=[3, 5, 7]; pred=[2, 5, 8]
print('residual sum of squares = ' + str(sum((o-p)**2 for o,p in zip(obs,pred))) + ' for the observed ' + str(obs) + ' and the predicted ' + str(pred))
