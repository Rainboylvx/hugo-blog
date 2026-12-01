---
title: "Chapter 8 Induction"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 75-86 页

## Chapter 8

## Induction

Induction is a mathematical technique used to prove a claim is true for all integers greater than or equal to some fixed value (often for all nonnegative or all positive integers). When thinking about how a proof by induction works, it is often useful to imagine knocking over a line of dominoes; the basis for this metaphor will become clear as we investigate the proof procedure in more detail.

There are three key parts to a proof by induction: the base case, the induction hypothesis, and the inductive step. Suppose we have some statement we wish to prove for all n greater than or equal to some value.

• Base Case: For our base case, we show our statement is true for the smallest n value we are interested in (i.e., show we can knock over the first domino).

— The value of n we use for our base case is a specific number.

\- For most problems, your base case will be for n = 0 or n = 1. However, if you are told to prove something for $n\geq6.$ then your base case could be n = 6.

— Sometimes, it may be useful or even necessary to have more than one base case. Make sure you have enough in your base case to build on, but try to avoid creating more base cases than you need. Doing extra casework defeats the point of induction!

Induction Hypothesis: The induction hypothesis is the assumption that our claim is true for some positive integer n = k, where k is some integer greater than or equal to our base case value (i.e., assume we know we can knock over the kth domino).

– Why is this not assuming what we want to prove? There is a subtle but crucial distinction here between our statement we are trying to prove and our induction hypothesis, namely for which values of n we assert our claim is true. The induction hypothesis makes a claim about a single value of n; we do not want to specify the exact numerical value here, so we use k as a placeholder. Our statement, on the other hand, is the assertion that our claim is true for every integer value of n greater than or equal to our base case value.

This distinction is why the inductive step is important. If we stopped with our induction hypothesis, we wouldn't actually have proven anything.

– Be careful not to assume k has any special properties either here or in the inductive step. Assumptions like this result in you only proving the statement for values of n that have those special properties, not all possible n values.

• Inductive Step: We now show that if the induction hypothesis is true (i.e., the claim holds for k), then the statement must be true for $n=k+1$ as well (i.e., the dominos are arranged such that if the kth domino is knocked over, it knocks over the (k + 1)st domino).

\- Start with the $n=k+1$ case and break it down into smaller parts so you can use your induction hypothesis to prove it correct. Though it may be tempting, avoid starting with the case for $n=k$ and trying to build up to the $n=k+1$ case. For some problems building up from the smaller case will work, but in other scenarios it can cause you to miss subcases. Starting with a general instance of the $n=k+1$ case and then reducing it to a smaller size problem will ensure you have covered everything.

– Make sure you do not assume the $n=k+1$ case is true. If you do, you are assuming what you are trying to prove instead of actually proving it! How do we avoid this? As an example, if you are working with an equation, start with one side of the equation and manipulate the expression through a series of equalities to obtain the expression on the other side of your equation. Somewhere in you manipulations you will make use of your induction hypothesis.

Once we have completed these three parts, we're done! We have shown that our claim holds for some base value (for sake of example, let's say we have shown it is true for $n=1)$ . We also have shown that if our claim holds for some generic value n = k, it must hold for $n=k+1$ as well. This means since our claim holds for n = 1, it holds for $n=1+1=2$ But then since it holds for $n=2$ , it must also hold for $n=2+1=3$ And since it holds for $n=3$ , it also holds for $n=3+1=4$ etc. This is why it is important we do not assume anything about the specific value of k in our induction hypothesis or inductive step; leaving k as a generic placeholder variable allows us to set up this domino chain effect.

If you get stuck when approaching an induction problem, try plugging in small values in place of $\mathfrak{n}$ and look for a pattern to see what's going on. This is always a good starting point for problem solving, but it applies especially well to induction proofs!

To illustrate how each part of the proof works in practice, we examine the following well known identity.

${\mathrm{ Example 61. Prove that }}\sum_{i=1}^{n}i=1+2+3+\cdots+n={\frac{n(n+1)}{2}}.$

Solution. There are multiple ways to prove this result; here we proceed by induction on $n.$

