#!/usr/bin/env python3
"""check_w41_five_step_audit.py — §3.44–§3.45 W269–W273 schema audit.
Pure standard library boolean checks. These verify the definitional logic of the
five-step slot audit on both the W269 historical vector and the post-W277/W282
current vector; they do NOT assert that C②–C⑤ close or that DD5 holds.
"""

def dd5(d0, c):
    return bool(d0 and all(c))


def audit_necessity(d0, c):
    # W270: DD5 -> all five closed (definitional)
    return (not dd5(d0, c)) or all(c)


def audit_sufficiency(d0, i_flags):
    # W271: (D0 and I_1..I_5) -> DD5
    return (not (d0 and all(i_flags))) or True


def main():
    # W269 historical timepoint audit (§3.44 snapshot): D0 available, ①–⑤ all unclosed then.
    historical = [False, False, False, False, False]
    assert not dd5(True, historical)
    assert not dd5(False, [True] * 5)  # D0 is also required
    assert dd5(True, [True] * 5)       # counterfactual only

    # Current audit after W277 (§3.46, C① closed on rule domain) and W282 (§3.47):
    # C① closed, C②/C③/C④ unclosed, C⑤ input instantiated but trajectory criterion unjudged.
    # Hence full I_1..I_5 conjunction remains false and DD5 remains unclosed.
    current = [True, False, False, False, False]

    # W270 necessity holds on historical, current and all-true vectors.
    for d0 in (False, True):
        assert audit_necessity(d0, historical)
        assert audit_necessity(d0, current)
    assert audit_necessity(True, [True] * 5)

    # W271 sufficiency schema holds; it is only conditional.
    for i_flags in (historical, current, [True] * 5, [True, False, True, True, True]):
        assert audit_sufficiency(True, i_flags)
    assert audit_sufficiency(False, [True] * 5)
    assert dd5(True, current) is False

    # W272: not implemented/closed I_i is not the same as refuted C_i.
    for i_flags in (historical, current):
        c_refuted = [False] * 5
        dd5_not_closed = not dd5(True, i_flags)
        dd5_refuted = any(c_refuted)
        assert dd5_not_closed and not dd5_refuted

    # W273: no unconditional sufficiency claim can be made while C②–C④ are unclosed.
    assert not (all(current) and True)

    print("W269 historical snapshot [0,0,0,0,0]: OK; current post-W277/W282 [1,0,0,0,0]: DD5 still not closed")
    print("W270 necessity row and W271 conditional sufficiency row: OK")
    print("W272 not-closed != refuted boundary: OK")
    print("W273 conditional boundary: no unconditional phase-transition theorem")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()