---
title: "Chapter 13 Generating Functions"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 129-144 页

## Chapter 13

## Generating Functions

We already saw in Chapter 10 that when solving a counting problem with a free parameter $n,$ it is often helpful to think of the sequence $(a_{n})$ of all the answers. A generating function is another way to look at all these numbers simultaneously, by forming the function $f(X)=\sum a_{n}X^{n}$ . Generating funcn tions can also be used to record sets. For example, if A is a subset of the non-negative integers, then we can form the generating function $f(X)=\sum_{a\in A}X^{a}$

At first glance this may not seem very helpful, we have only rewritten the sequence in a different way. However, as you will soon learn in doing mathematics, rewriting things in a different way is often very helpful. In this case, we actually know quite a bit about functions (and if you have not already seen them, calculus and differential equations will teach you much more about them). One of the formulas you probably already know, which we will use extensively below is the infinite geometric series

$$
{\frac{1}{1-qX}}=\sum_{n=0}^{\infty}q^{n}X^{n}.
$$

We can also multiply functions. If $f(X)=\sum_{n}a_{n}X^{n}$ and $g(X)=\sum_{n}b_{n}X^{n}$ then

$$
f(X)\cdot g(X)=\sum_{n}\left(\sum_{k}a_{k}b_{n-k}\right)X^{n}.
$$

This formula for the product of two generating functions turns out to be incredibly powerful. Suppose $a_{n}$ is the number of ways to choose n (unordered) objects of type A and $b_{n}$ is the number of ways to choose $n$ (unordered) objects of type B. Then the coefficient $c_{n}=\sum a_{k}b_{n-k}$ of the product is the number k:

of ways to choose n unordered objects of type A or B. Using this an expert in generating functions can sometimes write down the generating function for a complicated sounding problem almost instantly. This is particularly true for problems involving partitions of the number n.

Another thing one can do with functions is to take the derivative. If $f(X)=\sum a_{n}X^{n}$ is a function, then its derivative is $f^{\prime}(X)=\sum_{n}na_{n}X^{n-1}$ n The full pöwer of derivatives is the subject of calculus, we will be content with just one basic identity, the product rule. If f and g are functions, then

$$
(f\cdot g)^{\prime}=f^{\prime}\cdot g+f\cdot g^{\prime}.
$$

Combining this with induction, gives a similar product rule for products of any number of factors.

There is one subtle detail we have not discussed. How should we interpret the X in our generating functions? In practice, we can always get by treating X as a sufficiently small number. For example, in the geometric series above, everything works out if $|X|<1/q.$ . Then the function on the left exists, the series on the right converges, and the two are numerically equal. However, one should be aware that there are examples where this is not good enough

The generating function for the sequence of factorials, $f(X)=\sum_{n=0}^{\infty}n!X^{n}$ does not make sense for any nonzero X. In some sense one has to treat X as infinitesimally small.

However you interpret X, the most important fact is that if two generating functions agree $\sum_{n}a_{n}X^{n}=\sum_{n}b_{n}X^{n}$ , then all their coefficients agree, $a_{n}=b_{n}$ for all n. We will often use this fact to extract a formula for $a_{n}$ from its generating function. Occasionally, we will use it to show that two counts give the same answer, even though we will not necessarily give a formula for this common answer.

Finally, let us note that we are just presenting the tip of an iceberg here. The generating functions we are using are sometimes called ordinary generating functions. There are many other forms of generating functions, each with their own area of application.

Example 116. Find the general term of the sequence

$$
a_{n+3}=-4a_{n+2}-a_{n+1}+6a_{n},n\geq0
$$

with the initial conditions $a_{0}=1,a_{1}=a_{2}=2$

Solution. We attach the generating function $f(X)=\sum_{n\geq0}a_{n}X^{n}$ . We have that

$$
\begin{align*}f(X)&=a_0+a_1X+a_2X^2+\sum_{n\geq0}a_{n+3}X^{n+3}\\&=a_0+a_1X+a_2X^2+X^3\sum_{n\geq0}(-4a_{n+2}-a_{n+1}+6a_n)X^n.\end{align*}
$$

Thus is we regroup terms carefully we note that we get the identity

$$
\begin{aligned}f(X)&=a_{0}+a_{1}X+a_{2}X^{2}-4Xf(X)-X^{2}f(X)+6X^{3}f(X)\\&+4X(a_{0}+a_{1}X)+a_{0}X^{2}.\end{aligned}
$$

All in all it follows

$$
f(X)=\frac{1+6X+11X^{2}}{1+4X+X^{2}-6X^{3}}=\frac{1+6X+11X^{2}}{(1-X)(1+2X)(1+3X)}.
$$