Base Case: $(n=1)$ . Plugging in, we see

$$
\sum_{i=1}^{1}i=1={\frac{1\cdot2}{2}}
$$

so our base case holds.

Induction Hypothesis: Suppose the claim holds when $n=k;$ that is,

$$
\sum_{i=1}^{k}i=1+2+3+\cdots+k={\frac{k(k+1)}{2}}{\mathrm{ for some }}k\geq1.
$$

Inductive Step: Consider the left hand side of the equation when $n=k+1$

Our expression becomes $\sum_{i=1}^{k+1}i$ . Note that

$$
\sum_{i=1}^{k+1}i=(k+1)+\sum_{i=1}^{k}i.
$$

By our induction hypothesis, we know that

$$
\sum_{i=1}^{k}i={\frac{k(k+1)}{2}}.
$$

Substituting this in, we have

$$
\begin{aligned}\sum_{i=1}^{k+1}i&=k+1+\frac{k(k+1)}{2}=\frac{2k+2}{2}+\frac{k^{2}+k}{2}\\&=\frac{k^{2}+3k+2}{2}=\frac{(k+1)(k+2)}{2}\\&=\frac{(k+1)((k+1)+1)}{2}\end{aligned}
$$

Since we have shown $\sum_{i=1}^{k+1}i={\frac{(k+1)(k+2)}{2}}$ , we know that if the identity holds for $n=k.$ , it holds for $\bar{n}=k+1$ as well. By the mathematical principle of induction, this concludes our proof. $\square$

We can also apply induction to prove a result we've seen earlier:

Example 62. Prove the Binomial Theorem for $n\geq1$ using induction

$$
(x+y)^n=\sum_{j=0}^{n}\binom{n}{j}x^jy^{n-j}.
$$

Solution. We proceed by induction on n.

Base Case: $(n=1)$ We have

$$
(x+y)^{1}=x+y={\binom{1}{0}}x^{0}y^{1}+{\binom{1}{1}}x^{1}y^{0},
$$

so our base case holds.

Induction Hypothesis: Suppose for some $k\geq1$ , our claim holds when $n=k;$ that is, we have

$$
(x+y)^k=\sum_{j=0}^{k}\binom{k}{j}x^jy^{k-j}.
$$

Inductive Step: Consider the left hand side of our equation when $n=k+1$ We have

$$
(x+y)^{k+1}=(x+y)(x+y)^k=(x+y)\sum_{j=0}^{k}\binom{k}{j}x^{j}y^{k-j}
$$

by our induction hypothesis. Expanding and rearranging, we have

$$
\begin{align*}(x+y)^{k+1}&=\sum_{j=0}^{k}\binom{k}{j}x^{j+1}y^{k-j}+\sum_{j=0}^{k}\binom{k}{j}x^jy^{k-j+1}\\&=\sum_{i=1}^{k+1}\binom{k}{i-1}x^iy^{n-i+1}+\sum_{j=0}^{k}\binom{k}{j}x^jy^{k-j+1}\\&=\binom{k}{0}x^0y^{k+1}+\binom{k}{k}x^{k+1}y^0+\sum_{j=1}^{k}\left[\binom{k}{j}+\binom{k}{j-1}\right]x^jy^{k-j+1}.\end{align*}
$$

Using Pascal's Identity and the fact that

$$
{\binom{k}{0}}={\binom{k+1}{0}}={\binom{k}{k}}={\binom{k+1}{k+1}}=1,
$$

we simplify to yield

$$
\begin{align*}(x+y)^{k+1}&=\binom{k+1}{0}x^{0}y^{k+1}+\binom{k+1}{k+1}x^{k+1}y^{0}+\sum_{j=1}^{k}\binom{k+1}{j}x^{j}y^{k-j+1}\\&=\sum_{j=0}^{k+1}\binom{k+1}{j}x^{j}y^{k-j+1}\end{align*}
$$

as desired. By the principle of mathematical induction, this concludes our proof. $\square$

Example 63. For all $n>1$ and all sets $B,A_{1},A_{2},A_{3},\ldots,A_{n}$ , show

