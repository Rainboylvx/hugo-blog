---
title: "Appendix: Recurrence Relations"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 245-248 页

# Appendix: Recurrence Relations

Here we include some theoretical facts about solving recurrence relations, needed in the chapter with the same title. This is by no means an exhaustive treatment of the topic, but it should suffice for the recurrence relations encountered in the chapter and the proposed problems.

Definition. A linear recurrence relation for a sequence $a_{n}$ is of the type

$$
a_{n}=c_{1}a_{n-1}+c_{2}a_{n-2}+\ldots+c_{k}a_{n-k}+b_{n}
$$

where $c_{1},c_{2},\ldots,c_{k},b_{n}$ may be functions of $\mathfrak{n}_{1}$ but not of the $a_{i}.$

For example, the recurrence relation for Catalan numbers, call them $C_{n}$ obeys the recurrence relation

$$
C_{n}=C_{1}C_{n-1}+C_{2}C_{n-2}+\ldots+C_{n-1}C_{1}
$$

is not a linear recurrence relation.

On the other hand, the recurrence for the Fibonacci numbers, usually denoted with $F_{n}.$ , satisfies the linear recursion

$$
F_{n}=F_{n-1}+F_{n-2}.
$$

Definition. A linear recurrence relations is called homogeneous if $b_{n}=0$

Obviously the Fibonacci numbers have a linear recurrence relations which is homogeneous.

Defnition. A linear recurrence relation has constant coefficients if all the $c_{i}$ are independent of $n,$

For example, the derangement number $D_{n}$ (permutations of the set $\{1,2,\ldots,n\}$ without any fixed points) satisfy the recurrence relation

$$
D_{n}=(n-1)(D_{n-1}+D_{n-2}).
$$

The methods for solving recurrence relations that we shall present will cover only recurrence relations with constant coefficients.

Before we move to state these results, a few more words are needed. A recurrence relation only gives us what the next term of the sequence; it does not provide any information about how the sequence starts. To pin the sequence down we need to include values for the first k terms ( see the definition of linear recurrence). As an example the Fibonacci sequence is determined by the initial values $F_{0}=F_{1}=1$ . On the other hand, the Lucas sequence obeys the same recurrence relations but it starts off with $L_{0}=2$ and $L_{1}=1$

Definition. The characteristic polynomial of homogeneous recurrence relations with constant coefficients $a_{n}=c_{1}a_{n-1}+c_{2}a_{n-2}+\ldots+c_{k}a_{n-k}$ is

$$
f(X)=X^{k}-c_{1}X^{k-1}-\ldots-c_{k-1}X-c_{k}.
$$

Theorem. If the characteristic polynomial of the recurrence relations has distinct roots $z_{1},\ldots,z_{m}$ , such that the multiplicity $ofz_{i}$ is $e_{i},\;\mathit{for}\;i=1,\ldots,m,$ then all the sequences having this characteristic polynomial can be written as linear combinations of

$$
\begin{aligned}{z_{1}^{n},nz_{1}^{n},\ldots,n^{e_{1}-1}z_{1}^{n};}\\ {z_{2}^{n},nz_{2}^{n},\ldots,n^{e_{2}-1}z_{1}^{n};}\\ {\ldots}\\ {z_{m}^{n},nz_{m}^{n},\ldots,n^{e_{m}-1}z_{1}^{n}.}\\ \end{aligned}
$$

Remark. Note that if all the roots are distinct, then $m=k,$ and any sequence obeying the recurrence relation is a linear combination of $z_{1}^{n},z_{2}^{n},...,z_{k}^{n}$

Remark. The specific linear combination is determined by the first k values of the sequence. The only difficulty is that the characteristic polynomial might not have explicit roots; for example $X^{3}-X-1$ compared to

$$
X^{3}-2X^{2}+X=X(X-1)^{2}.
$$

We can see how this knowledge can help us solve recurrence relations in the following example:

Example 136. Consider $a_{0}=-3,a_{1}=7$ with $a_{n}=2a_{n-1}+3a_{n-2}$ for $n\geq2$ Find a closed form for ${a_{n}}$

Solution. We can substitute into our recurrence

$$
\begin{aligned}a_{n}&=2a_{n-1}+3a_{n-2}\\c\cdot r^{n}&=2\cdot c\cdot r^{n-1}+3\cdot c\cdot r^{n-2}\end{aligned}
$$

This implies

$$
\begin{aligned}c\cdot r^{n}-2\cdot c\cdot r^{n-1}-3\cdot c\cdot r^{n-2}&=0\\r^{n}-2r^{n-1}-3r^{n-2}&=0\quad&(dividingbyc)\\r^{2}-2r-3&=0\quad&(dividingbyr^{n-2})\\(r-3)(r+1)&=0\end{aligned}
$$