To finish up we use a technique which is called partial fraction decomposition which tells us that there should be some numbers $A,B,C$ such that

$$
\frac{1+6X+11X^{2}}{(1-X)(1+2X)(1+3X)}=\frac{A}{1-X}+\frac{B}{1+2X}+\frac{C}{1+3X}.
$$

It is easy to see what $A,B,C$ should be, namely if for example we want to find A we multiply both sides by $1-X$ and then plug in $X=1$ . Doing the computations we have $A=\frac{3}{2},B=-1,C=\frac{1}{2}$

Using the result (1) we get that

$$
f(X)=\sum_{n\geq0}\left({\frac{3}{2}}-(-2)^{n}+{\frac{(-3)^{n}}{2}}\right)X^{n}.
$$

Finally we apply the principle that if we have two representations of the same function, then the coefficients should agree.

Thus the general term is $a_{n}=\frac{3}{2}-(-2)^{n}+\frac{(-3)^{n}}{2}.$

Counting problems can be also solved elegantly using generating functions.

Example 117. In how many ways can we fill a basket with n fruits if we have the following constraints:

• The number of oranges is even.

• We can have at most three bananas.

• The number of pineapples is divisible by 4.

• There can be at most one watermelon.

• All fruits are bananas, oranges, pineapples, and watermelons.

Solution. Again let $f_{n}$ be the number of ways to fill the basket. Looking at the generating function $F(X)=\sum_{n\geq0}f_{n}X^{n}$ , since the basket is made from a combination of the fruits we can say that it is the product of the generating functions for choosing oranges, bananas, pineapples and watermelon.

The hypothesis that for oranges we have the number of choices to be even so the function is

$$
O(X)=1+X^{2}+\ldots+X^{2n}+\ldots={\frac{1}{1-X^{2}}}.
$$

For bananas, it is easy we have

$$
B(X)=1+X+X^{2}+X^{3}={\frac{1-X^{4}}{1-X}}.
$$

For pineapples, we have that since the number is divisible by 4, the generating function is

$$
P(X)=1+X^{4}+\ldots+X^{4n}+\ldots={\frac{1}{1-X^{4}}}.
$$

Finally for watermelons, we have $W(X)=1+X$

$$
F(X)=\frac{1}{1-X^{2}}\cdot\frac{1-X^{4}}{1-X}\cdot\frac{1}{1-X^{4}}\cdot(1+X)=\frac{1}{(1-X)^{2}}.
$$

Now we just need to know what is the power series expansion for ${\frac{1}{(1-X)^{2}}}.$ For this we introduce the generalized binomial coefficient, namely

$$
{\binom{\alpha}{n}}={\frac{\alpha(\alpha-1)\ldots(\alpha-n+1)}{n!}}
$$

for any α. Then we have the generalized binomial identity

$$
(1+X)^{\alpha}=\sum_{n\geq0}{\binom{\alpha}{n}}X^{n}.\tag{2}
$$

Now substitute in this relation $\alpha=-2$ and instead of X put $-X$ and we get

$$
{\frac{1}{(1-X)^{2}}}=\sum_{n\geq0}(n+1)X^{n}.
$$

Thus $f_{n}=n+1$ so there are $n+1$ ways to fill the basket.

Generating functions are very useful in showing combinatorial identities and computing sums. We begin first with a computational theorem that is going to be used in problems.

Theorem 7.

$$
\sum_{n\geq0}{\binom{n}{k}}X^{n}={\frac{X^{k}}{(1-X)^{k+1}}}\tag{3}
$$

Proof. We have that

$$
\sum_{n\geq0}{\binom{n}{k}}X^{n}=\sum_{n\geq0}{\binom{n+k}{k}}X^{n+k}=X^{k}\sum_{n\geq0}{\binom{n+k}{k}}X^{n}.
$$

Next we see that

$$
\begin{align*}\binom{n+k}{k}=\frac{(k+1)(k+2)\ldots(k+n)}{n!}\\=(-1)^n\frac{(-(k+1))(-(k+1)-1)\ldots(-(k+1)-n+1)}{n!}=(-1)^n\binom{-(k+1)}{n}.\end{align*}
$$

Thus

$$
\sum_{n\geq0}{\binom{n}{k}}X^{n}=X^{k}\sum_{n\geq0}{\binom{-(k+1)}{n}}(-X)^{n}={\frac{X^{k}}{(1-X)^{k+1}}}.
$$