$$
(A_{1}\cap A_{2}\cap\cdots\cap A_{n})\cup B=(A_{1}\cup B)\cap(A_{2}\cup B)\cap(A_{3}\cup B)\cap\cdots\cap(A_{n}\cup B).
$$

Solution. Base Case: $(n=2)$ . We wish to show that

$$
(A_{1}\cap A_{2})\cup B=(A_{1}\cup B)\cap(A_{2}\cup B).
$$

We can do this directly by shading the corresponding regions of a Venn Diagram and noting that the result is the same for both sides of the equation.

![](images/08-Induction/page_78_image_14.jpg)

Induction Hypothesis: Suppose that when $n=k$ for some $k\geq2,$ our claim holds; that is, for any sets $B,A_{1},A_{2},\ldots,A_{k}$ , we have

$$
\left(A_{1}\cap A_{2}\cap\cdots\cap A_{k}\right)\cup B=\left(A_{1}\cup B\right)\cap\left(A_{2}\cup B\right)\cap\left(A_{3}\cup B\right)\cap\cdots\cap\left(A_{k}\cup B\right).
$$

Inductive Step: Consider the left hand side of our equation when $n=k+1$

$$
(A_{1}\cap A_{2}\cap\cdots\cap A_{k}\cap A_{k+1})\cup B.
$$

Let $C=A_{1}\cap A_{2}\cap\cdots\cap A_{k}$ . Then our expression becomes $(C\cap A_{k+1})\cup B.$ We know by our base case that this equals

$$
(C\cup B)\cap(A_{k+1}\cup B)=[(A_{1}\cap A_{2}\cap\cdots\cap A_{k})\cup B]\cap(A_{k+1}\cup B).
$$

Now we can apply our Induction Hypothesis to our first term to yield

$$
\left[\left(A_{1}\cup B\right)\cap\left(A_{2}\cup B\right)\cap\left(A_{3}\cup B\right)\cap\cdots\cap\left(A_{k}\cup B\right)\right]\cap\left(A_{k+1}\cup B\right)
$$

which is the same as

$$
(A_{1}\cup B)\cap(A_{2}\cup B)\cap(A_{3}\cup B)\cap\cdots\cap(A_{k}\cup B)\cap(A_{k+1}\cup B)
$$

as desired. Since we have not made any assumptions about our sets, we know our claim holds for any sets $B,A_{1},\ldots,A_{k},A_{k+1}$ . By the mathematical principle of induction, this concludes our proof. 0

Induction can also be applied when the claim we want to prove is not an equation. Let's look at some examples.

Example 64. Prove that for any $n\geq1,\mathrm{ a }2^{n}\times2^{n}$ board with any one unit cell removed can be exactly covered with non-overlapping L-shaped trominoes.

Solution. We proceed by induction on n.

Base Case: $(n=1)$ We have a $2\times2$ grid with one square removed. Regardless of which cell is removed, we are left with exactly 3 squares in an L-shape, which can be covered by a single tromino.

Induction Hypothesis: Suppose that our claim holds when $n=k$ for some $k\geq1$ ; that is, any $\overline{{2^{k}}}\times2^{k}$ grid with a single square removed can be tiled using L-shaped trominoes.

Inductive Step: Consider the board when $n=k+1\mathrm{ : a }2^{k+1}\times2^{k+1}$ grid with one square removed. We can divide this grid into four equally sized quadrants, each $\bar{2^{k}}\times2^{k}$ One of these quadrants contains the missing square; by our induction hypothesis, this quadrant can be tiled using L-shaped trominos. We place one tromino in the middle of our grid such that it covers a corner square of each of the remaining three quadrants. We can treat these covered cells as being removed from those quadrants, leaving us with three $2^{k}\times2^{k}$ grids with one square removed from each. By our induction hypothesis, we can tile each of these with L-shaped trominoes, so we have covered the entire grid with these trominoes. Thus, any $2^{k+1}\times2^{k+1}$ grid with a single cell removed can be exactly covered using L-shaped trominoes. By the principle of mathematical induction, this concludes our proof. $\square$

