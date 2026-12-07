---
title: "附录 III 一些有趣的图"
date: 2026-12-06
draft: true
toc: true
---

> 原书第 249–260 页

## 正多面体图

取正多面体的顶点和棱作为图的顶点和边，得到五种正多面体图。正四面体图为 $K_4$，正八面体图为 $K_{2,2,2}$，立方体图为三维超立方图。正二十面体图和正十二面体图互为平面对偶，正四面体图自对偶，立方体图的对偶为正八面体图。

![正四面体、正八面体、立方体、正二十面体和正十二面体的骨架](./images/fig-appendix-iii-platonic.svg)

## 自同构群

Frucht 证明每个有限群都可以成为某个三正则图的自同构群。原书图中的 12 点例子只有恒等自同构，说明所有点同度也不保证存在非平凡的对称。

![只有恒等自同构的三正则图](./images/fig-appendix-iii-frucht.svg)

边传递要求任意两条边能由自同构相互映射，点传递则对顶点作同样要求。Folkman 的 20 点图是正则、边传递而非点传递的例子，达到原书所述的 20 点下界。Gray 图是一个三正则的同类例子：取三份 $K_{3,3}$，对原 $K_{3,3}$ 的每一条边，在三份拷贝上各插入一个点，再加一个新点连到这三个插入点。原顶点、细分点和追加点分别有 18、27、9 个，合计 54 点。

![Folkman 图](./images/fig-appendix-iii-folkman.svg)

## 笼图

一个 $(m,n)$ **笼图**是在所有围长为 $n$ 的 $m$ 正则图中顶点最少的图。设其顶点数为 $f(m,n)$。若 $m=2$，最小例子为 $C_n$。若 $m\ge3$，从一个顶点（奇围长）或一条边的两端（偶围长）逐层计数；在达到指定深度之前重遇某点会产生过短的圈。因此

$$
f(m,n)\ge
\begin{cases}
1+m\sum_{j=0}^{r-1}(m-1)^j,& n=2r+1,\\
2\sum_{j=0}^{r-1}(m-1)^j,& n=2r.
\end{cases}\tag{III.1}
$$

围长为 3 和 4 时，$K_{m+1}$ 和 $K_{m,m}$ 分别达到下界。原书还列出围长至少 5 时可能取等号的情形：围长 5 且 $m\in\{3,7,57\}$，或围长为 6、8、12。这里给的是取等号的必要条件。若 $m-1$ 为素数幂，阶为 $m-1$ 的射影平面的点–线关联图达到围长 6 的下界。

| 度数与围长 | 书中的代表图 | 顶点数 |
| --- | --- | ---: |
| $(3,5)$ | Petersen 图 | 10 |
| $(3,6)$ | Heawood 图 | 14 |
| $(3,7)$ | McGee 图 | 24 |
| $(3,8)$ | Tutte–Coxeter 图 | 30 |
| $(4,5)$ | Robertson 图 | 19 |
| $(4,6)$ | 三阶射影平面的点–线关联图 | 26 |
| $(5,5)$ | Wong 图、Robertson–Wegner 图 | 30 |
| $(7,5)$ | Hoffman–Singleton 图 | 50 |

![四个三正则笼图](./images/fig-appendix-iii-cages-3.svg)

![四正则的围长 5 与围长 6 笼图](./images/fig-appendix-iii-cages-4.svg)