Example 118. Let $n\in\mathbb{N}$ and consider all polynomials with coefficients {0, 1,2,3}. How many of these satisfy $P(2)=n?$

$(\mathrm{ All Soviet Mathematical Olympiad, 1986 })$

Solution. We let $a_{n}$ be the number of such polynomials and we will try to write down a formula for

$$
f(X)=\sum_{n\geq0}a_{n}X^{n}
$$

First, suppose we restrict to polynomials of degree at most d. Then the corresponding generating function would be

$$
f_{d}(X)=\sum_{P}X^{P(2)},
$$

where the sum runs over all polynomials $P(x)=c_{0}+c_{1}x+\cdots+c_{d}x^{d}$ with each $c_{k}\in\{0,1,2,3\}$ . We recognize this as a (d + 1)-fold sum over the possibilities of a single coefficient, and then we recognize this sum as a product of $d+1$ factors. This gives

$$
f_{d}(X)=\sum_{c_{0}=0}^{3}\sum_{c_{1}=0}^{3}\cdots\sum_{c_{d}=0}^{3}X^{c_{0}+2c_{1}+\cdots+2^{d}c_{d}}=\prod_{k=0}^{d}\left(1+X^{2^{k}}+X^{2\cdot2^{k}}+X^{3\cdot2^{k}}\right).
$$

Now we use the identity $\frac{1-a^{4}}{1-a}=1+a+a^{2}+a^{3}$ to obtain that

$$
f_{d}(X)=\prod_{k=0}^{d}\frac{1-X^{2^{k+2}}}{1-X^{2^{k}}}=\frac{(1-X^{2^{d+1}})(1-X^{2^{d+2}})}{(1-X)(1-X^{2})}.
$$

Now, every coefficient of $f_{d}(X)$ for exponents smaller than $X^{2^{d+1}}$ agrees with the corresponding coefficient of $f(X)$ . Hence as we let d grow, the left hand side becomes $f(X)$ . For the right hand side, if X is small enough $(|X|<1$ suffices), then the numerator tends to 1. Thus

$$
f(X)=\frac{1}{(1-X)(1-X^2)}=\frac{1}{(1-X)^2(1+X)}.
$$

We use again the partial fraction decomposition, so we must find $A,B,C$ such that

$$
\frac{1}{(1-X)^2(1+X)}=\frac{A}{1-X}+\frac{B}{(1-X)^2}+\frac{C}{1+X}.
$$

After solving it we find $A={\frac{1}{4}},B={\frac{1}{2}},C={\frac{1}{4}}.$

From the previous problem we know the expansion for ${\frac{1}{(1-X)^{2}}}.$

Putting it all together we have for our problem

$$
f(X)=\sum_{n\geq0}\left({\frac{1}{4}}+{\frac{(-1)^{n}}{4}}+{\frac{n+1}{2}}\right)X^{n}.
$$

Thus we get

$$
a_{n}=\left[{\frac{n}{2}}\right]+1.
$$

Example 119. We throw a regular die (which gives a number in $\{1,2,\ldots,6\})$ n times. What fraction of the possible rolls has the sums of the outcomes divisible by 5?

(IMC 1999)

Solution. For an arbitrary positive integer $k$ let $p_{k}$ the probability that the sum of the outcomes is k. We consider the generating function $f(X)=\sum_{k\geq1}p_{k}X^{k}$

We claim that we have the identity

$$
\sum_{k\geq1}p_{k}X^{k}=\left({\frac{X+X^{2}+X^{3}+X^{4}+X^{5}+X^{6}}{6}}\right)^{n}.
$$

This can be either seen using induction or we can reason that if $k=$ $c_{1}+\ldots+c_{n}$ with these numbers in the set $\{1,2,\ldots,6\}$ then the contribution to is and we notice that $X^{k}$ $\frac{1}{6^{n}}$ ${\frac{X^{k}}{6^{n}}}=\prod_{i=1}^{n}{\frac{\tilde{X^{c_{i}}}}{6}}$

What we are interested in finding is $\sum_{k}p_{5k}$ . Here comes into play the following useful trick, namely take $\omega$ a fifth root of unity.

The usefulness of this is the fact that

$$
f(1)+f(\omega)+f(\omega^{2})+f(\omega^{3})+f(\omega^{4})=5\sum_{k}p_{5k}.
$$

Now for $j\in\{1,2,3,4\}$ we have $\omega^{j}+\omega^{2j}+\omega^{3j}+\omega^{4j}+\omega^{5j}=0,$ Thus we get

$$
5\sum_{k}p_{5k}=1+{\frac{1}{6^{n}}}(\omega^{n}+\omega^{2n}+\omega^{3n}+\omega^{4n}).
$$

