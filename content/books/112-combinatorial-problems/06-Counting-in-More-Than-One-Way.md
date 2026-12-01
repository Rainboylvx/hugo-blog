---
title: "Chapter 6 Counting in More Than One Way"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 59-68 页

## Chapter 6

# Counting in More Than One Way

The double counting principle is one the most fundamental and important techniques in combinatorics. The general situation to picture a representation of this principle, is if the information given to you in the problem is stored in a table, then the sum of the information can be obtained in two ways, either adding up the columns or adding up the rows.

A more concrete way to visualize the principle is that we describe some set S and then count the elements in it in two ways; thus it reduce to a equation of the type $L.H.S=R.H.S$ . One way would give the L.H.S and the other would give the R.H.S.

We use this technique earlier in chapter 5 to prove theorems 4 and 5 and to solve Example 35. This is one of the fundamental techniques and proofs using it we can generally call “combinatorial proofs". Combinatorial proofs give extra insight, are fun to write and to read. The only hard thing in these type of problems is to find the correct set S to count.

Let's start working through the examples and will a better sense of what this principle implies.

Example 41. Prove that

$$
\tau\left(1\right)+\tau\left(2\right)+\ldots+\tau\left(n\right)=\left\lfloor\frac{n}{1}\right\rfloor+\left\lfloor\frac{n}{2}\right\rfloor+\ldots+\left\lfloor\frac{n}{n}\right\rfloor,
$$

where $\tau(k)$ denotes the number of divisors of the positive integer k.

Solution. Let S be the set of ordered pairs $(d,k)$ where $1\leq d\leq k\leq n$ and d is a divisor of k.

On the one hand let's ask for a given k how many such d's there are? The answer is obvious; by definition it is $\tau(k)$ . Thus summing up over all $k^{y}s$

$$
\left|S\right|=\tau\left(1\right)+\tau\left(2\right)+\ldots+\tau\left(n\right).
$$

On the other hand, switching perspective, if we $\operatorname{ fix }d,$ how many such k's can we fnd with $d|k$ and $1\leq k\leq n?$ The answer is . Thus again summing $\left[\frac{n}{d}\right]$ up over all choices of $d_{z}$

$$
|S|=\left\lfloor{\frac{n}{1}}\right\rfloor+\left\lfloor{\frac{n}{2}}\right\rfloor+\ldots+\left\lfloor{\frac{n}{n}}\right\rfloor.
$$

Example 42. Prove that

$$
{\sum_{d\mid n}}\varphi\left(d\right)=n,
$$

where $\varphi(x)$ denotes Euler's totient function, namely it is equal to the number of positive integers coprime to x which are less than or equal to ${x},$

Solution. We count the number of fractions in the set $A=\left\{{\frac{a}{n}}\mid1\leq a\leq n\right\}$ in two ways. First it is obvious that there are n such fractions.

On the other hand, some of the fractions can be reduced and after this we realize that each of them has a representative of the type $\frac{p}{d}$ where $d|n$ and $(p,d)=1$ . Thus for each $d|n$ we have $\varphi(d)$ fractions with denominator $d.$

It follows that there are $\sum\limits_{d\mid n}\varphi(d)$ fractions in A, so $\sum_{d\mid n}\varphi(d)=n.$

Example 43. Let $a_{1}\leq a_{2}\leq\ldots\leq a_{n}=m$ be positive integers. Denote by $b_{k}$ the number of those $a_{i}$ for which $a_{i}\geq k$ . Prove that

$$
a_{1}+a_{2}+\ldots+a_{n}=b_{1}+b_{2}+\ldots+b_{m}.
$$

Solution. Let us change the perspective on $b_{k}$ . If we take the following n intervals $[1,\ldots a_{1}],(a_{i},a_{i+1}]$ for $1\leq i\leq n-1$ , then every number k in $\{1,2,\ldots,n\}$ lands in exactly one these intervals. For all $j$ in the interval $[1,\ldots a_{1}]$ , we have that $b_{j}=n.$ Similarly, for each $j$ in the interval $(a_{i},a_{i+1}]$ (for $1\leq i\leq n-1)$ we have $b_{j}=n-i.$ Thus

$$
b_{1}+b_{2}+\ldots+b_{m}=na_{1}+\sum_{i=1}^{n-1}(n-i)(a_{i+1}-a_{i})=a_{1}+a_{2}+\ldots+a_{n}.
$$

Example 44. Let $p_{n}(k)$ be the number of permutations of the set $\{1,2,3,\ldots,n\}$ which have exactly k fixed points. Prove that $\sum_{k=0}^{n}kp_{n}(k)=n!.$ Solution. Look firs at the left hand side. This expression counts the number of fxed points over all permutations of the set. More precisely, it counts the number of pairs $(\pi,x)$ where $\pi$ is a permutation of $\{1,2,\ldots,n\}$ and x is a fixed point of $\pi.$ For each $k=0,\ldots,n$ there are $p_{n}(k)$ permutations $\pi$ with k fixed points, and each correspond to k pairs $(\pi,x)$ . So the whole number is given by the $L.H.S.$

