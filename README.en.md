# CQM · Coupling Constant Quantum Mechanics

**A grand-unified framework built on a quantized coupling constant**

**Language**: English | [简体中文](README.md) ｜ **Status**: research framework (core algebra rigorous; emergence chain and key gaps open)

> **Usage notice**: Copyright (C) 2026 ruster. This repository is released under [GPL-3.0](LICENSE): anyone may freely read, research, obtain, modify, reproduce, publish, and cite it without applying for permission or contacting the author; derivative works must likewise be released under GPL-3.0. Apart from the GPL-3.0 conditions, the only intellectual requirement is to uphold [historical materialism (dialectics)](#5-philosophical-foundation-historical-materialism). **Historical tracing is the only fact and basis.**

> **Translation note**: This is an English translation of the Chinese [`README.md`](README.md), intended for international readers. The Chinese README is the authoritative source; if the two versions differ, the Chinese text prevails. Numerical values, gap identifiers and statuses, and formal claims are quoted from the Chinese source; this translation neither adds nor upgrades any claim.

[![Lean 4](https://img.shields.io/badge/Lean-4.29.1-6f42c1)](https://github.com/Qp1117b/Coupling-Constant-Quantum-Mechanics/tree/main/10%20%E6%8E%A2%E7%B4%A2/%E8%B6%85%E5%AF%BC%E7%AC%AC%E4%B8%80%E6%80%A7%E7%A0%94%E7%A9%B6/05_Lean%E9%AA%8C%E8%AF%81)
[![Docs](https://img.shields.io/badge/docs-49%2B%20articles-blue)](https://github.com/Qp1117b/Coupling-Constant-Quantum-Mechanics/blob/main/%E4%B8%93%E9%A2%98%E6%A1%A3%E6%A1%88.md)
[![Status](https://img.shields.io/badge/status-research%20framework-orange)](#6-rigour-gaps-and-testability)
[![Language](https://img.shields.io/badge/language-English-red)](#keywords)
[![License](https://img.shields.io/badge/license-GPL--3.0-blue)](https://github.com/Qp1117b/Coupling-Constant-Quantum-Mechanics/blob/main/LICENSE)

## Authors and Contributors

<table>
  <tr>
    <td align="center" width="110">
      <a href="https://github.com/Qp1117b"><img src="https://github.com/Qp1117b.png" width="44" alt="ruster"></a><br>
      <sub><b>ruster</b> (Qp1117b)</sub><br>
      <sub>Theory proposal · derivations · review</sub>
    </td>
    <td align="center" width="110">
      <img src="https://raw.githubusercontent.com/Qp1117b/Coupling-Constant-Quantum-Mechanics/main/%E5%BD%92%E6%A1%A3/assets/contributors/deepseek.png" width="44" alt="DeepSeek"><br>
      <sub><b>DeepSeek</b></sub><br>
      <sub>Document organization · verification · formalization</sub>
    </td>
    <td align="center" width="110">
      <img src="https://raw.githubusercontent.com/Qp1117b/Coupling-Constant-Quantum-Mechanics/main/%E5%BD%92%E6%A1%A3/assets/contributors/steve.png" width="44" alt="Anonymous contributor"><br>
      <sub><b>Anonymous</b></sub><br>
      <sub>Theoretical contributions</sub>
    </td>
  </tr>
</table>

> **In one sentence**: CQM replaces just one conjugate pair — $(\hat x,\hat p)$ becomes $(\hat u,\hat p_u)$. Here $\hat u=\ln\hat r$ is the logarithmic coupling constant, and $\hat p_u=\hat v_\tau/☯$ is the momentum conjugate to the proper-time flow. Spacetime, gauge interactions, Standard-Model parameters, and superconducting transitions are all read as consequences of this algebra unfolding on the **primordial entity ($A_4$ regular 4-simplex; called the pre-nucleon body in earlier documents)** and taking shape as classical structures at the **confinement boundary**.

> **Reading note (honest disclaimer)**: This is a research framework in progress, not a completed theory accepted by the mainstream community. "Rigorous" here means **proved within the framework**; numerical agreement with experiment is a **post-hoc numerical check awaiting independent reproduction**. In standard physics, the fine-structure constant and Newton's gravitational constant remain experimental parameters or fundamental inputs.

## Abstract

**CQM** is a research framework for a *grand-unified* description of physics built on a single substitution: quantize the coupling constant itself. Instead of the position–momentum pair, CQM takes the logarithmic coupling $\hat u=\ln\hat r$ and the proper-time-flow momentum $\hat p_u=\hat v_\tau/☯$ as canonical conjugates, with $[\hat u,\hat p_u]=i$. The framework is constructed on causal sets, relational quantum mechanics, and loop quantum gravity, but repositions their ontology: spacetime, gauge interactions, Standard-Model parameters, and superconductivity are treated as emergent consequences of this algebra at the confinement boundary.

The programme is organized around five connected theoretical lines: (1) proper-time–coupling noncommutativity, $\Delta u\,\Delta v_\tau\ge ☯/2$; (2) distributed noncommutativity, $[\hat u_G,v_\tau^{(i)}]=i☯/N$, which supplies an algebraic origin for non-Markovianity; (3) a difference–memory-kernel theory of superconductivity with a 27-ring genesis chain; (4) dimensional genesis, in which time is the first dimension and $K_L$, $K_M=G_N^{-1}$ are implementation constants; and (5) automorphic/Langlands stratification, $\mathrm{GL}(5)\to\mathrm{SU}(5)\Rightarrow U(1)\times SU(2)\times SU(3)$, where GRH is the real-spectrum condition at the fixed $\mathrm{GL}(5)$ level.

Its philosophical foundation is historical materialism: matter is primary, symmetry is an organizational constraint rather than a prior form, and mathematical structure is a fossil of material self-organization. This foundation is an ontological positioning, not a physical proof.

**Status**: the core algebra is proved within the framework; the emergence chain and key gaps (C, G2–G8, G9–G22, N1–N4) remain open. Numerical agreements (e.g. $G_N$ at the ppm level, $\alpha^{-1}$ via $A_4$ invariants) are **post-hoc numerical checks awaiting independent reproduction**, not accepted first-principles derivations. The Riemann-hypothesis document is a roadmap, not a proof.

---

## Contents

1. [What Is CQM?](#1-what-is-cqm)
2. [First-Principles Layer: Quantum-Gravity Genesis, Postulates, and Difference Dynamics](#2-first-principles-layer-quantum-gravity-genesis-postulates-and-difference-dynamics)
3. [The Genesis Chain: From Prime Self-Organization to the Standard Model](#3-the-genesis-chain-from-prime-self-organization-to-the-standard-model)
4. [Key Research Lines](#4-key-research-lines)
5. [Philosophical Foundation: Historical Materialism](#5-philosophical-foundation-historical-materialism)
6. [Rigour, Gaps, and Testability](#6-rigour-gaps-and-testability)
7. [Formalization and Verification](#7-formalization-and-verification)
8. [Repository Structure](#8-repository-structure)
9. [Reading Paths](#9-reading-paths)
10. [Citation](#10-citation)
11. [Participation and Feedback](#11-participation-and-feedback)

---

## 1. What Is CQM?

**Coupling Constant Quantum Mechanics** (CQM) is a grand-unified research framework that starts from a quantized coupling constant. It is built directly on three theories, but performs a fundamental ontological reconstruction:

| Theoretical basis | Tool provided | Implementation in CQM |
|:---|:---|:---|
| **Causal sets** | Noncommutative geometry, discrete dynamics, sprinkling measure | Noncommuting interior $[x^\mu,x^\nu]\neq0$, $e^{-u}du$ sprinkling, discrete Cartan-equation evolution |
| **Relational quantum mechanics** (RQM) | Relational reality, gravitational causal decoherence | The electron is read as the $n=1$ case of the first-order coupling constant $\alpha$; a Cooper pair as the $4\alpha$ case. Properties are realized in the coupling-constant–electron pairing relation (relational reality, without abolishing the substrate); pairing is a transition $\alpha\to n^2\alpha$, not two electrons merging into an entity. The framework also gives two-way interference → one-way causality, the Lindblad equation, and the $\lambda_c$ threshold |
| **Loop quantum gravity** (LQG) | Regge–GR connection, network theory, spin foams | 4-simplex Regge skeleton, edge–face incidence matrix $E$, $A_4^{++}$ Weyl-group cycles (tessellation $\{5,4\}$) |

**Reading boundary**: these three rows list the **tools CQM inherits** from the three theories, not their ontological commitments. In CQM, causal sets are demoted from ontology to a property of matter ([Integrated Theory](01%20核心理论/CQM_核心_集成理论.md) §1.4); RQM supplies only a relational interpretation; LQG supplies only a discrete geometric skeleton. Their positions in CQM are reassigned by the quantization of the coupling constant and must not be read as the original claims of those theories.

The key difference is this: **CQM does not quantize a field, nor spacetime itself, but the coupling constant itself**. Spacetime, gauge groups, Standard-Model parameters, and superconducting transitions are therefore no longer independent inputs; they are different faces of the same algebra unfolding on the **primordial-entity $A_4$ geometry** and taking shape as classical structures at the **confinement boundary**.

**Scope**: the Fermi–hadron scale of physical systems — inside a single proton/neutron (L1, confinement interior) and at its boundary (L2, confinement boundary). Many-body physics at nuclear/atomic scales, chemical bonds at molecular scales, and large-scale structure at cosmological scales are **not yet settled**; they are constrained only by the material conditions of the proton reproduction loop. CQM is therefore not a "completed theory of everything" but a genetic blueprint anchored at the hadron scale. "Theory of everything" is not read as "computing everything": a theory of everything is of everything because it reflects matter's self-organization; the world is open, laws can be added through self-organization, and a theory can advance only within the range in which its elements and links manifest.

**What "grand unification" means here**: it means that the coupling constant, spacetime, gauge groups, and phase transitions share one origin in a quantized coupling constant and the GL(5) hierarchy. It is **not** a revival of the minimal SU(5) proton-decay model of the 1970s. CQM's SU(5) is the **undifferentiated-layer locked structure / genetic unit** of the primordial-entity body, and the Standard-Model gauge group $U(1)\times SU(2)\times SU(3)$ is output by "gauge recombination". The minimal SU(5) grand-unified **model** has been excluded by Super-Kamiokande's proton-lifetime limit; CQM's recombination reading is compatible with baryon-number conservation (the proton does not decay), but it runs counter to the motivation of mainstream grand unification. This distinction must be read alongside the experimental facts (see [Gauge-Recombination Superconductivity](04%20前沿研究/CQM_前沿研究_规范重组超导与SU5五重态内禀时间.md) §7.3).

---

## 2. First-Principles Layer: Quantum-Gravity Genesis, Postulates, and Difference Dynamics

CQM's first-principles basis has three layers, and their order cannot be reversed:

| Layer | File | Role |
|:---|:---|:---|
| Quantum-gravity genesis | `00 第一性研究/00_量子引力发生学（公设的前提）.md` | Premise: the eighteen-stage order of matter primacy, prime self-organization, the primordial entity, pre-baryons, and the confinement boundary |
| Postulates 01–04 | `00 第一性研究/` | Interfaces: four postulates that reconnect the genesis chain after it has been truncated |
| Difference dynamics | `00 第一性研究/01_差异动力学（统一相变链条）.md` | Dynamical layer: the traceable chain differentiation → expansion → averaging → crisis → phase transition |

The postulates are not a starting point but interfaces. Treating the postulates as the starting point and genesis as a corollary reads the concealed ontological structure backwards.

### 2.1 The Five-Step Chain

$$
X\ \text{differentiation}\ \to\ N\ \text{expansion}\ \to\ X\ \text{averaging}\ \to\ S\ \text{crisis}\ \to\ F\ \text{phase transition}
$$

| Link | Content | Mathematical form |
| :------ | :------------------- | :--- |
| $X$ differentiation | Nodes carry an attribute $X$; $X$ differs between nodes | Value domain $\mathcal X$ and a metric |
| Transfer | $X$ is transferred along edges multiplicatively | $r_{ij}=1-\delta_{ij}/b_{ij}$, $\lambda_{ij}=-\ln r_{ij}$ |
| $X$ averaging | Differences are smoothed out | $\dot{\mathcal D}=\mathcal B+\frac{\dot M_t}{M_t}(\mathcal D_{\rm new}-\mathcal D)$, $\mathcal D=2\operatorname{Var}_N$ |
| $N$ expansion | New unaveraged nodes and loops resist averaging | Loop rank $\beta_1=\lvert E\rvert-\lvert V\rvert+c$, $\dot\beta_1>0$ |
| $S$ crisis | Expansion fails and the difference growth rate turns negative | $\dot\beta_1\to0$ and $g_X<0$ |
| $F$ phase transition | After the critical point, a new form is taken | Spectral condition (GRH type) |

Resistance to averaging depends on **new nodes entering feedback** (joining closed loops), not on the number of nodes itself: trees and one-dimensional chains have a $\beta_1$ that does not grow with size, so new nodes cannot join new loops and a crisis is inevitable; in two dimensions and above, $\beta_1/V\to$ constant, so resistance can continue. Whether expansion fails is determined by the fraction of new nodes entering feedback (the graph-theoretic measure $\dot\beta_1$), not by $N$.

Feedback is a topological quantity: it is defined only on closed loops, and its strength is given by the cycle rank, the loop-length distribution, and the holonomy spectrum. All three quantities are $S_n$ permutation invariants.

### 2.2 Algebraic Entry: Replacing Just One Conjugate Pair

Standard quantum mechanics uses position and momentum as its conjugate pair. CQM replaces it with:

$$
(\hat x,\ \hat p)\ \longrightarrow\ (\hat u,\ \hat p_u),\qquad
\hat u=\ln\hat r,\quad \hat p_u=\frac{\hat v_\tau}{☯},\quad [\hat u,\hat p_u]=i .
$$

Here $\hat u=\ln\hat r$ is the logarithmic coupling constant, $\hat v_\tau=d\tau/dt$ is the proper-time flow, and $☯=\left.\frac{d}{ds}\ln\xi(s)\right\vert_{s=1}\approx0.02309570897$ is the phase quantum.

Two basic relations follow:

$$
\Delta u\cdot\Delta v_\tau\ \ge\ \frac{☯}{2},
\qquad
\Delta u_G\cdot\Delta v_\tau^{(i)}\ \ge\ \frac{☯}{2N}.
$$

Coupling strength and the flow of time are conjugate quantities: the more precisely one is measured, the less certain the other becomes. Time is not an external parameter but the conjugate face of the coupling structure.

This step rewrites "why does the constant take this value?" from an **input problem** into a **spectral problem**: if the coupling constant is quantized, its allowed values should be given by the eigenvalues of some spectral operator, not filled in by hand from experiment.

### 2.3 Four Instances

| Instance | $X$ | $N$ | $S$ | $F$ | Readiness |
|:---|:---|:---|:---|:---|:---|
| Superconductivity | Proper-time flow | Lattice | Physical field domain | Superconductivity | Three of four missing ($T_c$ not yet derived) |
| Spacetime | $v_\tau$ | Primordial entity | Physical field domain | Spacetime | Two of four missing ($E_4^{\rm lock}$ candidate) |
| Society | Profit rate | Departments | Society | Communism | Isomorphism only |
| Large language model | Word vectors | Parameters | Model | AGI | Analogy only |

Superconductivity and spacetime share $X$ and $S$; they are two segments of the same dynamics and do not independently validate each other. The "four instances" are actually "two segments of one physical chain + two structural isomorphisms".

---

## 3. The Genesis Chain: From Prime Self-Organization to the Standard Model

CQM's ontological skeleton can be compressed into one chain:

$$
\text{matter (primary)}
\to \text{prime self-organization}
\to \text{primordial-entity self-organization ($A_4$ regular 4-simplex)}
\to \text{pre-baryon differentiation (pre-neutron/pre-proton)}
\to \text{confinement boundary (body interface)}
\to \mathrm{GL}(5)\ \text{potential pre-existence}
\to \mathrm{SU}(5)\ \text{undifferentiated layer}
\Rightarrow U(1)\times SU(2)\times SU(3)
$$

| Step | Content | Ontological status |
|:---|:---|:---|
| Matter | Primary, uncreatable | L0 axiom |
| Prime self-organization | Primes are the most primitive generators of matter's self-organization | Intra-simplex organization of time and space |
| Primordial-entity self-organization | Matter organizes into a finite body on the 10 edges of $A_4$; **the body geometry is the regular 4-simplex $A_4$**; the confinement boundary stabilizes simultaneously as its interface | Intra-simplex organization of time and space → body |
| Pre-baryon differentiation | Pre-neutrons/pre-protons differentiate on the primordial-entity vacuum structure; pre-baryons inherit the internal $A_4$ organization | Body → material carrier |
| Confinement boundary | The interface of the primordial-entity body: noncommutative inside, commutative outside; $A_4$ becomes commutative at the interface and forms a classical boundary structure; pre-baryons inherit this interface | Boundary |
| $\mathrm{GL}(5)$ potential | Galois representations/automorphic forms as possibilities, prior to physical existence | Arithmetic potential |
| $\mathrm{SU}(5)$ undifferentiated layer | The $\mathrm{GL}(5)$ automorphic spectrum is locked by compactification into the first stable configuration; $A_4 = \mathrm{Cartan}(\mathrm{SU}(5))$ is the **geometry of the primordial-entity body** (inherited by pre-baryons), not a structure generated by the confinement boundary | Undifferentiated-layer locking |
| Emergence of the strong force | Gauge recombination realizes the Standard-Model gauge group such as $\mathrm{SU}(3)$ color; the primordial entity, pre-baryons, and $A_4$ geometry come first, the strong force later | Physical reality |
| Gauge recombination | $p$-adic large/small coupling hierarchy differentiation (Cartan-matrix differentiation, driven by neutron defects) outputs the Standard-Model gauge group | Physical reality |

**The complete eighteen-stage order**: the table above is a compressed form of the chain. For the eighteen-stage skeleton — including pre-gravity, noncommutativity and the speed of light, quantum gravity, spacetime and SR, the primordial-entity vacuum structure and pre-baryons, inertia–mass, GR and $G_N$, and the gauge sector and baryons — with the first-principles basis, rigour status, and gap register of each stage, see [`00 第一性研究/00_量子引力发生学（公设的前提）.md`](00%20第一性研究/00_量子引力发生学（公设的前提）.md). Genesis is the premise of the postulates (not a postulate), and Postulates 01–04 all come after it; that file serves only as an order index and does not replace the mechanism content of the individual documents.

**Why GL(5)**: $\mathrm{SU}(5)$ is the smallest simple group containing the Standard Model, and $\operatorname{rank}\mathrm{SU}(5)=4=\operatorname{rank}(U(1)\times SU(2)\times SU(3))$. Physical systems are therefore fixed at the GL(5) level; $n>5$ is not excluded, but GL(5) dominates the physical spectrum.

**The compactification operator is a transducer**: noncompact $\mathrm{GL}(5)$ is "potential", compact $\mathrm{SU}(5)$ is "reality", and compactification (the compactification operator) is the mechanism by which potential becomes reality. **The unified undifferentiated layer comes first; the gauge group realized by recombination comes later.**

**Interface with the Riemann hypothesis**: the real-spectrum condition at the fixed GL(5) level is the **generalized Riemann hypothesis (GRH)**; the Riemann hypothesis (RH) is its special case at the GL(1) electromagnetic-factor layer. This is CQM's deepest mathematical interface and also its clearest open gap — it is a **roadmap**, not a completed proof.

---

## 4. Key Research Lines

The following eight lines form CQM's skeleton: the first five are the theoretical trunk, and the last three are the interfaces to gravity, constants, and measurement. Each line states "what it is / intuition / rigour status" and points to the authoritative document.

### 4.1 Proper-Time Flow and Coupling-Constant Noncommutativity

**What it is**: a direct corollary of $[\hat u,\hat p_u]=i$ is $\Delta u\cdot\Delta v_\tau\ge ☯/2$. The coupling constant and the proper-time flow are conjugate and cannot both be determined precisely.

**Intuition**: at the confinement boundary, "how strong the coupling is" and "how fast time flows" are not two independent facts but two sides of the same coin. The more precisely you fix the coupling, the fuzzier the time flow becomes, and vice versa.

**Why it matters**: this relation is the seed of all later constructions — the node-to-node proper-time-flow differences in the superconductivity chain, the distributed version in DNR, and the historical integral of the memory kernel all grow from it. It is also CQM's answer to "why time is time": time is the beat of synchronization, not a prior background parameter.

**Status**: rigorous algebra; physical interpretation as the framework's foundation. → [Integrated Theory](01%20核心理论/CQM_核心_集成理论.md) §3

### 4.2 Distributed Noncommutativity (DNR)

**What it is**: the single-node construction is generalized to $N$ nodes. The global logarithmic coupling is the arithmetic mean of the node logarithmic couplings (equivalent to the geometric mean of coupling strengths), $\hat u_G=\frac1N\sum_i\hat u_i$; it then fails to commute pointwise with the proper-time flow of **each node**:

$$
[\hat u_G,\ v_\tau^{(i)}]=\frac{i☯}{N},
\qquad
\Delta u_G\cdot\Delta v_\tau^{(i)}\ \ge\ \frac{☯}{2N}.
$$

The sum form $[\hat u_G,\sum_i v_\tau^{(i)}]=i☯$ requires extra assumptions (collective momentum as an arithmetic sum, strictly diagonal inter-node commutators) and is a **corollary**, not the definition of DNR. At $N=1$ it reduces to the single-node Heisenberg pair.

**Intuition**: no "simultaneity slice" can read out both the global coupling and every node's time flow at once. Single-point observation necessarily loses joint information across nodes — **non-Markovianity therefore has an algebraic origin, not merely a dynamical explanation such as "environmental memory"**.

**Computable criterion**: the threshold $\ell_*$ is the correlation length of the joint covariance, not a fitting parameter; the criterion is the response difference $R_{\rm DNR}$ for "same slice, different covariance", not "whether the dynamics can be made Markovian". In the common-bath case the kernel is proportional to $(\sum_i c_i)^2$, and the memory weight grows as $N^2$ rather than $N$.

**Status**: constructive hypothesis, E4 to be derived. → [Distributed Noncommutativity and Non-Markovianity](04%20前沿研究/CQM_前沿研究_分布式不对易关系与非马尔可夫性.md)

### 4.3 Difference–Memory-Kernel Superconductivity

**What it is**: superconductivity does not start from "how electrons pair" but from "how matter maintains itself". The theory is organized by a **27-ring genesis** (the eight-link structure is a skeleton projection):

$$
[\hat X,\hat P]=i\hbar
\to \text{phonons}
\to \text{lattice deficit angles}
\to \text{deficit-angle fluctuations}
\to \text{proper-time flow}
\to \text{global coupling (DNR)}
\to \text{variance/decoherence}
\to \text{memory kernel }K(t)
\to \text{memory-kernel integral}.
$$

**The core object is "difference"**: $C_{ij}=[\hat u_i,\hat v_{\tau,j}]/(i☯)=f(\varepsilon_i-\varepsilon_j)$ — the difference between nodes is given by the **deficit-angle difference** of the edge connecting them. The fluctuation variance of the difference gives local pairing ($T^*$); percolation gives only the global connected domain and the stiffness multiplier and **does not independently trigger the phase transition** (M8); loop holonomy and bond stiffness give the global phase stiffness ($T_{\rm BKT}$/$T_\theta$, two stiffness scales, BKT and $\theta$). **The pseudogap = anchor pre-formation**, not an intermediate state in which "pairing has occurred but phase coherence has not connected".

**Memory kernel**: $K(t)$ is the way differences are organized in the time domain. In the superconducting state, under the **single-plateau condition** (all pairs $c_{ij}=0$), it takes the prime form $K(t)=e^{-t/2}\bigl(\psi(e^{t})-e^{t}\bigr)$, which is the same object as the explicit formula in another writing; "collinear zeros ⟺ memory does not disperse" is a stability criterion, **not** a $T_c$ criterion.

**Boundary (must be read together)**: the phase-transition condition and $T_c$ are **not yet derived; temporarily undetermined**; the framework does not claim "BCS has been derived from the CQM postulates"; the reduction to the BCS $T_c$ expression in the uniform, weakly coupled, single-band $s$-wave limit is a **conditional proposition**, not a proof. Gaps G9–G22 are open.

**Status**: conditionally rigorous/construction. → [Core Theory of Superconductivity](06%20超导/CQM_超导核心理论.md) §0, [Materials and Interfaces Volume](06%20超导/CQM_超导核心理论_材料与界面卷.md)

### 4.4 Dimensional Genesis

**What it is**: CQM does not treat length, mass, and time as a given stage; it asks "where do dimensions come from?" The answer is a compressed chain:

$$
\text{dimensionless}
\xrightarrow{K_T}\ \text{time }T
\xrightarrow{K_L}\ \text{length }L
\xrightarrow{K_M=G_N^{-1}}\ \text{mass }M
\xrightarrow{K_Q}\ \text{charge }Q\ \cdots
$$

- **The first dimension is time $T$**, not length or mass; proper time comes from event counting (a dimensionless pure number), and the count acquires the time dimension through $K_T$;
- $K_L$ is the **confinement mapping constant** ($r_{\text{coupling}}\cdot K_L=r_{\text{phys}}$, dimensionless coupling shell → fm); its value is undetermined;
- $K_M=G_N^{-1}$; $c$ is the speed of the spacetime synchronization front and **does not carry dimensional conversion**;
- Electromagnetism uses Gaussian units, so charge is not an independent dimension; SI is used only as a translation reference.

**Intuition**: each time a dimension is compressed away, a more fundamental characteristic constant appears. Dimensions are not "a list of attributes" but **the way attributes are realized**; the characteristic constant is the cost of that realization.

**Why natural units are criticized**: setting $c=\hbar=1$ hides constants in the definitions of units, which amounts to canceling the question "how are dimensions generated?". CQM regards this as a kind of reductionist tyranny — it makes formulas shorter but makes genesis invisible.

**Status**: framework; the numerical value of $K_T$ is unknown, $K_L$ is undetermined. → [Dimensions and Group Theory](01%20核心理论/CQM_核心_量纲与群论.md) §I, §VI, §VII

### 4.5 Automorphic Forms, Langlands Stratification, and the Riemann Hypothesis

**What it is**: CQM reads automorphic forms as **structural fossils left by matter's self-organization**, not as independently existing Platonic objects. The genesis chain is:

$$
\text{primes are the source}
\to \mathrm{GL}(5)\ \text{is the resonant cavity}
\to \mathrm{GRH}\ \text{is the real-spectrum condition}
\to \text{the compactification operator is a transducer}
\to \text{the physical gauge group is the output}.
$$

**Technical role of automorphic forms**: they satisfy the covariance law $f(\gamma x)=j(\gamma,x)f(x)$; once the Hecke eigenvalues are given, uniqueness follows from the strong multiplicity-one theorem. $A_4=\mathrm{Cartan}(\mathrm{SU}(5))$ (the regular 4-simplex) gives the shells $s,p,d,f$ and $Z_{\max}=118$. The automorphic factor has **five identities** — analytic (automorphy), geometric (connection/holonomy), cohomological (cocycle), dimensional (dimension factor), and compactification bridge (local conformal ↔ global modular symmetry).

**Why it is connected to the Riemann hypothesis**: the real-spectrum condition at the fixed $\mathrm{GL}(5)$ level is GRH; the zero spectrum of $\zeta$ is used directly at the GL(1) electromagnetic-factor layer. $\hat H=\hat D^2+1/4$ is a Pólya operator in spectral type; CQM's hallmark is not "finding the zeros" but **giving this operator a physical casting origin** (compactification conditions/decoherence), thereby avoiding the fitting loop of the Hilbert–Pólya construction.

**Honest boundary**: the RH document is a **proof roadmap**, not a proof. Its structure is "3 known + 2 to be derived + physical existence"; the length half of to-be-derived item 1 (boundary conditions) has been inverted from Riemann–von Mangoldt, while the phase half remains unsolved. $\alpha^{-1}=16384\pi/375$ is a heuristic approximation (deviation about 0.162%); the Wyler formula gives agreement with CODATA at the 0.61 ppm level, but that is a **post-hoc numerical check awaiting independent reproduction**, not independent precision evidence.

**Status**: framework/to be derived; GRH unproved. → [Langlands Stratification Resonance and the Phase Quantum](01%20核心理论/CQM_核心_朗兰兹分层共振与相变量子.md), [A Proof Strategy for the Riemann Hypothesis](04%20前沿研究/CQM_前沿研究_黎曼猜想证明思路.md), [Phase-Transition Arc and Automorphic-Form Synchronization](04%20前沿研究/CQM_前沿研究_相变弧线与自守形式同步.md), [The Dual Identity of the Phase Quantum](04%20前沿研究/CQM_前沿研究_相变量子的双重身份.md)

### 4.6 Two Kinds of Gravity: GR and FG

**What it is**: CQM's central claim is that "gravity is not a force but the causal condition of matter's self-organization". It differentiates according to the depth and breadth of causal structure, and **genetically FG precedes GR**:

| Level | Ontological status | Mathematical structure | Characteristic |
|:---|:---|:---|:---|
| **Intra-simplex organization of time and space** | Prior to gravity | Spectrum correlated with Riemann zeros through GL(5) compactification projection | Matter in the state of intra-simplex organization of time and space |
| **FG** | Depth direction (**first**) | Connection $\mathcal A_{\rm FG}$ on the principal bundle $P(M,G)$ | Nontrivial causal network, retaining deficit-angle fluctuations and proper-time-flow degrees of freedom, **not limited by $G_N$**, scale $O(1)$ |
| **GR** | Breadth direction (**later**) | Pseudo-Riemannian manifold | Trivial causal network = spacetime, the continuous limit and average of FG, limited by $G_N$ |

**What FG is**: fine gravity is the causal condition in the depth direction, a causal restriction/decoherence field on a principal bundle; it does not manifest as geometric attraction. **One connection generates two curvatures**: the base-space Regge deficit angle $\varepsilon$ + the associated-bundle curvature $F=d\mathcal A+\mathcal A\wedge\mathcal A$. It has different realizations at different levels of material organization: electrons, elements, molecules, unit cells, and so on.

**GR is given by two chains from FG**: first, the Regge continuum limit of the static deficit angle $\delta_f^{(0)}$ gives the Einstein tensor; second, the average of zero-point proper-time-flow fluctuations gives $G$ and the energy–momentum tensor. The mean enters $g_{00}$, the variance remains in FG. Thus **GR is the averaged result of FG, not FG's structural substrate**.

**CQM does not set up a separate "quantum gravity" layer parallel to FG**: the dimensionless uncertainty relation, proper-time-flow fluctuations, deficit-angle quantum fluctuations, and the action of the compactification operator are the content of FG — **FG is a form of quantum gravity (a phonon-correlation form)**.

**Status**: framework; N1–N4 open. → [Ontological Premises of Gravity](01%20核心理论/CQM_核心_引力存在论前提.md), [FG Core Theory](07%20精细引力（FG）/FG_核心理论.md), [FG Fiber-Bundle Theory](07%20精细引力（FG）/FG_纤维丛理论.md)

### 4.7 Constants: $\alpha$ and $G_N$

$G_N$ is given by the locked layer of the spacetime instance. The derivation has four steps:

1. **Transfer is logarithmic**: $r_{ij}=v_{\tau,i}/v_{\tau,j}$, $\lambda_{ij}=-\ln r_{ij}\simeq(\varepsilon_i-\varepsilon_j)/(4\pi)$.

2. **$☯$ is the spectral sum of mode responses**: each phonon mode is treated as a damped harmonic oscillator with response $1/(\gamma_n^2+\tfrac14)$; the sum is

$$
☯=\sum_{n\ge1}\frac{1}{\gamma_n^2+\tfrac14}=1+\frac{\gamma_E}{2}-\frac12\ln4\pi=0.02309570897\ldots
$$

3. **Two-way closed-loop transmittance**: the topological charge is 2,

$$
e^{-2/☯}=2.4647\times10^{-38}.
$$

4. **Multiply by the dimensional anchor and prefactors**:

$$
G_N=\frac{\hbar c}{m_p^2}\cdot I\cdot\lambda_c\cdot ☯^2\cdot\mathfrak c_1\cdot
(1+☯)\left(1+\frac{☯}{30}\right)\cdot e^{-2/☯}.
$$

$(1+☯)(1+\frac{☯}{30})$ is identically $1+\kappa ☯$, with $\kappa=(31+☯)/30$. Splitting it into two factors makes the first-order correction and the $1/30$ sub-correction separately traceable.

| Parameter | Symbol | Value | Source/status |
|:---|:---:|:---:|:---|
| Phase quantum | $☯$ | $0.02309570897$ | $\frac{d}{ds}\ln\xi(s)\big\vert_{s=1}$; also the spectral sum of mode responses (rigorous identity) |
| First coupling level | $\mathfrak c_1$ | $200.04045483$ | $1/4+\gamma_1^2$; the exact equality for $n=1$ is a constructive match |
| Mathieu critical value | $\lambda_c$ | $1.316022911$ | Unique root of the critical equation (in-framework construction) |
| Dynkin index ratio | $I$ | $5/3$ | $\mathrm{SU}(5)$ group theory |
| Spectral correction | $\kappa$ | $(31+☯)/30$ | Construction; $30$ to be given by $A_4$ combinatorial data |
| $G_N$ (formula value) | | $6.708811657\times10^{-39}\ \mathrm{GeV}^{-2}$ | **Post-hoc numerical check, awaiting independent reproduction** |
| $G_N$ (SI) | | $6.6742810\times10^{-11}\ \mathrm{m^3\,kg^{-1}\,s^{-2}}$ | Deviation from CODATA $-2.85$ ppm (experimental uncertainty $22.5$ ppm); **post-hoc numerical check, awaiting independent reproduction** |
| $\alpha^{-1}_{\mathrm{SU}(5)}$ | | $16384\pi/375\approx137.2583$ | Heuristic approximation, deviation about 0.162% |
| $\alpha^{-1}_{\mathrm{Wyler}}$ | | $\frac{16}{9}\pi^{11/4}(5!)^{1/4}\approx137.0361$ | Wyler constant; $A_4$ group-theoretic invariant; 0.61 ppm; **post-hoc numerical check, awaiting independent reproduction** |

**Rigour ledger**: the exponent (37.6 orders of magnitude) comes from mode responses and topological charge 2; $\hbar c/m_p^2$ is the only dimensional anchor; the prefactors are construction. The gaps are concentrated in the response function, the topological charge, and the product structure, not in the numerical layer.

**How to read this table**: $☯$ and $\mathfrak c_1$ are mathematical quantities defined by the $\xi$ function; the ppm-level agreement of $G_N$ is an in-framework numerical check, not an independent first-principles derivation accepted by mainstream physics. Numerical agreement is not treated as evidence that the theory is proved.

→ [Possible Formula for G_N](03%20引力与退相干/CQM_引力_GN可能公式.md), [First-Principles Derivation of G_N (Spacetime Difference Dynamics)](04%20前沿研究/CQM_前沿研究_GN第一性推导_公理化证明稿.md), [Wyler Constant](04%20前沿研究/Wyler常数_A4群论分解.md)

### 4.8 Decoherence, Measurement, and Relational Realism

**What it is**: the gravitational-causal-restriction-field decoherence theory redefines decoherence as "the truncation of the classical wavefunction of non-ontic particles by the proton's collective gravitational causal-restriction structure", and gives the causal truncation inequality:

$$
\Delta\tau\ \ge\ \tau_{\rm res}=\frac{\hbar}{Mc^2}.
$$

The four-layer structure is **truncation → compatibility → possibility space → uniqueness**.

**Key distinction**: decoherence solves **uniqueness** (compressing the possibility space to a single branch) but not **determinacy**; determinacy is locked by reproduction. Global evolution remains unitary, while the local description at a subsystem boundary is non-unitary (**conditional unitarity**). Hence neither collapse nor many worlds is needed.

**Bell inequality**: it is still violated as an experimental fact; what changes is the ontological interpretation — properties are supervenient and relationally manifested, and the place of hidden variables is occupied by causal structure rather than pre-existing values. CQM does not propose a new local hidden-variable model, nor does it offer new experimental predictions.

**Status**: framework + constructive hypothesis; the rigorous treatment of the uniqueness problem (the conjecture that the closed compatible subspace is one-dimensional) remains open. → [Gravitational Causal Field](03%20引力与退相干/CQM_退相干_引力因果场.md), [Cross-Level Deep Coupling and the Uniqueness Problem](03%20引力与退相干/CQM_退相干_跨层级深耦合与唯一性难题.md), [Relational Realism and Symmetry Recombination](04%20前沿研究/CQM_前沿研究_关系性实在论与对称性重组.md)

### 4.9 Neutron-Lifetime Bottle–Beam Difference: A Candidate Explanation from Closed vs. Open Chains

**Problem**: the bottle method gives a neutron lifetime of about $877.75$ s, the beam method about $888.0$ s, a difference of about $1.1\%$. Why should the same neutron have a different lifetime when measured differently?

**One-sentence mechanism**: the bottle is a **closed loop**, the beam is an **open channel**. A closed chain requires its phase to close end-to-end, so the flow-rate difference is "bookkept" and locked; an open chain has no closure condition, so the flow-rate difference is free. The difference comes from the **type of proper-time-flow transfer**, not from the bottle's material, size, or phonon spectrum.

**The chain (three steps)**:

1. **Closed-chain bookkeeping**: the boundary edge of the 4-simplex gives a non-closing angle
   $$
   \mathcal H=2\pi-3\arccos(1/4)=2.328837.
   $$
   Per loop, the non-closing phase fraction is $\mathcal H/(2\pi)$.
2. **Once per cycle**: the neutron clock period is $2\pi/\omega_n$, so the dephasing rate is
   $$
   \frac{\lambda}{\omega_n}=\frac{\mathcal H}{4\pi^2}=0.05899.
   $$
3. **Measurement effect**: using the rectangular response of the inverse quantum Zeno effect (an effective model), the dephasing rate becomes a lifetime correction:
   $$
   \kappa=\frac{10}{3}\left(\frac{\mathcal H}{4\pi^2}\right)^2=1.160\%,
   \qquad
   \frac{\tau_{\rm bottle}}{\tau_{\rm beam}}=\frac{1}{1+\kappa}=0.98853.
   $$

The observed ratio is $877.75/888.0=0.98846$, a difference of $0.008\%$.

**Why it is noteworthy**: the geometric constant, the kinematic relation, and the IZE coefficient are all given by the structure, with no continuous parameter tuned; a geometric constant landing directly at $0.008\%$ is at least a strong candidate clue.

**What cannot yet be said**:

- The IZE rectangular response is an external effective model; $\alpha=5$ is the leading scaling, not a rigorous beta-decay spectrum; the closed-chain/open-chain mapping and "zero stiffness = dephasing" remain construction.
- $0.008\%$ is a post-hoc match, not a blind prediction; it may be a coincidence and requires independent reproduction.
- If the beam transport chain is actually a closed chain, the J-PARC 2024 value of $877.2$ s would not be contradictory; the topology must be determined independently, not retroactively called closed in every case.

**Status**: candidate chain, post-hoc numerical check, awaiting independent reproduction; not a proved conclusion. → [Full paper](https://github.com/Qp1117b/Coupling-Constant-Quantum-Mechanics/blob/main/10%20探索/中子寿命/CQM_专论一_退相干寿命比.md), [Derivation and literature comparison](https://github.com/Qp1117b/Coupling-Constant-Quantum-Mechanics/blob/main/10%20探索/中子寿命/CQM_探索_中子寿命差异第一性推导.md)

---

## 5. Philosophical Foundation: Historical Materialism

CQM's philosophical foundation is **historical materialism**. It is not a decorative preface but three ontological commitments that directly determine what the theory allows and disallows:

| Commitment | Where it lands in CQM |
|:---|:---|
| **Matter is primary; existence precedes process** | Protons/neutrons are finite bodies that precede the reproduction loop; reproduction $\mu^2=\mu$ is **maintenance**, not generation |
| **Symmetry is not a prior form** | Groups are read as organizational constraints in matter's self-organization; $\mathrm{SU}(5)$ is not presupposed but is the first stable configuration naturally locked in |
| **Mathematical structure is a fossil of material self-organization** | Automorphic forms, the Riemann zero spectrum, and dimensions are structural imprints left by self-organization, not independently existing Platonic objects |

Add one methodological commitment: **levels are not reduction**. The base level is a boundary layer, a condition layer, and a material layer, **not a determining layer**; higher levels are constrained by lower-level material conditions but cannot be derived from them. This makes CQM reject both "the upper level can be fully reduced" and "the upper level emerges out of nothing", and adopt instead a horizontal "condition–unfolding" structure.

The grammar of historical materialism — "finite body—reproduction—differentiation—threshold—recombination" — corresponds ring by ring to the difference–memory-kernel superconductivity chain: reproduction gives proper time, proper time gives node-to-node rhythm differences, differences give pairing channels, pairing gives connected domains through percolation, stiffness criteria define the phase transition, and the phase transition leaves a memory-kernel plateau.

**Boundary (must be retained)**: this is **structural isomorphism**, not a reduction of social categories to physical quantities; the philosophical layer provides only ontological positioning, **does not constitute a physical proof**, and does not change the rigour status of any gap. The social and AI analogies are structural analogies only and do not constitute evidence for the superconductivity mechanism.

→ [Historical Materialism and the Genesis of Superconductivity](01%20核心理论/CQM_核心_历史唯物主义与超导发生学.md), [Capitalism, Old Physics, and the Critique of Level Reductionism](05%20方法论与批判/CQM_方法论_资本主义-旧物理-层级还原论批判.md)

---

## 6. Rigour, Gaps, and Testability

### 6.1 Meaning of Status Terms

| Label | Meaning |
|:---|:---|
| **Rigorous** | Proved within the framework |
| **Conditionally rigorous** | Holds under explicit conditions |
| **Construction** | Constructed within the framework, not proved |
| **Constructive hypothesis** | A new construction on a research line, not proved, registered with a to-be-derived identifier |
| **To be derived** | Unfinished item |
| **Literature comparison** | An external literature result, used only for comparison and not merged into CQM claims |
| **Philosophical interpretation** | Ontological positioning, not a physical/mathematical proposition |

### 6.2 Core Gaps

| Gap | Content | Priority |
|:---|:---|:---:|
| **C** | Why is the geometry of the primordial-entity body (called the pre-nucleon body in earlier documents) exactly $A_4$ (the regular 4-simplex)? | Core |
| **G2** | Necessity of the coupling space → hyperbolic Laplacian | |
| **G3** | Uniqueness of $\hat D=-i(\partial_u-1/2)$ | |
| **G4** | Emergence of $\hat D\to\hat H=\hat D^2+1/4$ | |
| **G5** | Decoherence → locking of the boundary condition $\vartheta_n$ | |
| **G7** | First-principles numerical source of $\Sigma_{ij}$ | |
| **G8** | Rigorous source of the CP-violating phase $\delta$ | |

There are also **G9–G22** (the superconductivity emergence chain; authoritative source: [Core Theory of Superconductivity](06%20超导/CQM_超导核心理论.md) §13) and **N1–N4** (the neutron defect matrix and FG angle deficit; authoritative source: [Ontological Premises of Gravity](01%20核心理论/CQM_核心_引力存在论前提.md) §II.5). The three numbering systems have different scopes and must not be mixed; G6 is undefined (the number is reserved and must not be filled); the chain layer has about 62 further items, including `审-1…审-15`, `临-1…临-26`, `链外-A…F`, and `M1–M10`, with authoritative sources in the [Derivation Chain](10%20探索/超导相关/CQM_探索_推导链.md) and the [Gap Ledger](08%20理论组织和形式化框架/附录/缺口台账.md).

**Three P-numbering systems** (same label, different objects; always cite the source): percolation paper P1–P6 are external-comparison gaps; relational-realism paper P1–P7 are testable candidates; antimatter-gravity paper P1–P3 are structural null predictions. The three systems are not merged into C/G/N numbering and do not upgrade any existing gap.

### 6.3 Where the Framework Can Be Tested and Refuted

CQM is not a framework in which "everything is right". It provides three operational discriminating interfaces:

1. **Antimatter-gravity null prediction**: the $G_N$ formula contains only real-spectrum invariants, so at the structural level it predicts $G_{++}=G_{--}=G_{+-}=G_N$ ($+$/$-$ label matter/antimatter). This is directly compared with experiments such as ALPHA-g and MICROSCOPE; if the three couplings are observed to differ, the null prediction is violated, and the formula or its "single $m_p$ anchor" premise must be modified and a new gap added (see [Antimatter Gravity and the Boundaries of the G_N Derivation](04%20前沿研究/CQM_前沿研究_反物质引力与GN推导边界.md) §5.5).
2. **Scale criterion for superconductivity**: $\ell_*$ (the joint-covariance correlation length) and $R_{\rm DNR}$ (the response difference for same slice, different covariance) are computable quantities; the mapping from the pseudogap to ARPES/STM is registered as G21 and remains open.
3. **Bell and measurement**: the Bell inequality is still violated as an experimental fact; CQM changes only the ontological interpretation and **proposes no new prediction** — this boundary must be stated honestly.

**What is not provided**: a quantitative prediction of $T_c$ (not yet derived; temporarily undetermined), an independent first-principles proof of $G_N$ (post-hoc construction), a proof of RH (roadmap), and any new experimental signal beyond the Standard Model. Writing these as "proved" would violate the repository's three red lines: no deception, no bypassing, no fabrication.

### 6.4 Frequently Asked Questions (FAQ)

**Q: Is CQM a completed "theory of everything"?**
No, and it need not be. There is no theory of everything that computes everything: a theory of everything is of everything because it reflects matter's self-organization, not because it is stipulated by an abstract God or because it generates unchanging laws; the world and the universe are open and infinite, laws have a contingent–necessary dialectical structure, and there are always laws not yet generated by self-organization. CQM is a research framework focused on the Fermi–hadron scale (inside the proton/neutron and at the confinement boundary); nuclear/atomic, molecular, and cosmological scales are not yet settled. The core algebra is rigorous within the framework, but the emergence chain and key gaps remain open.

**Q: Is it the same as the SU(5) grand unification of the 1970s?**
No. CQM's SU(5) is the undifferentiated-layer locked structure of the primordial-entity body, not the proton-decay model that embeds the Standard Model directly into SU(5); the minimal SU(5) grand-unified model has been excluded by Super-Kamiokande. CQM's Standard-Model gauge group is output by "gauge recombination", and baryon-number conservation (the proton does not decay) is a constructive hypothesis of the framework.

**Q: Has the Riemann hypothesis been proved?**
No. What the repository contains is a **proof roadmap** and a circularity diagnosis, not the proof itself: 3 known links + 2 to-be-derived links + physical existence; the phase half of to-be-derived item 1 remains unsolved.

**Q: Can the superconducting $T_c$ be calculated?**
Not at present. The phase-transition condition and $T_c$ are **not yet derived; temporarily undetermined**; the reduction to the BCS expression in the uniform, weakly coupled, single-band $s$-wave limit is a conditional proposition, not "BCS has been derived from the CQM postulates".

**Q: Does the $-3$ ppm deviation of $G_N$ mean the theory has been verified?**
It cannot be read that way. This is a **post-hoc numerical check awaiting independent reproduction**; in standard physics, $G_N$ remains an experimental parameter. The repository clearly distinguishes "internally consistent within the framework" from "an independent first-principles derivation accepted by mainstream physics".

**Q: How does it relate to loop quantum gravity, causal sets, and relational quantum mechanics?**
CQM is built directly on these three, but reconstructs their ontology: what is quantized is not a field or spacetime but the coupling constant itself; LQG provides Regge/spin-network tools, causal sets provide a discrete causal order, and RQM provides relational reality and gravity-participating decoherence.

**Q: Why use historical materialism as the philosophical foundation?**
Because it provides three ontological commitments (matter is primary, symmetry is not prior, mathematical structure is a fossil of self-organization) and gives a clear formulation of "levels are not reduction". This is **structural isomorphism** and ontological positioning; it does not constitute a physical proof and does not change the status of any gap.

---

## 7. Formalization and Verification

CQM's mathematical structure is accompanied by Lean 4 formalization, structured data, a concept ontology, hypergraphs, and a reproducible organization layer.

### 7.1 Lean 4

| Item | Location | Current state |
|:---|:---|:---|
| Lean toolchain and Mathlib baseline | [`08 理论组织和形式化框架/04_Lean对接/Lean源码/`](08%20理论组织和形式化框架/04_Lean对接/Lean源码/) | Lean 4.29.1; `lakefile.toml` declares no external dependencies (Mathlib oleans are provided by the local `.lake/packages`; CI verifies only the project skeleton); the current working tree does not contain the `SuperconductivityChain` library (its source is preserved in git history at `53af525`) |
| Formalization carrier | [`08 理论组织和形式化框架/04_Lean对接/Lean源码/CQMFormal/`](08%20理论组织和形式化框架/04_Lean对接/Lean源码/CQMFormal/) | Single-file verification in `FGfromSR.lean` (`vA_one`, `vB_pos`, `vC_one`, etc.); the former `10 探索/超导第一性研究/` path is no longer retained |
| Compilation | `Lean源码/CQMFormal/` | `lake env lean FGfromSR.lean`; no `sorry`/`axiom`/`unsafe` |

> Formalization covers **the algebraic and structural propositions already stated**, not the open gaps. `axiom` and `sorry` are registered in the gap ledger and must not be read as proved conclusions. The current `CQMFormal/FGfromSR.lean` uses no `sorry`/`axiom`/`unsafe`; the former research-side A-gate path is no longer retained.

### 7.2 Organization Layer

[`08 理论组织和形式化框架/`](08%20理论组织和形式化框架/) reconstructs the natural-language theory into a computable, reason-able, and verifiable structured system (seven dimensions):

- **Structured data**: 83 concepts, 63 propositions, 69 arguments;
- **Concept ontology**: OWL ontology with 25 classes / 427 individuals / 16 object properties;
- **Hypergraph and knowledge graph**: 83 nodes / 19 hyperedges / 50 directed edges; 5,425 triples;
- **Corpus and evidence**: 19,963-sentence index, 215 evidence mappings;
- **Presentation and visualization**: VitePress reading site, search console, dashboard.

### 7.3 Reproduction Commands

```powershell
# Organization-layer consistency (run from the repository root)
python "08 理论组织和形式化框架/_build/check_consistency.py"
python "08 理论组织和形式化框架/_build/check_provenance.py"

# Lean single-file compilation (run in Lean源码/CQMFormal, with the Mathlib baseline available)
lake env lean FGfromSR.lean
```

---

## 8. Repository Structure

```
CQM/
├── README.md ← Chinese README (authoritative)
├── README.en.md ← this English translation
├── LICENSE ← full text of GPL-3.0
├── 专题档案.md ← topic/argument-chain registry (document architecture)
├── AGENTS.md ← project rules (red lines, synchronization, verification)
│
├── 00 第一性研究/ ← quantum-gravity genesis (premise of the postulates) and Postulates 01–04 interface layer
│                  (eighteen-stage skeleton, including the interface expansion of Postulates 01–04;
│                   01 difference dynamics = X–N–S–F unified phase-transition chain, construction)
│
├── 01 核心理论/ ← theoretical trunk (integrated theory, dimensions and group theory, Langlands stratification,
│                  materialist group theory, conformal field theory and OPE, phonons,
│                  ontological premises of gravity, historical materialism)
├── 02 量子引力/ ← discussion of the hierarchical placement of quantum gravity
│                  (conclusion: no separate quantum-gravity layer parallel to FG; FG carries it in phonon-correlation form)
├── 03 引力与退相干/ ← G_N formula, gravitational causal field, cross-level deep coupling
├── 04 前沿研究/ ← DNR, automorphic forms, Riemann-hypothesis roadmap, gauge recombination,
│                  antimatter gravity, Theta correspondence, quantum fast scrambling, percolation,
│                  Wyler constant, Berry–Regge
├── 05 方法论与批判/ ← Hilbert–Pólya critique, critique of level reductionism
├── 06 超导/ ← difference–memory-kernel superconductivity (theory volume + materials/interfaces volume + data + designer)
├── 07 精细引力（FG）/ ← FG core theory, fiber-bundle theory, LQG–Regge mapping
├── 08 理论组织和形式化框架/ ← structured data, OWL, hypergraph, Lean interface, presentation and visualization
├── 09 研究站服务/ ← local Spring Boot service (reading site + SPARQL + evidence review)
├── 10 探索/ ← 27-ring derivation chain, phase-transition anchors, anchor–H–K bridge, Lean verification, stable drafts
├── 动画宣传/ ← theory animation scripts, samples, and delivery notes
└── 归档/ ← historical documents and reference PDFs (read-only, not modified)
```

---

## 9. Reading Paths

| Your goal | Suggested path |
|:---|:---|
| **Get the big picture** | This file §1–§4 → [Integrated Theory](01%20核心理论/CQM_核心_集成理论.md) |
| **See the overall genesis order** | [Eighteen-stage genesis order](00%20第一性研究/00_量子引力发生学（公设的前提）.md) → [Langlands Stratification](01%20核心理论/CQM_核心_朗兰兹分层共振与相变量子.md) §0 → [Integrated Theory](01%20核心理论/CQM_核心_集成理论.md) §13 |
| **Understand difference dynamics** | [Difference Dynamics (Unified Phase-Transition Chain)](00%20第一性研究/01_差异动力学（统一相变链条）.md) → this file §2 → [Integrated Theory](01%20核心理论/CQM_核心_集成理论.md) §13 |
| **Understand the quantized coupling constant** | [Integrated Theory](01%20核心理论/CQM_核心_集成理论.md) §3–§4 → [DNR](04%20前沿研究/CQM_前沿研究_分布式不对易关系与非马尔可夫性.md) §3, §6 |
| **Understand superconductivity** | [Core Theory of Superconductivity](06%20超导/CQM_超导核心理论.md) §0 → [Derivation Chain](10%20探索/超导相关/CQM_探索_推导链.md) → [Historical Materialism and the Genesis of Superconductivity](01%20核心理论/CQM_核心_历史唯物主义与超导发生学.md) |
| **Understand dimensions and constants** | [Dimensions and Group Theory](01%20核心理论/CQM_核心_量纲与群论.md) §I, §VI, §VII → [Possible Formula for G_N](03%20引力与退相干/CQM_引力_GN可能公式.md) → [First-Principles Derivation of G_N](04%20前沿研究/CQM_前沿研究_GN第一性推导_公理化证明稿.md) |
| **Understand automorphic forms and RH** | [Langlands Stratification](01%20核心理论/CQM_核心_朗兰兹分层共振与相变量子.md) → [RH Roadmap](04%20前沿研究/CQM_前沿研究_黎曼猜想证明思路.md) → RH Roadmap §To-be-derived 1 |
| **See formalization and verification** | [Lean Carrier](08%20理论组织和形式化框架/04_Lean对接/Lean源码/CQMFormal/) → [Organization Layer Overview](08%20理论组织和形式化框架/README.md) |
| **See philosophy and methodology** | [Historical Materialism and the Genesis of Superconductivity](01%20核心理论/CQM_核心_历史唯物主义与超导发生学.md) → [Critique of Level Reductionism](05%20方法论与批判/CQM_方法论_资本主义-旧物理-层级还原论批判.md) |

<details>
<summary><b>Complete document index</b></summary>

**00 First-Principles Research**

| Document | One-line summary |
|:---|:---|
| [Quantum-Gravity Genesis (Premise of the Postulates)](00%20第一性研究/00_量子引力发生学（公设的前提）.md) | Eighteen-stage genesis skeleton: genesis precedes the postulates and is not itself a postulate; elements, mediators, rigour status, and gap register for each stage |
| [Difference Dynamics (Unified Phase-Transition Chain)](00%20第一性研究/01_差异动力学（统一相变链条）.md) | Dynamical layer (file number 01, not Postulate 01): $X$–$N$–$S$–$F$ metalanguage, five-step chain and alignment with the phase-transition side, four instances, four formalization elements E1–E4; status: construction |

**01 Core Theory**

| Document | One-line summary |
|:---|:---|
| [Integrated Theory](01%20核心理论/CQM_核心_集成理论.md) | Thirteen-part overall framework: ontology, coupling space, dynamics, confinement, $\mathrm{SU}(5)$ spectrum, zero spectrum, two gravities, nucleon hierarchy, superconductivity, standard theory |
| [Ontological Premises of Gravity](01%20核心理论/CQM_核心_引力存在论前提.md) | Three layers—intra-simplex organization of time and space / GR / FG; neutron defect matrix; gaps N1–N4 |
| [Causal-Network Synchronization Theory](01%20核心理论/CQM_核心_因果网络同步理论.md) | CNST: extracting a synchronization theory from Riemannian structure; gravity as a necessary precondition for causal synchronization |
| [Langlands Stratification Resonance and the Phase Quantum](01%20核心理论/CQM_核心_朗兰兹分层共振与相变量子.md) | Primes → $\mathrm{GL}(5)$ → $\mathrm{SU}(5)$ → gauge group; unified position of $\alpha$ and $☯$ |
| [Conformal Field Theory and OPE](01%20核心理论/CQM_核心_共形场论与OPE.md) | CFT = mechanism of the synchronization process; conformal bootstrap = OPE associativity; $A_4$ locks $s,p,d,f$ |
| [Phonon Theory](01%20核心理论/CQM_核心_声子理论.md) | Phonons = curvature quanta, the precondition for synchronization and spacetime |
| [Dimensions and Group Theory](01%20核心理论/CQM_核心_量纲与群论.md) | Dimensional genesis, $K_T/K_L/K_M$, critique of natural units, automorphic-form conjecture |
| [Materialist Group Theory](01%20核心理论/CQM_核心_唯物主义群论.md) | $\mathrm{Sym}\supset\mathrm{Diff}\supset GL$, group constraint, invariance, $S_n$ spectrum |
| [Historical Materialism and the Genesis of Superconductivity](01%20核心理论/CQM_核心_历史唯物主义与超导发生学.md) | Philosophical monograph: ring-by-ring mapping of the genesis grammar, boundaries of structural isomorphism, H1–H6 |

**02–03 Quantum Gravity, Gravity, and Decoherence**

| Document | One-line summary |
|:---|:---|
| [Quantum Gravity Discussion](02%20量子引力/CQM_引力_量子引力讨论.md) | Two candidates; the system adopts "the confinement interior is only QCD, FG carries the quantum-gravity content" |
| [Possible Formula for G_N](03%20引力与退相干/CQM_引力_GN可能公式.md) | Spectral formula and ten-digit value for $G_N$ (post-hoc numerical check, awaiting independent reproduction) |
| [Gravitational Causal Field](03%20引力与退相干/CQM_退相干_引力因果场.md) | Causal truncation inequality, mutual/observational/self decoherence, four-layer structure |
| [Cross-Level Deep Coupling and the Uniqueness Problem](03%20引力与退相干/CQM_退相干_跨层级深耦合与唯一性难题.md) | Level-reductionist diagnosis of the uniqueness problem; the base layer is a boundary/condition/material layer |

**04 Frontier Research**

| Document | One-line summary |
|:---|:---|
| [Distributed Noncommutativity and Non-Markovianity](04%20前沿研究/CQM_前沿研究_分布式不对易关系与非马尔可夫性.md) | DNR theoretical construction: constraint algebra, memory-kernel parity channels, $\ell_*$ and $R_{\rm DNR}$ |
| [Relational Realism and Symmetry Recombination](04%20前沿研究/CQM_前沿研究_关系性实在论与对称性重组.md) | Five-layer chain: ontology → algebra → group theory → topology → interpretation; P1–P7, E6–E12 |
| [Gauge-Recombination Superconductivity and the Intrinsic Time of SU(5) Quintets](04%20前沿研究/CQM_前沿研究_规范重组超导与SU5五重态内禀时间.md) | Elitzur/FMS/Fradkin–Shenker support "recombination, not breaking"; $\mathrm{SU}(5)$ quintets and the proton-decay boundary |
| [Universal Speed Limit of Quantum Fast Scrambling](04%20前沿研究/CQM_前沿研究_量子快置乱普适速率极限.md) | Close reading of the PRL 2026 proof chain; $\mathrm{GL}(5)$ spectral form factor and the scrambling crossover |
| [Percolation Connectivity and Critical Synchronization](04%20前沿研究/CQM_前沿研究_渗流连通性与临界同步.md) | External comparison: local random connectivity vs. local relations → global phase coherence; P1–P6 |
| [Phase-Transition Arc and Automorphic-Form Synchronization](04%20前沿研究/CQM_前沿研究_相变弧线与自守形式同步.md) | The fifth identity of the automorphic factor, the "compactification bridge"; four-layer compactification framework |
| [The Dimensional Status and Automorphic Origin of Mass](04%20前沿研究/CQM_前沿研究_质量的量纲地位与自守来源.md) | Mass is not a fundamental input but an emergent result of automorphic correlations |
| [A Proof Strategy for the Riemann Hypothesis](04%20前沿研究/CQM_前沿研究_黎曼猜想证明思路.md) | Roadmap and circularity diagnosis: 3 known + 2 to be derived + physical existence |
| To-be-derived item 1: boundary conditions (inside [RH Roadmap](04%20前沿研究/CQM_前沿研究_黎曼猜想证明思路.md) §To-be-derived 1) | The length half has been inverted from RvM; the phase half remains the substantial gap |
| [First-Principles Derivation of G_N (Spacetime Difference Dynamics)](04%20前沿研究/CQM_前沿研究_GN第一性推导_公理化证明稿.md) | Logarithmic transfer → mode-response spectral sum gives $☯$ → two-way closed-loop transmittance $e^{-2/☯}$; the exponent comes from dynamics, the prefactor is construction |
| [Antimatter Gravity and the Boundaries of the G_N Derivation](04%20前沿研究/CQM_前沿研究_反物质引力与GN推导边界.md) | Structural null prediction $G_{++}=G_{--}=G_{+-}=G_N$; G8 remains open |
| [Theta Correspondence and Comparison with a New GRH Proof](04%20前沿研究/CQM_前沿研究_Theta对应与GRH新证明对照.md) | External literature comparison: Theta lift and a 322-page GRH proof; not merged into CQM claims |
| [Group-Theoretic Decomposition of the Wyler Constant in A4](04%20前沿研究/Wyler常数_A4群论分解.md) | $A_4$ group-theoretic invariant expression of the Wyler constant (0.61 ppm; post-hoc construction) |
| [Berry Curvature and Regge Curvature](04%20前沿研究/FG_贝里曲率与Regge曲率的关联_研究论文.md) | Literature survey: the common skeleton of connection–curvature–holonomy and quantum-geometric implications |

**05 Methodology and Critique**

| Document | One-line summary |
|:---|:---|
| [Critique of Hilbert–Pólya](05%20方法论与批判/CQM_方法论_HilbertPolya批判.md) | Retain "self-adjoint operator—real spectrum", go beyond it to "a physical process casting the operator" |
| [Capitalism, Old Physics, and the Critique of Level Reductionism](05%20方法论与批判/CQM_方法论_资本主义-旧物理-层级还原论批判.md) | Thesis–antithesis–synthesis: CQM as a new theory of hierarchical emergence |

**06 Superconductivity**

| Document | One-line summary |
|:---|:---|
| [Core Theory of Superconductivity (Theory Volume)](06%20超导/CQM_超导核心理论.md) | Difference–memory-kernel theory: 27-ring genesis, eight-link skeleton, $T_c$ not yet derived, G9–G22 |
| [Core Theory of Superconductivity (Materials and Interfaces Volume)](06%20超导/CQM_超导核心理论_材料与界面卷.md) | §11.7–§11.14, §17: periodic table, isotope effect, material values, interface superconductivity |
| [Superconducting-Material Designer](06%20超导/超导材料设计器/) | Element/isotope database, superconductivity criterion algorithm, Cartan-matrix parameterization, Godot project |
| [Experimental Database](06%20超导/cqm_analysis/superconductors_deduplicated.csv) | 226 experimental records of superconducting materials (without $T_c$ prediction results) |

**07 Fine Gravity (FG)**

| Document | One-line summary |
|:---|:---|
| [FG Core Theory](07%20精细引力（FG）/FG_核心理论.md) | FG physical-mechanism layer: ontology, genesis, compactification operator, group spectrum, physical constants |
| [FG Fiber-Bundle Theory](07%20精细引力（FG）/FG_纤维丛理论.md) | FG bundle-geometry layer: principal bundle, connection and holonomy, Regge correspondence, rigorous CFT correspondence |
| [Explicit LQG–Regge Mapping](07%20精细引力（FG）/FG_LQG-Regge显式映射.md) | Kinematic dictionary of spin–area–angle–deficit angle (conditional explicit mapping) |

**08 Organization Layer, 10 Explorations, and Archive**

| Document | One-line summary |
|:---|:---|
| [Organization Layer Overview](08%20理论组织和形式化框架/README.md) | Seven dimensions: structured data, ML data preparation, formal verification, presentation and visualization, etc. |
| [Glossary](08%20理论组织和形式化框架/附录/术语表.md) / [Gap Ledger](08%20理论组织和形式化框架/附录/缺口台账.md) | Authoritative terminology and gap register |
| [Derivation Chain](10%20探索/超导相关/CQM_探索_推导链.md) | Rings 1–27 and gap register (non-authoritative source) |
| [Phase-Transition Anchors and Criteria](10%20探索/超导相关/CQM_探索_相变锚与相变判据.md) | Three-layer definition of the phase-transition anchor; criteria extraction (working draft) |
| [Anchor–H–K Structural Bridge](10%20探索/超导相关/CQM_探索_锚-H-K结构桥梁推导.md) | Structural bridge between the anchor, the historical sum $\mathsf H$, and the memory kernel $K$ |
| [Full Chain of Two-Dimensional Lattice Superconductivity](10%20探索/超导相关/CQM_二维晶格超导_全链路整合.md) / [One-Dimensional Closed-Loop Node Chain](10%20探索/超导相关/CQM_一维闭环节点链.md) | Stable drafts (non-authoritative source, awaiting third-party reproduction) |
| [Lean Carrier](08%20理论组织和形式化框架/04_Lean对接/Lean源码/CQMFormal/) | Single-file verification in `FGfromSR.lean`; the former research-side workbench path is no longer retained |
| [Archive](归档/) | Quantum-gravity integration, framework-route notes, mixing matrix, prime-number axis, old superconductivity framework volumes, FG automorphic-form condition chain |

</details>

---

## 10. Citation

For usage, modification, and access, see the "Usage notice" at the top of this file. This repository is released under [GPL-3.0](LICENSE); citation and redistribution must comply with that license.

For traceability, when citing this repository please give the repository address and the title and section of the document cited; when citing a specific numerical value, please also retain the status label given there (e.g. "post-hoc numerical check, awaiting independent reproduction").

```bibtex
@misc{cqm2026,
  author = {ruster},
  title  = {CQM: 耦合常数量子力学形式化框架},
  year   = {2026},
  license = {GPL-3.0},
  note   = {GitHub repository: Qp1117b/Coupling-Constant-Quantum-Mechanics},
  url    = {https://github.com/Qp1117b/Coupling-Constant-Quantum-Mechanics}
}
```

External literature PDFs are stored in [`归档/一体化研究/文献/`](归档/一体化研究/文献/).

---

## 11. Participation and Feedback

- **Point out errors**: derivations, literature sources, terminology, relative links, `$` pairing, gap labels — Issues are welcome, with the document path and line number.
- **Reproducibility**: if you reproduce (or fail to reproduce) a numerical value, please include the environment, command, and output; this is the feedback the repository needs most.
- **Not accepted**: bypassing gaps to write "construction" as "proved", presenting external literature conclusions as established CQM claims, opening new gap numbers, or upgrading existing gap statuses.
- **Before submitting**: read the review rules in [`AGENTS.md`](AGENTS.md); changes to theory documents must synchronize derived artifacts and pass `check_consistency` and `check_provenance`.
- **Discussion language**: Simplified Chinese.

---

## Keywords

**English**: Coupling Constant Quantum Mechanics · CQM · grand unified theory · quantized coupling constant · causal set · relational quantum mechanics · loop quantum gravity · dimensional genesis · automorphic forms · Langlands program · generalized Riemann hypothesis · Riemann hypothesis · fine-structure constant · Newtonian gravitational constant · proper-time flow · distributed noncommutativity · difference–memory-kernel superconductivity · fine gravity · historical materialism · confinement boundary · SU(5) · GL(5)

**中文**：耦合常数量子力学 · 大统一理论 · 量子化耦合常数 · 因果集 · 关系量子力学 · 圈量子引力 · 量纲发生学 · 自守形式 · 朗兰兹纲领 · 广义黎曼猜想 · 黎曼猜想 · 精细结构常数 · 牛顿引力常数 · 固有时流速 · 分布式不对易 · 差异-记忆核超导 · 精细引力 · 历史唯物主义 · 禁闭边界 · SU(5) · GL(5) · 相变量子