To sum up we get that the probability is $\frac{1}{5}-\frac{1}{6^{n}}$ for n not divisible by 5 and otherwise it is $\frac{1}{5}+\frac{4}{6^{n}}$ . For an arbitrary positive integer $k,$ let $p_{k}$ the fraction of rolls for which the sum of the outcomes is $k.$ We consider the generating function $f(X)=\sum_{k\geq1}p_{k}X^{k}$ . We claim that we have the identity

$$
\sum_{k\geq1}p_{k}X^{k}=\left({\frac{X+X^{2}+X^{3}+X^{4}+X^{5}+X^{6}}{6}}\right)^{n}
$$

This can be either seen using induction or we can reason as follows. Record a sequence of rolls as a string $(c_{1},c_{2},\ldots,c_{n})$ where $1\leq c_{j}\leq6$ Then

$$
k=c_{1}+c_{2}+\cdots+c_{n}\quad\mathrm{ and }\quad{\frac{X^{k}}{6^{n}}}=\prod_{i=1}^{n}{\frac{X^{c_{i}}}{6}},
$$

so we recognize the sum over all possible sequences of rolls as a product of n identical terms

$$
f(X)=\sum_{c_{1}=1}^{6}\sum_{c_{2}=1}^{6}\cdots\sum_{c_{n}=1}^{6}\frac{1}{6^{n}}X^{c_{1}+c_{2}+\cdots+c_{n}}=\left(\sum_{c=1}^{6}\frac{1}{6}X^{c}\right)^{n}.
$$

What we are interested in finding is $\sum_{k}p_{5k}$ . Here the following useful trick comes into $p\log_{2}$ namely plug in $X=\omega,{\overset{k}{\mathrm{ a }}}$ fifth root of unity. The reason this

is useful is the fact that

$$
f(1)+f(\omega)+f(\omega^{2})+f(\omega^{3})+f(\omega^{4})=\sum_{n}(1+\omega^{n}+\omega^{2n}+\omega^{3n}+\omega^{4n})p_{n}=5\sum_{k}p_{kk}
$$

where we have noticed that $1+\omega^{n}+\omega^{2n}+\omega^{3n}+\omega^{4n}$ is 5 if $n=5k$ is a multiple of 5, and is zero otherwise. This last identity also lets us compute $f(u^{j})$ easily. For $j\in\{1,2,3,4\}$ we have $\omega^{j}+\omega^{2j}+\omega^{3j}+\omega^{4j}+\omega^{5j}=0$ . Hence

$$
f(\omega^{j})=\left(\frac{\omega^{6j}}{6}\right)^{n}=\frac{\omega^{jn}}{6^{n}}.
$$

Thus we get

$$
5\sum_{k}p_{5k}=1+{\frac{1}{6^{n}}}(\omega^{n}+\omega^{2n}+\omega^{3n}+\omega^{4n}).
$$

To sum up, we get that the fraction is ${\frac{1}{5}}-{\frac{1}{6^{n}}}$ for n not divisible by 5 and otherwise it is $\frac{1}{5}+\frac{4}{6^{n}}$ $\square$

Next let us show how generating functions can be used in dealing with partitions of the natural numbers.

Example 120. For a set $s$ of nonnegative integers, let $r_{S}(n)$ denote the number of ordered pairs $(s_{1},s_{2}),s_{1},s_{2}\in S$ and $s_{1}\neq s_{2}$ such that $n=s_{1}+s_{2}$ Is it possible to partition the natural numbers into two sets A and B such that $r_{A}(n)=r_{B}(n)$ for all $n^{p}$

(Putnam 2003)

Solution. The answer is $\mathrm{{^{a}yes}^{\mathrm{{^{ij}}}}}$ . One could cleverly guess the correct partition and prove that it works. However, we will show how to use generating functions to find the partition. Assume without loss that $0\in A$ and consider the generating function of set A, $f(X)=\sum_{a\in A}X^{a}$ and the generating function of

set $B,g(X)=\sum_{b\in B}X^{b}$

Now the problem states that we should be looking at sums of the type $a_{i}+a_{j}$ with $a_{i}\neq a_{j}$ . Now this type of sum occurs naturally if we take $f^{2}(X)$ More explicitly, we have that

$$
f^{2}(X)=\sum_{a\in A}X^{2a}+2\sum_{n\in\mathbb{N}}r_{A}(n)X^{n}=f(X^{2})+2\sum_{n\in\mathbb{N}}r_{A}(n)X^{n}.
$$

Similarly,