Now if we switch perspective, we can count this same number of pairs by splitting according to x. For each $x,$ to form a permutation that fixes $x,$ the other numbers can be permuted in an arbitrary way. Thus there are $(n-1)!$ permutations that fix x. So in all there are $n\cdot(n-1)!=n!{\mathrm{ pairs }}.$

The identity follows.

Example 45. 200 students participated in a mathematical contest. They had 6 problems to solve. It is known that each problem was correctly solved by at least 120 participants. Prove that there must be 2 participants such that every problem was solved by at least one of these 2 participants.

(IMC)

Solution. We count in two ways the pairs of participants with the property that both of them did not solve one of the problems in the mathematical contest.

By hypothesis we know that for any problem there are at most 80 participants who did not solve it. Thus we get for each problem that there are at most $\binom{80}{2}$ pairs of participants who did not solve it. Thus there at most $6\cdot(\frac{80}{2})$ pairs. On the other hand since there are $\binom{200}{2}$ pairs of participants, and $\stackrel{2}{6}\cdot\binom{80}{2}<\binom{200}{2}$ , there must be at least a pair with the property for any of the 6 problems, one of them solved it. $\square$

Example 46. Given p and $q$ positive integers, prove that

$$
\left\lfloor\frac{p}{q}\right\rfloor+\left\lfloor\frac{2p}{q}\right\rfloor+\ldots+\left\lfloor\frac{\left(q-1\right)p}{q}\right\rfloor=\left\lfloor\frac{q}{p}\right\rfloor+\left\lfloor\frac{2q}{p}\right\rfloor+\ldots+\left\lfloor\frac{\left(p-1\right)q}{p}\right\rfloor
$$

where by lx] denotes the integral part of the real number x.

Solution. This is a very typical problem for counting lattice point (points with both coordinates integers). We consider the cartesian coordinate plane and we are going to count the number of lattice points inside or on the boundary the triangle with coordinate $(0,0),(p,0)$ and $(p,q)$

![](images/06-Counting-in-More-Than-One-Way/page_61_chart_2.jpg)

The two ways we are proceeding to count is doing it by horizontal lines and by vertical lines.

Thus take a point $(m,0)$ with $1\leq m\leq p-1$ . If we draw a vertical line through this point, it meets the line from (0, 0) to $(p,q)$ at the point with y-coordinate equal to $\frac{qm}{p}$ . There are precisely $\left[\frac{qm}{p}\right]$ lattice points. In total we get $\sum\limits_{m=1}^{p-1}\left\lfloor\frac{qm}{p}\right\rfloor$ lattice points.

Now for the horizontal lines, we take again a point of coordinates $(p,q-n)$ and draw the horizontal line inside the triangle until it meets the line from $(0,0)$ to $(p,q)$ . The meeting point has coordinates $\left(p-{\frac{np}{q}},q-n\right)$ . We thus get on each horizontal line of this type $\left\lfloor{\frac{pn}{q}}\right\rfloor$ lattice points. The total is now $\sum_{n=1}^{q-1}\left[{\frac{pn}{q}}\right]$ lattice points. $\square$

Example 47. In a competition, there are a contestants and b judges, where $b\geq3$ is an odd integer. Each judge rates each contestant as either "pass' $\mathrm{ or }\mathrm{ fail }$ . Suppose k is a number such that, for any two judges, their ratings coincide for at most k contestants. Prove that

$$
{\frac{k}{a}}\geq{\frac{b-1}{2b}}.
$$

(IMO 1998)

Solution. Let us draw a table in which we have b columns corresponding to the judges and a rows corresponding to the contestants. We also record in the cell $(ij)$ for $1\leq i\leq a$ and $1\leq j\leq b,$ a $p$ if the judge $j$ passes the contestant i and $f$ if he fails him.

We will count the pairs of agreements between votes, call it A, namely those of the type $(p,p)$ and $(f,f)$ , in two ways, namely by rows and by columns.

By columns, we looking at votes cast by different judges. Using the hypothesis we know that for each pair out of $\bar{(b)}$ of judges, their votes agree for at most k contestants so $\textstyle A\leq k{\binom{b}{2}}$

By rows, let us note that the the situations are independent for the contestant so we can count for one contestant and then multiply by $a_{i}$ the number of contestant. So let us consider the first contestant and say he obtained m passes and n fails. Note that $m+n=b$

Then the number of agreements is