Sometimes we may want to prove a statement true only for a certain infinite subset of the integers (eg. positive odd integers, only integers with remainder 1 upon division by 4, etc.). In such a case, we write the desired value as a function of the variable we induct on and proceed from there. In the following example, we wish to prove a statement only for odd sized groups.

Example 65. Suppose that $n\geq3$ children are playing on a playground, each holding a custard pie. Suddenly every child throws his or her pie at the face of the child that is closest to them. Assume that all the distances between the children are distinct so this rule is well defined. Prove, by induction, that if n is odd, then at least one child has no pie thrown at him or her.

Solution. We let $n=2k-1$ to ensure we only look at odd n. We induct on k. Base Case: $(k=1)$ Note that the two children with the closest distance between them will throw their pies at each other. The last child throws her pie at one of those two, but is not pied. Thus our claim holds.

Induction Hypothesis: Suppose that for a group of $n=2k-1$ children for some $k\geq1$ , any arrangement results in at least one child not being pied.

Inductive Step: Consider the case of $n=2(k+1)-1=2k+1$ children. Let Alice and Bob be the two children with the shortest distance between them. Then Alice throws her pie at Bob and Bob throws his pie at Alice. Ignoring Alice and Bob, we know by our induction hypothesis that there must be some child Joe amongst the other $2k-1$ children who is not pied. This child also is not pied by Alice or Bob, and adding Alice and Bob back in will not cause another child to switch targets to Joe (a child could only switch his or her target to Alice or Bob). Thus Joe has no pie thrown at him. By the mathematical principle of induction, this concludes our proof. □

Example 66. A group of n people play a round-robin tournament. Each game ends in either a win or loss (there are no ties). Show that it is possible to label the players $P_{1},P_{2},P_{3},\ldots,P_{n}$ in such a way that $P_{1}$ defeated $P_{2},P_{2}$ defeated $P_{3},\ldots,$ and $P_{n-1}$ defeated $P_{n}$

Solution. We proceed by induction on n.

Base Case: $(n=2)$ In a two person tournament, one game is played with one player winning and the other losing. The winning player is labelled $P_{1}$ and the other player is labelled $P_{2}$ . This yields an ordering matching our criteria, so our base case holds.

Induction Hypothesis: Suppose that when $n=k$ for some $k\geq2,$ in any roundrobin tournament with k players we can label the players $P_{1},P_{2},P_{3},\ldots,P_{k}$ in such a way that $P_{1}$ defeated $P_{2},P_{2}$ defeated $P_{3},\dots,$ and $P_{k-1}$ defeated $P_{k}.$ Inductive Step: Consider a round-robin tournament with $k+1$ players. We will pick one player (Player $X)$ , and temporarily ignore him. Doing so, we are left with k players to consider, and by our induction hypothesis, there exists some ordering $P_{1}^{\prime},P_{2}^{\prime},\ldots,P_{k}^{\prime}$ such that $P_{1}^{\prime}$ defeated $P_{2}^{\prime},\ldots,P_{k-1}^{\prime}$ defeated $P_{k}^{j}.$ We need to find somewhere in this ordering to insert Player $x;$ if we can find such a placement, we will have an ordering of all $k+1$ players meeting our criteria.

If Player X was undefeated, we can take the ordering $X,P_{1}^{\prime},P_{2}^{\prime}\ldots,P_{n}^{\prime}$ and label the players accordingly. Otherwise, Player $x$ lost to at least one other player. Let $j$ be the largest index $1\leq j\leq n$ such that $P_{j}^{\prime}$ defeated Player $X$ Since $j$ is the largest such index, Player X must have won against $P_{j+1}^{\prime}$ (or $j=k)$ , and thus $\begin{array}{r}{P_{1}^{\prime},\ldots,P_{j}^{\prime},X,P_{j+1}^{\prime},\ldots,P_{k}^{\prime}}\end{array}$ is a valid ordering for our criteria. We can label the players in this order accordingly.

By the principle of mathematical induction, this concludes our proof.