$$
g^{2}(X)=\sum_{b\in B}X^{2b}+2\sum_{n\in\mathbb{N}}r_{B}(n)X^{n}=g(X^{2})+2\sum_{n\in\mathbb{N}}r_{B}(n)X^{n}.
$$

Thus the problem states that we should have

$$
f^{2}(X)-f(X^{2})=g^{2}(X)-g(X^{2}).
$$

We can rewrite this as

$$
f^{2}(X)-g^{2}(X)=f(X^{2})-g(X^{2})
$$

or

$$
(f(X)-g(X))(f(X)+g(X))=f(X^{2})-g(X^{2}).
$$

Now A and B form a partition of the natural numbers so

$$
f(X)+g(X)=\sum_{n\in\mathbb{N}}X^{n}={\frac{1}{1-X}}.
$$

Thus, if we denote with $h(X)=f(X)-g(X)$ , we have that

$$
h(X)=(1-X)h(X^{2}).
$$

Iterating this procedure, we find that

$$
h(X)=\prod_{i=1}^{n}\left(1-X^{2^{i}}\right)h(X^{2^{n}}).
$$

$\mathbb{H}[X]$ is small (and as usual $|X|<1{\mathrm{ suffices }})$ , then letting n get large $h(X^{2^{n}})$ will tend to $h(0)=f(0)-g(0)=1-0=1$ (since $0\in A)$ . Hence

$$
h(X)=\prod_{i=1}^{\infty}\left(1-X^{2^{i}}\right).
$$

Thus there is only one possibility for what h could be. If we expand this out, we will indeed see that every coefficient is either 1 or -1. The coefficient of $X^{n}$ is 1 if the binary expansion of n has an even number of ones (and therefore these numbers form $A)$ , and it is -1 if the binary expansion has an odd number of ones (and these numbers form B).

Alternatively, if we write $h=\sum_{n\in\mathbb{N}}c_{i}X^{i}.$ , then the relation

$$
h(X)=(1-X)h(X^{2})
$$

can be restated as $c_{2i}=c_{i}$ and $c_{2i+1}=-c_{i}$ . So if we start with $c_{0}=1$ , then it is easy to see that defining the coefficients by this recursion we get a sequence with values -1 and 1. $\square$

Example 121. Let n be a positive integer. Let $d(n)$ denote the number of partitions of n with distinct parts and let $o(n)$ equal the number of partitions of n with odd parts. Prove that $d(n)=o(n)$

Solution. Again the motto is that we want to prove such an equality then it suffices to show that the two sequences have the same generating function.

Let $D(X)=\sum_{n\geq1}d(n)X^{n}$ and $O(n)=\sum_{n\geq1}o(n)X^{n}.$

Looking at how we define these sequences we see that

$$
D(X)=\prod_{j=1}^{\infty}(1+X^{j})
$$

and

$$
O(X)=\prod_{k=1}^{\infty}(1+X^{2k+1}+X^{2(2k+1)}+\ldots+X^{n(2k+1)}+\ldots)=\prod_{k=1}^{\infty}{\frac{1}{1-X^{2k+1}}}.
$$

Next we can rearrange the terms in $D(X)$ as

$$
D(X)=\prod_{k=1}^{\infty}\prod_{i=1}^{\infty}(1+X^{2^{i}(2k+1)}).
$$

To finish let us note that

$$
\prod_{i=1}^{\infty}(1+X^{2^{i}(2k+1)})={\frac{1}{1-X^{2k+1}}}
$$

since for any l we have that

$$
(1-X^{2k+1})\prod_{i=1}^{l}(1+X^{2^{i}(2k+1)})=1-X^{2^{l+1}(2k+1)}
$$

and letting l go to infinity, and using the fact that $|X|<1$ we obtain that the term $1-\bar{X}^{2^{l+1}(2k+1)}$ will converge to 1 and we are done. $\square$

The general principle if we want to establish combinatorial identities is to prove that the two quantities stated in a given problem have the same generating function.

Example 122. Prove that $\sum_{k=0}^{m}{\binom{m}{k}}{\binom{n+k}{m}}=\sum_{k=0}^{m}{\binom{m}{k}}{\binom{n}{k}}2^{k}$ , using the generalized binomial identity (2).

Solution. We must prove

$$
\sum_{n=0}^{\infty}\sum_{k=0}^{m}{\binom{m}{k}}{\binom{n+k}{m}}X^{n}=\sum_{n=0}^{\infty}\sum_{k=0}^{m}{\binom{m}{k}}{\binom{n}{k}}2^{k}X^{n}.
$$