$$
\begin{aligned}\binom{m}{2}+\binom{n}{2}&=\frac{m^2+n^2-(m+n)}{2}\\&=\frac{(m+n)^2+(m-n)^2-2(m+n)}{4}=\frac{b^2-2b+(m-n)^2}{4}.\end{aligned}
$$

Since b is odd and m and n are integers it follows that $|m-n|\geq1$ so the number of agreements for the first contestant is at least $\frac{(b-1)^{2}}{4}$

Thus we get a lower bound on the number of agreements namely

$$
A\geq a\cdot{\frac{(b-1)^{2}}{4}}.
$$

Putting it all together we obtain that

$$
a\cdot\frac{(b-1)^2}{4}\leq A\leq k\binom{b}{2}\quad\text{ so }\quad a\cdot\frac{(b-1)^2}{4}\leq k\binom{b}{2}
$$

and we obtain the desired inequality, $\frac{k}{a}\geq\frac{b-1}{2b}$

$\square$

Example 48. Let $A_{1},A_{2},\ldots,A_{k}$ be subsets of $\{1,2,\ldots,n\}$ each of them with at least $\frac{n}{2}$ elements, and such that for $i\neq j$ we have $|A_{i}\cap A_{j}|\leq\cfrac{n}{4}.$ Prove that

$$
\left|\bigcup_{i=1}^{k}A_{i}\right|\geq{\cfrac{k}{k+1}}n.
$$

Solution. Let $\bigcup_{i=1}^{k}A_{i}=\{b_{1},b_{2},\ldots,b_{m}\}.$ . Our goal is to prove that $m\geq{\frac{k}{k+1}}n.$

We consider the following table with rows indexed by the sets $A_{1},A_{2},\ldots,A_{k}$ and columns indexed by the elements $b_{1},b_{2},\ldots,b_{m}$ . We put a 1 in the cell $(i,j)$ with $1\leq i\leq k$ and $1\leq j\leq$ m if $b_{j}$ is an element of the set $A_{i}.$ . Let $x_{i}$ the number of $1s$ in the column $i,$ or equivalently it is the number of sets in which the element $b_{i}$ appears with $1\leq i\leq m$

Now we have that $S=\sum_{i=1}^{m}x_{i}.$ is equal to the sum of the numbers in the whole table, and doing the sum by rows we obtain that

$$
\sum_{i=1}^{m}x_{i}=\sum_{i=1}^{k}|A_{i}|\geq{\frac{nk}{2}}.
$$

Let us look further at $\sum_{1\leq i<j\leq k}|A_{i}\cap A_{j}|$ . This is equal to the number of pairs of $1^{\prime}s$ which are in the same column. But we can rewrite this in our notation as

$$
\sum_{1\leq i<j\leq k}|A_{i}\cap A_{j}|=\sum_{i=1}^{m}{\binom{x_{i}}{2}}.
$$

By hypothesis we know that each intersection has at most $\frac{n}{4}$ elements so

$$
\sum_{i=1}^{m}{\binom{x_{i}}{2}}\leq{\frac{n}{4}}{\binom{k}{2}}.\tag{*}
$$

Note that

$$
\sum_{i=1}^{m}{\binom{x_{i}}{2}}={\frac{1}{2}}\left(\sum_{i=1}^{m}x_{i}^{2}-\sum_{i=1}^{m}x_{i}\right)\geq{\frac{1}{2}}\left({\frac{S^{2}}{m}}-S\right)={\frac{S^{2}-mS}{2m}}
$$

using Cauchy-Schwartz.

Since $S-{\frac{m}{2}}\geq{\frac{nk}{2}}-{\frac{m}{2}}\geq0,$ we have

$$
S^{2}-mS+{\cfrac{m^{2}}{4}}\geq{\cfrac{n^{2}k^{2}}{4}}-{\cfrac{mnk}{2}}+{\cfrac{m^{2}}{4}}.
$$

Hence

$$
\sum_{i=1}^{m}{\binom{x_{i}}{2}}\geq{\frac{n^{2}k^{2}-2mnk}{8m}}.
$$

Combining this with (\*) we conclude that

$$
{\frac{n^{2}k^{2}-2mnk}{8m}}\leq{\frac{n}{4}}{\binom{k}{2}}.
$$

After a bit of manipulation this is equivalent to the given statement, namely

$$
m\geq{\frac{k}{k+1}}n.
$$

Finally we end with three examples which have a geometrical component also, which gives us some restrictions on our counts due to the euclidean geometry constraints which arise naturally.

Example 49. There are n points in the plane, such that no three of them are collinear. Prove that the number of triangles, whose vertices are chosen from these n points and whose area is 1, is not greater than $\frac{2}{3}(n^{2}-n)$

(Iran 2010)

Solution. Let's call the triangles with area 1 good and let $T$ the number of such triangles. Let us look at the sides of such a good triangle. Each triangle has three sides, so the number of segments is equal to 3T.