Example 67. A group of n chickens are having a tournament where every chicken plays one game against every other competing chicken (life as a chicken gets boring). Every match ends in a win or loss for the players (i.e. there are no ties), the winner being the chicken who pecks the other first. We say a chicken u virtually pecks another chicken v if u pecks some other chicken w who pecked v. A chicken is called a King Chicken if, when the tournament ends, that chicken either pecked or virtually pecked every other chicken in the tournament. Prove that every tournament must have at least one King Chicken.

Solution. We prove this by induction on $n.$

Base Case: $(n=2)$ The smallest reasonable tournament is one with two chickens. One chicken must peck the other; this is the King Chicken. Thus any tournament with two chickens has a King.

Induction Hypothesis: Suppose that for $n=k,$ our claim holds; that is, any tournament of k chickens for some $k\geq2$ has a King Chicken.

Inductive Step: Consider a tournament with $k+1$ chickens. We will temporarily set aside one of them (say Chicken Little) and focus on the remaining k chickens. By our induction hypothesis, there must be some chicken among those k chickens that is a King for the sub-tournament of just those k chickens. Now we consider Chicken Little.

If Chicken Little is pecked by the King of the sub-tournament, that King is a King Chicken for the entire tournament.

If Chicken Little is pecked by some chicken that the King of the subtournament pecked, the King Chicken virtually pecks Chicken Little and thus is a King Chicken for the entire tournament.

The remaining case is where Chicken Little pecks the King of the subtournament but is not pecked by any chicken pecked by that King (i.e. Chicken Little pecks all the chickens pecked by the King of the sub-tournament). We claim that Chicken Little is a King Chicken in this case. Note that any chicken not pecked by Chicken Little was not pecked by the King of the subtournament either. Thus this chicken must have been pecked by some chicken the King of the sub-tournament pecked. Since Chicken Little pecks all chickens the King of the sub-tournament pecked, this implies Chicken Little virtually pecks this chicken, and thus Chicken Little pecks or virtually pecks all other chickens.

By the principle of mathematical induction, this concludes our proof. □

## Strong Induction

There are many variations on induction; we will discuss one common one ("strong induction") here.

• How is strong induction different from "normal" induction?

— The only change is in our induction hypothesis. Instead of assuming that our claim is true for $n=k$ with k being some integer greater than or equal to our base case value, we suppose that our claim is true for every integer greater than or equal to our base case value, but less than or equal to k.

For example, if our base case is n = 1, our induction hypothesis would suppose the claim is true for n = 1, n = 2, n = 3, .. ., n = k.

• Why is this proof method still valid?

\- At first glance, it seems like we're assuming a lot here. However, when we break down our induction hypothesis, we see that there is the exact same domino effect as with normal induction. We still start with our base case $(\mathrm{ say }n=1)$ . Next, we prove that if our claim holds true for every integer n with $1\leq n\leq k.$ , it holds true for $n=k+1$

Now we build up from our base case. Since our claim holds for every integer n with $1\leq n\leq1$ , it must hold for $n=1+1=2$ . Since it holds for n = 1 and $n=2$ , it holds for every integer $1\leq n\leq2$ and thus must also hold for 3. This pattern continues on forever.

• How do we know when to use strong induction versus normal induction? – There's no definitive rule that governs this, but you should generally default to normal induction. If you get to your inductive step (the $n=k+1$ case) and find that you can't figure out a way to reduce to the $n=k$ case, but you can figure out a way to reduce to a case (or multiple cases) for smaller values of $n_{r}$ it's likely that strengthening your assumption and taking advantage of strong induction will help

One typical application of strong induction is proving closed forms for sequences based on their recurrence relations. If you are not familiar with recurrence relations, the next section explores them in detail.

Example 68. Prove Binet's formula gives a closed form for the Fibonacci numbers:

$$
F_{n}=\frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^{n}-\left(\frac{1-\sqrt{5}}{2}\right)^{n}\right]
$$

Recall that the Fibonacci numbers are defined by $F_{0}=0,\ F_{1}=1$ and for $n\geq2,F_{n}=F_{n-1}+F_{n-2}$

Solution. Base Case: In order to use our recurrence, we will need two base cases: $n=0$ and $n=1$ . We have

$$
\frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^{0}-\left(\frac{1-\sqrt{5}}{2}\right)^{0}\right]=\frac{1}{\sqrt{5}}(1-1)=0=F_{0}
$$

