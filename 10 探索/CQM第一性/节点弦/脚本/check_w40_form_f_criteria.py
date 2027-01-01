#!/usr/bin/env python3
"""check_w40_form_f_criteria.py — §3.42–§3.43 W263–W268 formal-slot checks.
Pure standard library, Fraction only. These are abstract set/boolean checks of the
formal criteria; they do NOT claim any node-string rule implements a new form F.
"""
from fractions import Fraction as F


def novelty(AF, iota_A0):
    return not AF.issubset(iota_A0)


def retention(proj_old_image):
    return len(proj_old_image) > 0


def diff_source(D, TF, AF):
    # exists x in AF with D(x)>0 and time-average along orbit >0
    for x in AF:
        if D[x] <= 0:
            continue
        n = 4
        cur = x
        s = F(0)
        for _ in range(n):
            s += D[cur]
            cur = TF[cur]
        if s / n > 0:
            return True
    return False


def valid_form(AF, TF, iota_A0, proj_old_image, D):
    return (novelty(AF, iota_A0) and retention(proj_old_image)
            and diff_source(D, TF, AF))


def main():
    # old attractor embedded image
    iota_A0 = {"old0"}
    # valid candidate: 2-cycle with positive difference on both states and retention
    TF_valid = {"a": "b", "b": "a"}
    AF_valid = {"a", "b"}
    D_valid = {"a": F(1, 2), "b": F(1, 2)}
    assert valid_form(AF_valid, TF_valid, iota_A0, {"old-observable"}, D_valid)

    # old-form copy: no novelty
    TF_copy = {"old0": "old0"}
    AF_copy = {"old0"}
    assert not novelty(AF_copy, iota_A0)
    assert not valid_form(AF_copy, TF_copy, iota_A0, {"old-observable"}, {"old0": F(1)})

    # pure erasure / collapse: no retention, no diff source
    TF_dead = {"dead": "dead"}
    AF_dead = {"dead"}
    assert retention(set()) is False
    assert not diff_source({"dead": F(0)}, TF_dead, AF_dead)
    assert not valid_form(AF_dead, TF_dead, iota_A0, set(), {"dead": F(0)})

    # novelty + retention but no reconstructed difference source
    assert not diff_source({"a": F(0), "b": F(0)}, TF_valid, AF_valid)
    assert not valid_form(AF_valid, TF_valid, iota_A0, {"old-observable"},
                          {"a": F(0), "b": F(0)})

    # novelty + diff source but no retention
    assert not valid_form(AF_valid, TF_valid, iota_A0, set(), D_valid)

    # W267: rule-gap set nonempty is explicitly recorded in the document;
    # here we only assert the slot tuple has six required components.
    gaps = {"X_F", "T_F", "iota_F", "A_F", "D_F", "Gamma_F"}
    assert len(gaps) == 6
    print("W263 slot structure and W264 novelty/retention: OK")
    print("W265 diff-source condition: OK")
    print("W268 exclusion examples (copy/erasure/collapse/no-retention): OK")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()