For the left hand side, we have

$$
\begin{align*}\sum_{m=0}^{\infty}\sum_{k=0}^{m}\binom{m}{k}\binom{n+k}{m}X^{n}&=\sum_{k=0}^{m}\binom{m}{k}\frac{1}{X^{k}}\sum_{n=0}^{\infty}\binom{n+k}{m}X^{n+k}\\&\overset{(3)}{=}\sum_{k=0}^{m}\binom{m}{k}\frac{1}{X^{k}}\frac{X^{m}}{(1-X)^{m+1}}\\&=\frac{X^{m}}{(1-X)^{m+1}}\sum_{k=0}^{m}\binom{m}{k}\frac{1}{X^{k}}\\&=\frac{X^{m}}{(1-X)^{m+1}}\left(1+\frac{1}{X}\right)^{m}\\&=\frac{(X+1)^{m}}{(1-X)^{m+1}}.\end{align*}
$$

For the right hand side, we have

$$
\begin{align*}\sum_{m=0}^{\infty}\sum_{k=0}^{m}\binom{m}{k}\binom{n}{k}2^{k}X^{n}&=\sum_{k=0}^{m}\binom{m}{k}2^{k}\sum_{n=0}^{\infty}\binom{n}{k}X^{n}\\&=\sum_{k=0}^{m}\binom{m}{k}2^{k}\frac{X^{k}}{(1-X)^{k+1}}\\&=\frac{1}{1-X}\sum_{k=0}^{m}\binom{m}{k}\left(\frac{2X}{1-X}\right)^{k}\\&=\frac{1}{1-X}\left(1+\frac{2X}{1-X}\right)^{m}\\&=\frac{(X+1)^{m}}{(1-X)^{m+1}}.\end{align*}
$$

This finishes the problem since both sides have the same generating function.$\square$

Example 123. Find $\sum_{\stackrel{a_{1}+\ldots+a_{k}=n}{a_{1},a_{2},\cdots,a_{k}>0}}a_{1}a_{2}\ldots a_{k}.$ , where n is a natural number and

the sum is taken over all partitions of it. Solution. Let $s_{n}$ be the sum in question. We want to determine the generating function of his sequence, namely $f(X)\:=\:\sum_{n}s_{n}X^{n}$ . Observe that we can rewrite f as

$$
\begin{array}{l}{{f(X)=\displaystyle\sum_{k\geq0}\sum_{n\geq0}\sum_{\stackrel{a_{1}+\ldots+a_{k}=n}{a_{1},a_{2},\ldots,a_{k}>0}}a_{1}\ldots a_{k}X^{a_{1}+\ldots+a_{k}}}}\\ {{\displaystyle\quad=\sum_{k\geq0}\sum_{a_{1}>0}\sum_{a_{2}>0}\ldots\sum_{a_{k}>0}a_{1}\ldots a_{k}X^{a_{1}+\ldots+a_{k}}}}\\ {{\displaystyle\quad=\sum_{k\geq0}\left(\sum_{a}aX^{a}\right)^{k}.}}\end{array}
$$

Now if we use Theorem 7 for $k=1$ , we get that

$$
\sum_{i\geq0}iX^{i}={\frac{X}{(1-X)^{2}}}.
$$

So our generating function is

$$
\begin{aligned}f(X)&=\sum_{k\geq0}\frac{X^k}{(1-X)^{2k}}=\sum_{k\geq0}(X(1-X)^{-2})^k\\&=\frac{1}{1-X(1-X)^{-2}}=\frac{(1-X)^2}{(1-X)^2-X}\\&=1+\frac{X}{X^2-3X+1}.\end{aligned}
$$

We can use partial fractions to extract an explicit formula for $s_{n}$ Since we want to use the infinite geometric series, we factor the denominator as $(1-r_{1}X)(1-r_{2}X)$ . This means we need $1/r_{1}$ and $1/r_{2}$ to be the roots of $X^{2}-3X+1=0$ . Hence $r_{1}$ and $r_{2}$ are the roots of the reversed polynomial (which in this case is the same by symmetry) $t^{2}-3t+1=0$ . Thus we find

$$
r_{1}={\frac{3+{\sqrt{5}}}{2}}\quad{\mathrm{ and }}\quad r_{2}={\frac{3-{\sqrt{5}}}{2}}.
$$

Either by the usual trick of multiplying both sides by $1-r_{j}X$ and plugging in $X=1/r_{j}$ or by the sneaky trick of rewriting the numerator as

$$
X={\frac{(1-r_{2}X)-(1-r_{1})X}{r_{1}-r_{2}}},
$$