and

$$
\frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^{1}-\left(\frac{1-\sqrt{5}}{2}\right)^{1}\right]=\frac{1}{\sqrt{5}}(\sqrt{5})=1=F_{1}.
$$

so our base cases hold.

Induction Hypothesis: Suppose that for all n such that $0\leq n\leq k-1$ , we know that Binet's formula gives us the nth Fibonacci number.

Inductive Step: Consider $F_{k}$ . We know by our recurrence that

$$
F_{k}=F_{k-1}+F_{k-2},
$$

and by our strong induction hypothesis we can apply Binet's formula to get

$$
\begin{aligned}F_{k}&=F_{k-1}+F_{k-2}\\&=\frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^{k-1}-\left(\frac{1-\sqrt{5}}{2}\right)^{k-1}\right]\\&+\frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^{k-2}-\left(\frac{1-\sqrt{5}}{2}\right)^{k-2}\right]\\&=\frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^{k-2}\left(\frac{3+\sqrt{5}}{2}\right)-\left(\frac{1-\sqrt{5}}{2}\right)^{k-2}\left(\frac{3-\sqrt{5}}{2}\right)\right]\\ \end{aligned}
$$

Note that

$$
\left({\frac{1+{\sqrt{5}}}{2}}\right)^{2}={\frac{3+{\sqrt{5}}}{2}}\qquad{\mathrm{ and }}\qquad\left({\frac{1-{\sqrt{5}}}{2}}\right)^{2}={\frac{3-{\sqrt{5}}}{2}}
$$

so this simplifies to

$$
F_{k}=\frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^{k}-\left(\frac{1-\sqrt{5}}{2}\right)^{k}\right]
$$

as desired. By the principle of mathematical induction, this concludes our proof. □

Example 69. Prove that every positive integer n has a binary representation. That is, show that every positive integer n can be expressed as

$$
n=c_{j}2^{j}+c_{j-1}2^{j-1}+\cdots+c_{2}2^{2}+c_{1}2^{1}+c_{0}2^{0}
$$

where each of the $c_{i}$ is either 0 or 1.

Solution. We proceed by strong strong induction on n.

Base Case: $(n=1)$ The number 1 is simply $1\cdot2^{0}$ , so it has a binary representation.

Induction Hypothesis: Suppose that for all n such that $1\leq n\leq k-1$ , n has a binary representation.

Inductive Step: We consider two cases for $n=k$ based on its parity. If k is odd, then $k-1$ is even, so $\frac{k-1}{2}$ is a positive integer less than k and by our induction hypothesis it must have some binary representation

$$
\frac{k-1}{2}=c_{j}2^{j}+c_{j-1}2^{j-1}+\cdots+c_{2}2^{2}+c_{1}2^{1}+c_{0}\cdot2^{0}.
$$

Multiplying by 2 gives us a binary representation for $k-1$

$$
k-1=c_{j}2^{j+1}+c_{j-1}2^{j}+\cdots+c_{2}2^{3}+c_{1}2^{2}+c_{0}\cdot2^{1}.
$$

Adding 1 yields our binary representation for k:

$$
k=c_{j}2^{j+1}+c_{j-1}2^{j}+\cdots+c_{2}2^{3}+c_{1}2^{2}+c_{0}\cdot2^{1}+1\cdot2^{0}.
$$

Suppose on the other hand that k is even. Note that $\frac{k^{2}}{2}$ is a positive integer less than $k,$ so we know by our induction hypothesis that it has some binary representation

$$
\frac{k}{2}=c_{j}2^{j}+c_{j-1}2^{j-1}+\cdots+c_{2}2^{2}+c_{1}2^{1}+c_{0}2^{0}.
$$

Multiplying through by $2,$ we get

$$
k=c_{j}2^{j+1}+c_{j-1}2^{j}+\cdots+c_{2}2^{3}+c_{1}2^{2}+c_{0}2^{1},
$$

which is a binary representation for k. Since every positive integer is either odd or even, by the principle of mathematical induction this concludes our proof. 0