This tells us that the roots of our characteristic polynomial are 3 and -1. Thus our recurrence is solved by $a_{n}=c_{1}3^{n}$ and $a_{n}=c_{2}(-1)^{n}$ for constants $c_{1},c_{2}$ . This gives us a general solution of

$$
a_{n}=c_{1}3^{n}+c_{2}(-1)^{n}.
$$

Notice that up to this point we haven't dealt with our initial conditions. These initial conditions allow us to determine the specific values of $c_{1}$ and $c_{2}$ we want. We note that

$$
\begin{aligned}-3&=a_{0}=c_{1}3^{0}+c_{2}(-1)^{0}=c_{1}+c_{2}\\7&=a_{1}=c_{1}3^{1}+c_{2}(-1)^{1}=3c_{1}-c_{2}.\end{aligned}
$$

This gives us a system of linear equations which we can solve to obtain $c_{1}=1$ and $c_{2}=-4$ . Thus our closed form for $a_{n}$ is

$$
a_{n}=3^{n}-4(-1)^{n}.
$$

For inhomogeneous constant coefficients recurrence relations we have the following

Theorem. If the sequence $a_{n}$ satisfies the recurrence relation

$$
a_{n}=c_{1}a_{n-1}+c_{2}a_{n-2}+\ldots+c_{k}a_{n-k}+b_{n},
$$

then ${a_{n}}$ can be written as $p_{n}+q_{n}$ where ${p}_{n}$ satisfies the homogeneous recurrence relation $p_{n}=c_{1}p_{n-1}+c_{2}p_{n-2}+\ldots+c_{k}p_{n-k}$ and $q_{n}$ is a particular solution.

Thus the only tricky part in solving inhomogeneous recurrence relations is finding a particular solution.

If $b_{n}$ is polynomial in $n$ of degree $d,$ then we can find a particular solution which is polynomial of degree at most d in $\mathfrak{n}.$ To find it, just plug it in the recurrence and identify the coefficients corresponding to the same powers of n and solve the linear system that arises. If $b_{n}$ is an exponential function and the base is not any of the roots of the characteristic polynomial, then we can find a particular solutions which is exponential function in n with the same base.

Example 137. Let's jump back to our earlier example with $a_{0}=-3,a_{1}=7,$ and $a_{n}=2a_{n-1}+3a_{n-2}$ . Let's change this recurrence instead to

$$
a_{n}=2a_{n-1}+3a_{n-2}+n-5.
$$

Now what is our solution?

Solution. The first thing to note is that we found our homogeneous solution $\left(^{\iota\iota}{p_{n}}^{n}\right)$ earlier, namely $p_{n}\;=\;c_{1}3^{n}+c_{2}(-1)^{n}$ . Now we just need to find a particular solution. Since our nonhomogeneous term is a linear polynomial, we'll guess a solution of the form $bn+c.$ Then we have

$$
bn+c=2[b(n-1)+c]+3[b(n-2)+c]+n-5=(5b+1)n-8b+5c-5.
$$

This tells us that $b=5b+1$ and $c=-8b+5c-5$ . Solving these yields $b=-\frac{1}{4}$ and $\begin{array}{r}{c=\frac{3}{4}.}\end{array}$ . Thus our particular solution is $\begin{array}{r}{q_{n}=-\frac{1}{4}n+\frac{3}{4}}\end{array}$

Finally we use our initial conditions to solve for the constants $c_{1}$ and $c_{z}$ We have

$$
a_{0}=-3=c_{1}+c_{2}+{\frac{3}{4}}\quad a_{1}=7=3c_{1}-c_{2}+{\frac{1}{2}}
$$

Solving yields $c_{1}=\frac{11}{16},c_{2}=-\frac{71}{16}$ . Thus, our overall solution is

$$
a_{n}={\frac{1}{16}}(11\cdot3^{n}-71\cdot(-1)^{n}-4n+3).
$$

As another example, if we want to solve the recurrence

$$
a_{n}=3a_{n-1}+3a_{n-2}+4^{n-2},
$$

since the characteristic polynomial is $X^{2}-3X-3$ and the base of $b_{n}=4^{n-2}$ is $4,$ we are looking for a particular solution of type $a_{n}=4^{n+A}$ . Thus we have to solve, after simplification of $4^{n-2}$ from both sides, $4^{A+2}=3\cdot4^{A+1}+3\cdot4^{A}+1$ Obviously this gives the solution $A=0$ and thus a particular solution is $a_{n}=4^{n}$

Since we do not want to turn this appendix in to a list of rules, the two cases above should suffice for the scope of this book. Let us also remark that solving recurrence relations with constant coefficients, either homogeneous or inhomogeneous, can be done also using the the generating function attached to the sequence, $f(X)=\sum_{n\geq0}a_nX^n$ . An example of this method is the beginning example of generating functions chapter.