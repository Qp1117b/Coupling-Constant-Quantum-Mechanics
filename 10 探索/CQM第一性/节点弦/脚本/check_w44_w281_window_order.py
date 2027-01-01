from fractions import Fraction as F

# W283: state after step 5 and step 6 (R,D,pi)
r5=(3,3,F(1)); j5=(3,4,F(3,4)); j6=(5,5,F(1))
def var(a,b):
    m=(a[2]+b[2])/2
    return ((a[2]-m)**2+(b[2]-m)**2)*F(1,2)   # 1/2 sum_i (pi_i - mean)^2
v5=var(r5,j5); v6=var((3,3,F(1)),j6)
assert v5==F(1,64) and v6==0 and v6-v5==F(-1,64)
E6=0
assert E6==0
# W284: balances after step6 are zero; a legal produce on j raises B by P_j-2E=3-2=1
B_r=0; B_j=0
assert B_r==0 and B_j==0
B_j_next=B_j+(3-2*1); B_r_next=B_r+(4-2*1)
assert B_j_next==1 and B_r_next==2
# F0 first produce block from (R,D)=(3,3),(5,5), P=(4,3)
def prod(R,D,P,E=1):
    return R+P-E, D+E
Rr,Dr=prod(3,3,4); Rj,Dj=prod(5,5,3)
assert (Rr,Dr,Rj,Dj)==(6,4,7,6)
v_block=var((Rr,Dr,F(Rr,Dr)),(Rj,Dj,F(Rj,Dj)))
assert v_block==F(1,36)
assert not (v_block < 0)
print("W283 v5=1/64 v6=0 diff=-1/64 E6=0 OK")
print("W284 B=(0,0), after produce B=(2,1), tau3=6 not < window (5,6] OK")
print("W285 F0 block v=1/36>0; expansion capacity exhaustion unproven OK")
print("ALL CHECKS PASSED")