原书标作 Robertson–Wegner 图的插图实际画的是 Wong 图。两图都是 30 点的 $(5,5)$ 笼图，重绘图将它们并列。见 [MathWorld 的勘误说明](https://mathworld.wolfram.com/Robertson-WegnerGraph.html)。

![原书插图中的 Wong 图与 Robertson–Wegner 图](./images/fig-appendix-iii-robertson-wegner.svg)

Hoffman–Singleton 图由十个五圈组成，分为 $P_0,\ldots,P_4$ 和 $Q_0,\ldots,Q_4$。用模 5 编号，$P_j$ 内按相差 $1$ 连边，$Q_k$ 内按相差 $2$ 连边。将 $P_j$ 中的点 $i$ 连到 $Q_k$ 中的点 $i+jk$。每个点有两个同圈邻点和五个异组邻点。两组之间任意两个指定五圈间是一组对集，且模 5 方程 $i+jk=i'+j'k$ 在 $j\ne j'$ 时至多有一个解。这排除了四条边都跨组的四圈；两条跨组边构成的短圈也被两组五圈采用不同的邻接差排除。因此围长为 5，50 点恰取到 (III.1) 的下界。

![Hoffman–Singleton 图的十个五圈及跨组连法](./images/fig-appendix-iii-hoffman-singleton.svg)

## 非 Hamilton 图

- **Meredith 图**是四正则、4 连通而没有 Hamilton 圈的图。
- **Thomassen 图**没有 Hamilton 路，删任一点后却有 Hamilton 路，即**超可迹图**。原书记载 Horton 先构造了这类图。见 [习题 4.2.13](./4.2.md)。
- **Horton 图**是三正则、3 连通的偶图，但没有 Hamilton 圈。这里并未要求平面性，故也不反驳 [附录 IV 第 18 题](./appendix-4.md) 的平面版本。
- **Coxeter 图**没有 Hamilton 圈，同时任何一条有序三边路都可以由某个自同构映到另一条。Petersen 图也有后一种对称性。

![Meredith 图](./images/fig-appendix-iii-meredith.svg)

![Thomassen 图](./images/fig-appendix-iii-thomassen.svg)

![Horton 图](./images/fig-appendix-iii-horton.svg)

![Coxeter 图](./images/fig-appendix-iii-coxeter.svg)

## 色数

Grünbaum 曾猜测任意度数 $m$ 与围长下界 $n$ 都可同时实现为一个 $m$ 正则、$m$ 色且围长至少为 $n$ 的图。书中列出四正则、四色的 Chvátal 图和 Grünbaum 图，并注明一般猜想已有反例。另一方面，$R(3,3,3)=17$ 说明 $K_{16}$ 的边可染三色而没有同色三角形；原书指出任一色的生成子图都同构于下图的 Greenwood–Gleason 图。

![Chvátal 图](./images/fig-appendix-iii-chvatal.svg)

![Grünbaum 图](./images/fig-appendix-iii-grunbaum.svg)

![Greenwood–Gleason 图](./images/fig-appendix-iii-greenwood-gleason.svg)

## 曲面嵌入

自对偶说的是给定的平面嵌入与其对偶同构，轮图是最简单的一族。曲面色数则考察在曲面上为地图染面最坏需要多少色。设曲面的 Euler 特征数为 $\eta<2$，Heawood 给出上界

$$
\left\lfloor\frac{7+\sqrt{49-24\eta}}2\right\rfloor.\tag{III.2}
$$

射影平面与 Möbius 带的书中地图达到 6，环面上的地图达到 7。Klein 瓶的 Euler 特征数也为 0，但曲面色数为 6，Franklin 的例图达到该值。对闭曲面，地图着色定理给出 (III.2) 的取等情况，Klein 瓶是公式的例外；球面则由四色定理处理。

![三个自对偶平图](./images/fig-appendix-iii-self-dual.svg)

![Tietze 图、Petersen 图、Heawood 图及它们在不同曲面上的对应图示](./images/fig-appendix-iii-embeddings.svg)

![Franklin 图及 Klein 瓶上的地图](./images/fig-appendix-iii-franklin.svg)

原书关于笼图和代数构造参见 Biggs（1974）及 Hoffman 与 Singleton（1960），边传递例子参见 Folkman（1967）和 Bouwer（1972），非 Hamilton 图参见 Meredith（1973）、Thomassen（1974）及 Tutte（1960），曲面着色参见 Heawood（1890）、Franklin（1934）与 Ringel（1974）。