we get

$$
\begin{aligned}\frac{X}{\left(X^{2}-3X+1\right)}&=\frac{X}{\left(1-r_{1}X\right)\left(1-r_{2}X\right)}\\&=\frac{1}{r_{1}-r_{2}}\cdot\frac{1}{1-r_{1}X}-\frac{1}{r_{1}-r_{2}}\cdot\frac{1}{1-r_{2}X}.\end{aligned}
$$

:Thus $f(X)=1+\sum_{k=0}^{\infty}{\frac{r_{1}^{k}-r_{2}^{k}}{r_{1}-r_{2}}}\cdot X^{k}.$ , and we obtain that $s_{n}=\frac{r_{1}^{n}-r_{2}^{n}}{r_{1}-r_{2}}$

You can get a better formula than this if you note that

$$
r_{1}=\left({\frac{1+{\sqrt{5}}}{2}}\right)^{2}\quad{\mathrm{ and }}\quad r_{2}=\left({\frac{1-{\sqrt{5}}}{2}}\right)^{2}
$$

are the squares of the roots of $t^{2}-t+1$ , the characteristic polynomial for the IFibonacci recursion. Then we find

$$
s_{n}={\frac{1}{\sqrt{5}}}\left(\left({\frac{1+{\sqrt{5}}}{2}}\right)^{2n}-\left({\frac{1-{\sqrt{5}}}{2}}\right)^{2n}\right)=F_{2n}.
$$

The reader is encouraged to reprove this last formula using the generating: function $\frac{X}{1-X-X^{2}}$ for the Fibonacci numbers. $\square$

Example 124. Let $n\geq3$ a positive integer. We say that a subset $A\subset$ $\{1,2,\ldots,n\}$ is even if the sum of its elements is even. Otherwise we call that: subset odd. By convention, we define the sum of the empty set to be 0, so it is even.

a) How many even and odd subsets does $\{1,2,\ldots,n\}$ have?

b) Find the sum of the elements of the even, respectively of the odd subsets of $\{\vec{1},\vec{2},\ldots,n\}$

(Romania, TST 1994)

Solution. Consider the generating function

$$
f(X)=\prod_{k=1}^{n}(1+X^{k}).
$$

If we expand it out, we can write it as

$$
f(X)=\sum_{A\subset\{1,2,\ldots,n\}}X^{\sigma(A)},
$$

where we define $\sigma(A)$ to be the sum of elements of the subset A of $\{1,2,\ldots,n\}$

Next, we see how we detect even and odd sums. The idea is to take $X=-1$ , then $(-1)^{\sigma(A)}=1$ if A is an even subset and -1 if A is an odd subset. Thus $f(-1)$ gives us the difference between the number of even and odd subsets. Since $f(-1)=0$ , we have the numbers are the same, namely $2^{n-1}$

Now for part b), we need to find sums of elements and the way to do it is to notice that if you have $X^{\sigma(A)}$ there is and easy way to obtain $\sigma(A)$ , namely take derivative. Using this we have that

$$
f^{\prime}(X)=\sum_{A\subset\{1,2,\ldots,n\}}\sigma(A)X^{\sigma(A)-1}.
$$

On the other hand, since $f$ is a product of n factors, we can obtain its derivative from the product formula. From the product formula for a product of two factors and induction, we see that the derivative of a product of n terms will be a sum of n terms, where in each term we take the derivative of one of the factors. In this case we can write this as

$$
f^{\prime}(X)=\prod_{k=1}^{n}(1+X^{k})\cdot\sum_{k=1}^{n}\frac{kx^{k-1}}{1+X^{k}}
$$

Denoting by E the sum of elements of even subsets and by O the sum of elements of odd subsets, we have that $f^{\prime}(1)=O+E$ and $f^{\prime}(-1)=O-E.$ It is easy to compute $f^{\prime}(1)=2^{n-1}(1+2+\ldots+n)=n(n+1)2^{n-2}.$ . To compute $f^{\prime}(-1)$ , note that, for $n\geq3.$ , there are at least two factors of f that vanish at $X=-1$ , hence after using the product rule every summand still has at least one term that vanishes at $X=-1$ and hence $f^{\prime}(-1)=0$ Thus we obtain $E=O=n(n+1)2^{n-3}$ $\square$

Example 125. Out of the 90-element subsets of $\{1,2,\ldots,2014\}$ are there more with an even sum of elements or more with an odd sum of elements? Moreover, find a precise count.

Solution. The prototype of the generating function we should consider is 2014

$\prod_{j=1}(1+y^{j}X)$ . We will use y to filter the even and odd sums, by setting it to