On the other hand if we have a given segment AB it is a part of at most four good triangles.

If we assume the contrary, then three of the points lie in same halfplane bounded by $AB,$ say they are $X,Y,Z$ . It is an elementary geometric fact that if $[ABC]=[ABD]$ , where we use this notation for area, and $C,D$ are on the same side of AB then $CD||AB$ Thus $XY||AB$ and $YZ||AB$ so $X,Y,Z$ are collinear and this contradicts the assumption of the problem.

We conclude that because of this the number of segments which appear in good triangles, is at most $4\cdot{\binom{n}{2}}$ , since this is the maximal number of segments we can draw between n points.

Thus $3T\leq2n(n-1)$ sO $T\leq{\frac{2n(n-1)}{3}}$

Example 50. Let $n,k$ be positive integers and let $S$ be a set of n points in the plane such that no three are collinear and for every point $P\in S$ there are at least k points in S equidistant from P. Prove that $k<{\frac{1}{2}}+{\sqrt{2n}}.$

(IMO 1989)

Solution. Let us label the points $P_{1},P_{2},\ldots,P_{n}$ . We consider the circles $\mathcal{C}_{1},\mathcal{C}_{2}$ ${\cdots,}{\mathcal{C}}_{n}$ with centers $P_{i}$ such that for each $P_{i}$ a maximal set of points equidistant from $P_{i}$ are on the circle $c_{i}$

We count triples $(P_{i},P_{j},P_{k})$ such that $j<k$ and $P_{j}$ and $P_{k}$ lie on $c_{i}$ For each index $i,$ there are at least k points on the circle $c_{i}$ . Hence there are at least $(b)$ triples beginning with $P_{i}$ and at least $n(\frac{k}{2})$ triples in total.

Now on the other hand, for each pair $(P_{j},P_{k})$ , if they both lie on a circle $c_{i},$ then the center $P_{i}$ of the circle must lie on the perpendicular bisector of $P_{j}P_{k}$ . Since no 3 points of $s$ are collinear, there are at most 2 triples ending in $(P_{j},P_{k})$ and at most $2\binom{n}{2}$ triples in total.

Combining these two counts we have r $\mathfrak{k}\binom{k}{2}\leq2\binom{n}{2}$ , or $k(k-1)\leq2(n-1)$

Rewriting this we get $\left(k-\frac{1}{2}\right)^{2}\leq2n-\frac{7}{4}<2n$ , or $k<\frac{1}{2}+\sqrt{2n}$ . $\square$

Example 51. Let M be a set of $n\geq4$ points in the plane, such that no three are collinear and not all of them lie on a circle. Find all functions $f:M\to$ R with the property that for any circle $C$ containing at least three points of $S,$

$$
\sum_{P\in C\cap M}f(P)=0
$$

(Romania TST 1997)

Solution. Call the circles which contain at least three of the points from M good. Every triplet of the points belongs to exactly one good circle. We begin with a lemma

Lemma.

$$
\sum_{P\in M}f(P)=0.
$$

Proof. For a triplet of points $T=\{P,Q,R\}$ let $f(T)=f(P)+f(Q)+f(R)$ Consider $\sum_{T\subset M}f(T)$ , with $T$ ranging over every possible triplet.

On one hand, every point of M is included in exactly ${\binom{n-1}{2}}$ triplets, so

$$
\sum_{T\subset M}f(T)={\binom{n-1}{2}}\sum_{P\in M}f(P).
$$

On the other hand, suppose we choose a good circle $c$ and count all the triplets which are entirely on it. Then if the circle has $k$ points from $M,$ each point will be included in ${k-1\choose2}$ triplets; thus

$$
\sum_{T\subset M\cap\mathcal{C}}f(T)={\binom{k-1}{2}}\sum_{P\in M\cap\mathcal{C}}f(P)=0.
$$

Now we simply sum over all good circles; since each triplet is included in exactly one good circle we have

$$
\sum_{T\subset M}f(T)=0
$$

and combining these two equations proves the lemma.

$\square$

Now let A and B be two arbitrary points and let S be the set of all good circles which pass through both of them. Not all of the points of M are concyclic, hence $|S|>1$ . Also, every point other than A and B which is in M is in exactly one circle of S, so

$$
0=\sum_{C\in S}\sum_{P\in C\cap M}f(P)=|S|(f(A)+f(B))+\sum_{P\in M\setminus\{A,B\}}f(P).
$$

Applying the lemma, we have $0=(|S|-1)(f(A)+f(B))$ ; since $|S|>1$ we know $f(A)+f(B)=0$

The rest of the proof is easy: for three arbitrary points $A,B,C$ we have

$$
2f(A)=(f(A)+f(B))+(f(A)+f(C))-(f(B)+f(C))=0
$$

so the only function that works is the zero function.

$\square$