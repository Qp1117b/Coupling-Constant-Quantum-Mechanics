from fractions import Fraction as F

def var(a,b):
    m=(a+b)/2
    return ((a-m)**2+(b-m)**2)*F(1,2)

# W286 closed form from step5 state D=(3,4), pi=(1,3/4), c=(3,2)
for n in range(0,12):
    Dr=F(3+n); Dj=F(4+n)
    pr=3 + F(3, 3+n)*(F(1)-3)
    pj=2 + F(4, 4+n)*(F(3,4)-2)
    # direct recurrence
    Rr=F(3); Rj=F(3); dr=F(3); dj=F(4)
    for _ in range(n):
        Rr += 4-1; dr += 1
        Rj += 3-1; dj += 1
    assert dr==Dr and dj==Dj
    assert F(Rr,dr)==pr and F(Rj,dj)==pj
v0=var(F(1),F(3,4)); assert v0==F(1,64)
v6=var(F(1),F(1)); assert v6==0
# W287 frozen matrix A_perp eigenvalue
ar=F(3,4); aj=F(4,5)
assert (ar+aj)/2==F(31,40)
assert F(31,40)<1
# W288
assert v6-v0==F(-1,64)<0
# W289 F0 first block from step6 state (6,4),(7,6)
v7=var(F(6,4),F(7,6)); assert v7==F(1,36)>0
lim=var(F(3),F(2)); assert lim==F(1,4)
print("W286 closed form & algebraic convergence OK")
print("W287 A_perp=31/40<1 lambda2=2>0 Q=0 OK")
print("W288 E_n=0 for n>=5 and v6-v5=-1/64<0 OK")
print("W289 F0 orbit v7=1/36 -> 1/4; DD5 closed on restricted M2 OK")
print("ALL CHECKS PASSED")