1 and -1. The key is to notice that the coefficient of $X^{90}$ in this product is equal to

$$
\sum_{1\leq j_{1}<j_{2}<\ldots<j_{90}\leq2014}y^{j_{1}+j_{2}+\ldots j_{90}}.
$$

Let A be the number of subsets with even sum and B the number of subsets with odd sum. Then if we plug in $y=1$ , the coefficient of $X^{90}$ will be $A+B$ and if we plug in $y=-1$ , the coefficient of $X^{90}$ will be $A-B$ . We just need to compute these coefficients.

If we plug in $y=1$ , the product becomes $(1+X)^{2014}$ , and we read off the coefficient of $X^{90}$ as $A+B=\binom{2014}{90}$

If we plug in $y=-1$ , the product becomes

$$
\prod_{j=1}^{2014}(1+(-1)^jX)=(1+X)^{1007}(1-X)^{1007}=(1-X^2)^{1007},
$$

since there 1007 odd numbers and 1007 even numbers between 1 and 2014. The $X^{90}$ term in this polynomial is

$$
A-B=\binom{1007}{45}(-X^2)^{45}=-\binom{1007}{45}X^{90}.
$$

Thus $B-A=\binom{1007}{45}>0$ so there are more subsets with an odd sum of elements. Adding and subtracting these two formulas gives

$$
B=\frac{1}{2}\left(\binom{2014}{90}+\binom{1007}{45}\right)\quad and\quad A=\frac{1}{2}\left(\binom{2014}{90}-\binom{1007}{45}\right).
$$

Finally it is time for a difficult problem. This was the sixth problem on the IMO contest that year, and this solution given by Nikolai Nikolov, received a special prize. It uses the usual trick of plugging in a root of unity, but with a clever approach that simplifies the argument.

Example 126. Fix a prime $p>2$ . Find the number of p-element subsets of $\{1,2,\ldots,2p\}$ with sum of the elements divisible by $p.$

(IMO 1996)

Solution. Let us look again at the generating function $\prod_{j=1}^{2p}(X-y^{j})$ . Now if we look at the coefficient of $X^{p}$ this is equal to

$$
-\sum_{1\leq j_{1}<j_{2}<\ldots<j_{p}\leq2p}y^{j_{1}+j_{2}+\ldots j_{p}}.
$$

We see that we need something that detects sums modulo $p$ in the exponent. The gadget that does this is the $p$ th root of unity call it $\varepsilon.$

If we denote with $a_{i}$ the number of p-element subsets with sum congruent to i modulo $p,$ for $0\leq i\leq p-1$ , then we get that coefficient of $X^{p}$ in $\prod_{j=1}^{2p}(X-\varepsilon^{j})$ is equal to

$$
-(a_{0}+a_{1}\varepsilon+\ldots+a_{i}\varepsilon^{i}+\ldots+a_{p-1}\varepsilon^{p-1}).
$$

On the other hand we have that

$$
\prod_{j=1}^{2p}(X-\varepsilon^j)=((X-1)(X-\varepsilon)\ldots(X-\varepsilon^{p-1}))^2=(X^p-1)^2=X^{2p}-2X^p+1.
$$

Thus

$$
a_{0}+a_{1}\varepsilon+\ldots+a_{i}\varepsilon^{i}+\ldots+a_{p-1}\varepsilon^{p-1}=2.
$$

This means that $\varepsilon$ is a root of the polynomial

$$
a_{0}-2+a_{1}X+\ldots+a_{p-1}X^{p-1}.
$$

The minimal polynomial of $\varepsilon$ is $X^{p-1}+X^{p-2}+\ldots+X+1$ and this implies

$$
X^{p-1}+X^{p-2}+\ldots+X+1|a_{0}-2+a_{1}X+\ldots+a_{p-1}X^{p-1}.
$$

Since these two polynomials have the same degree it follows that there is a λ such that

$$
\lambda(X^{p-1}+X^{p-2}+\ldots+X+1)=a_{0}-2+a_{1}X+\ldots+a_{p-1}X^{p-1}.
$$

We obtain that $a_{0}-2=\lambda$ and $a_{i}=\lambda,$ for $i\geq1$ . Finally note that for every p-element subset of $\{1,2,\ldots,2p\}$ we have some residue modulo $p$ for the sum of elements, so

$$
a_{0}+a_{1}+\ldots+a_{p}={\binom{2p}{p}}.
$$

Putting it together, we get that

$$
a_{0}=\frac{\displaystyle\binom{2p}{p}-2}{p}+2.
$$

0