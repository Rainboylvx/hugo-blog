---
title: "Chapter 14 Probabilities and Probabilistic Method"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 145-154 页

# Probabilities and Probabilistic Method

Probabilities provide another powerful way of reworking combinatorial problems. They provide a different language for doing counts. However some of the most amazing applications of probability to combinatorics arise because it provides a powerful extension of the Pigeonhole Principle.

We will only be concerned with probabilities on a finite set called the $S,$ sample space. In this case we can define a probability as follows.

Definition. A probability is a function $P:S\to[0,1]$ such that $\sum_{s\in S}P(s)=1$

In probabili a subset A of S is referred to as an event. The probability $ty,$ of an event is given by $P(A)=\sum_{s\in A}P(s)$ . Note that by definition $P(S)=1$ In most of our examples all $s\in S^{\prime}$ have the same probability. In this case we simply have $P(A)=\frac{|A|}{|S|}.$ Thus computing the probability of A is essentially the same as counting the elements of A.

is $S=\{1,2,3,4,5,6\}$ For example. if we are rolling a standard die, then the natural sample space , where we interpret $s\in S$ as meaning we roll the die and see s dots on the top face. If the die is fair, then each element of S will have probability. If we let $1/6.$ $A=\{1,3,5\}$ , then we can think of A as the event that we see an odd number of dots on the top face, and A11 , $P(A)=1/2$

All the ideas from counting extend to probabilities. If A is an event, then the complementary event, denoted , is the complement of A in  Then we $A^{\prime},$ $S.$ have $P(A^{\prime})=1-{P(A)}$ . If A and B are two events, then the simplest case of Inclusion-Exclusion becomes the formula $P(A\cap B)+P(A\cup B)=P(A)+P(B)$

One of the most important notions in probability is independence. 111 .

We say two events A and B are independent if $P(A\cap B)=P(A)P(B)$

To understand this definition, suppose you are told that A happened. Then the probability that B also happens in $P(A\cap B)$ . So the fraction of the time that B happens, given that A happened, is $\frac{P(A\cap B)}{P(A)}=P(B)$ . Hence telling you that A happens, gives you no information about whether B happened.

One of the most important applications of independence is that it lets us quickly build large sample spaces and probabilities on them. We can say something like: Roll a fair die 7 times, different rolls are independent. This means that the sample space is $\{1,2,3,4,5,6\}^{7}$ , with each factor corresponding to one of the rolls. If A is any set defined by fixing some coordinates and B is any set defned by fixing a disjoint set of coordinates, then A and B are independent. In this simple case, this just means each element has probability $1/6^{7}$

A function defined on S is called a random variable. For us, all random variables will have real values. In probability, random variables are usually denoted capital letters and often X, Y, or Z. Particular values that these random variables might take on are often denoted by the corresponding lower case letters. This notation arises because we might imagine doing some complicated experiment (roll a fair die 7 times) and reading off some number (the sum of the 7 rolls). We use X to talk about this quantity in the abstract, but x to talk about the value it took on in an actual instance of the experiment.

If X is a random variable on a sample space S, then we can also talk about probabilities for X, $\begin{array}{r}{P(X=x)=\sum_{s\in S:X(s)=x}P(s)}\end{array}$ , where the sum is taken over all elements $s\in S$ for which the random variable X takes on the value x. We can also talk about independence, two random variables X and Y are independent, if for all x and we have $y,$

$$
P(X=x{\mathrm{ and }}Y=y)=P(X=x)P(Y=y).
$$

The most important definition for random variables is their expected value. Definition. The expected value of random variable X is given by

$$
E[X]=\sum_{s\in S}X(s)P(s)=\sum_{x}xP(X=x),
$$

where in the second sum x ranges over all possible values of X.

In a technical sense that we cannot really get into here, if we repeated our experiment many times and recorded the values of the random variable for each of them, then the average of these observed values would be close to the expected value. The most important property of expected values is their linearity. If X and Y are random variables, then $E[X+Y]=E[X]+E[Y]$ The reader will recognize this as counting in two ways, just translated into probability language.

Let's start working through some examples and as we go along we will point out useful strategies.

Example 127. There are 30 students in class. What is the probability that two students share the same birthday? Assume that each of the 365 days are equally likely and different birthdays are independent.

Solution. It is easier to count the complementary event; namely all students having different birthdays. We consider a random order of students. Take the first student, and mark his birthday. Now move to the second; the probability that it has a different birthday from the first is $1-\frac{1}{365}$ and also mark it. Look at the third and now you have two marks in the calendar and thus the probability of a new mark is $1-\frac{2}{365}\cdot$ Thus in general we get for the $k+1-th$ student a probability of $1-{\frac{k}{365}}$ that his birthday does not match one already marked.

Since different birthdays are independent, the probability that all students have different birthdays is the product of these individual probabilities. Thus we get this probability is equal to $\prod_{k=1}^{29}\left(1-{\frac{k}{365}}\right)$ . If we compute this we get this is less than 0.3 and thus the probability of two students sharing the same birthday is at least 0.7. □

Example 128. Suppose you have a fair coin. What is the probability that you need to flip it n times until you obtain a head? Now imagine that you are paid n dollars if you get a head after exactly n flips. What is the expected payment you receive?

Solution. Note that since the coin is fair the probability of getting heads or tail is $\frac{1}{2}$ and flips are independent. To need n flips to get a head, the first $n-1$ throws you have to get tails and then hit a head. Using independence we obtain the probability to be $\frac{1}{2^{n}}$

The second part can be translated into what is the “expected number of $\operatorname{\mathsf{Hips}}^{\mathfrak{p}}$ . Having the probability from above, we have to compute

$$
E[F]=\sum_{n=1}^{\infty}{\frac{n}{2^{n}}}.
$$

We know from the generating function chapter, that

$$
\sum_{n=1}^{\infty}nX^{n}={\frac{X}{(1-X)^{2}}}.
$$

Plugging in $X={\frac{1}{2}},$ we obtain that $E[F]=2.$

Example 129. Shanille O'Keal shoots free throws on a basketball courts. She hits the first and misses the second, and thereafter the probability that she hits the next shot is equal to the proportion of shots she has hit so far. What is the probability she hits exactly 50 of her first 100 shots?

(Putnam 2002)

Solution. We show by induction on n that after n shots, the probability of having made any number of shots from 1 to $n-1$ is equal to $\frac{i}{n-1}.$ This is obvious for $n=2$ . Given the result for $n,$ then for $n+1$ we see that the probability of making i shots is split up in two parts

• She makes $i-1$ shots in the first n attempts and makes the $n+1-th$ shot. This gives us $\frac{i-1}{n}\cdot\frac{1}{n-1}.$

• She makes i shots in the first n attempts and misses the $n+1\cdot th$ shot. This gives us $\left(1-{\frac{i}{n}}\right)\cdot{\frac{1}{n-1}}$

Summing up we get $\left(1-{\frac{1}{n}}\right)\cdot{\frac{1}{n-1}}={\frac{1}{n}}$ , and the induction is complete. Thus the probability in our case is equal to ${\frac{1}{99}},$ □

Example 130. Show that among $2^{100}$ people, there do not necessarily exist 200 people who know each other, or 200 people such that no two are acquainted.

Solution. This is our first example of using probabilities to prove a Pigeonhole Principle-like result. The first trick here is to build the correct probability space.

If we had $n=2^{100}$ people, then we could record which pairs are acquainted by a graph, with n vertices corresponding to the people and an edge between two people if they are acquainted. Hence we want to describe a probability space for building random graphs.

Here is an easy way to do this, which works for this problem. Draw the n vertices. For each edge, we include the edge with probability $\frac{1}{2}$ with different edges independent. (You could imagine going through the graph one edge at a time. For each edge you flip a fair coin and you include the edge if you get heads and omit it if you get tails.)

Now let X be the random variable whose value is the number of $k=$ 200 element subsets for which either all k vertices are pairwise adjacent (the corresponding k people are all pairwise acquainted) or are all pairwise not iadiacent (the corresponding k people are all pairwise not acquainted). For:a particular k element subset A, let $X_{A}$ be the random variable that is 1 if those k elements are all pairwise adjacent or all pairwise not adjacent. Then $\textstyle X=\sum_{A}X_{A}$ and hence $\begin{array}{r}{E[X]=\sum_{A}E[X_{A}]}\end{array}$ . This sum has ${n\choose k}$ terms. The probability that all k vertices of A pairwise adjacent is $\frac{1}{2^{\binom{k}{2}\eta}}$ since we are specifying the outcome for $(k)$ flips. The probability that they are all pairwise not adjacent is the same. Hence $E[X_{A}]=2^{1-{\binom{k}{2}}}$ . Thus $E[X]={\binom{n}{k}}2^{1-{\binom{k}{2}}}$

The final step is to note that if this expected value is less than 1, then there must be some arrangement for which $X<1$ . But the values of X are nounegative integers, so this means $X=0$ . But an arrangement with $X=0$ is exactly what we wanted to show exists. The required computation is easy, we need to show that

$$
{\binom{2^{100}}{200}}<{\frac{(2^{100})^{200}}{200!}}
$$

is smaller than $2^{100\cdot199-1}$ . Thus we just need to show $200!>2^{99}$ , which is obvious. □

Example 131. In airplanes, the ticket indicates, among other things, the number of the chair in which the passenger should sit. Alice, the first passenger to enter the plane, with 100 chairs, lost her ticket. So she sat in a random chair. After this, each one of the other 99 passengers sat in his chair if it was empty or in a random empty chair if his own chair was not empty.

Let $P(k)$ be the probability that the k-th passenger to enter the plane sits in his own chair. Find an expression for $P(k)$ , as $2\leq k\leq100$

Solution. We will solve the problem for a general number n of passengers, and we will do this by using induction on n.

We claim that $P(k)={\frac{n+1-k}{n+2-k}}$ for $2\leq k\leq n$ . For this assume without loss of generality that passenger i has the assigned seat to be labeled with i.

For $n=2$ the statement is clear since $P(2)={\frac{1}{2}};$ he gets in his place, only if Alice chooses her spot.

Now for the induction step, choose a group of $n+1$ persons, with Alice entering first. Let $2\leq k\leq n+1$ . Let a be the label of the place chosen by Alice.

Obviously $P(a=i)={\cfrac{1}{n+1}}.$ We have the following conditional probabilities:

$P(k|a=k)=0$ ; since if Alice picked the k-th spot there is no way for the k-th person to sit in his place

• If $a=i>k$ or $a=1$ , then each of the persons $2,\ldots,k-1$ seats in his own spot and so does the k-th person

• If $a=i$ where $2\leq i\leq k-1$ . Then the passengers $2,\ldots,i-1$ can still occupy their places, but now person $i$ will have to choose a random spot in a group of $n{+}1{-}(i{-}1)=n{-}i{+}2$ persons. This group has at least two persons and person number k has now the label $k-(i-1)=k-i+1>1$ Therefore we may use the induction hypothesis to obtain that

$$
P(k|a=i)=\frac{n+2-i+1-(k-i+1)}{n+2-i+2-(k-i+1)}=\frac{n+2-k}{n+3-k}
$$

Now we have by summing up the information above

$$
\begin{aligned}&P(k)=\sum_{i\geq1}P(a=i)\cdot P(k|a=i)\\ &=\frac{1}{n+1}\left[(n+2-k)+\frac{n+2-k}{n+3-k}(k-2)\right]=\frac{n+2-k}{n+3-k}.\\ \end{aligned}
$$

Example 132. You have n coins $C_{1},C_{2},\ldots,C_{n}$ . The i-th coin has $\frac{1}{(2i+1)}$ chance of coming up heads. If you flip all the coins, what is the probability that an odd number of them come up heads?

(Putnam)

Solution. If we choose $\{k_{1},k_{2},\ldots,k_{2r+1}\}$ to be the coins that flipped turned heads, then the rest have to turn up tails. Thus we would have to compute the following daunting sum $\sum\prod_{i=1}^{2r+1}{\frac{1}{2k_{i}+1}}\prod_{j\neq k_{i}}{\frac{2j}{(2j+1)!}}$ for all possible choice of r and subsets of $\{1,2,\ldots,n\}$ . Again we used the fact that coin flips are independent.

The idea is to go back again to a generating function; namely

$$
f(X)=\prod_{i=1}^{n}\left({\frac{2i}{2i+1}}+{\frac{X}{2i+1}}\right)=\sum_{k=0}^{n}A_{k}X^{k}
$$

The daunting sum is just the of the odd indexed coefficients. Let us denote this sum with A and the sum of even indexed coefficients be B. Then $f(1)=1=A+B$ and $f(-1)=B-A$ . Thus $A=\frac{f(1)-f(-1)}{2}.$

It is easy to see that $f(1)=1$ and that $f(-1)=\prod_{k=1}^{n}\frac{2k-1}{2k+1}=\frac{1}{2n+1}.$

Thus the sought probability is $\frac{n}{2n+1}.$

Example 133. In the Duma, there are 1600 members who have formed 16000 committees of 80 persons each. Prove that one can find two committees having at least four members in common.

(Russia 1996) (Russia 1996)

(Russia 1996)

Solution. This is a typical situation in which the of expected value is useful. We are looking for pairs of committees and members in common. If we manage to prove that these expected values would be bigger than 3 then we win, there should two committees with at least four members in common.

So let's start setting up. We choose two committees randomly and uniformly. Let X be the random variable giving the number of people this committees have in common, and $X_{i}$ the random variable saying that the i-th person is a member of both committees.

Note the obvious $X=\sum_{i=1}^{1600}X_{i}$ and since $X_{i}$ are linearly independent we have $E[X]=\sum_{i=1}^{1600}E[X_{i}].$

Now the point is that $E[X_{i}]$ is easy to compute. Let be the number of $n_{i}$ committees of for which i is a member. Then $E[X_{i}]={\frac{\binom{n_{i}}{2}}{\binom{16000}{2}}}.$

The sum $\sum_{i=1}^{1600}n_{i}=16000\cdot80$ , each committee is counted 80 times, for each of its members. Thus the average value of the $n_{i}$ is $n=800$

The only thing left to do is use the convexity of the binomial function; we have

$$
\sum_{i=1}^{1600}E[X_i]\geq1600\cdot\frac{\binom{n}{2}}{\binom{16000}{2}}=\frac{80\cdot799}{15999}>3.9
$$

This ends the problem since we've obtained $E[X]>3.9.$

Example 134. Let S be a finite set of points in the plane such that no three of them are on a line. For each convex polygon P whose vertices are in $S,$ let $a(P)$ be the number of vertices of $P,$ and let $b(P)$ be the number of points of S which are outside P. A line segment, a point, and the empty set are considered as convex polygons of 2, 1, and 0 vertices respectively. Prove that for every real number x:

$$
\sum_{P}x^{a(P)}(1-x)^{b(P)}=1,
$$

where the sum is taken over all convex polygons with vertices in S.

(IMO Shortlist 2006)

Solution. Note that it suffices to prove the identity for $0<x<1$ , since we are dealing with a polynomial.

Color the points of S white and black, with the probability that a point is colored with black equal to x and different points colored independently Then if we look at a polygon $\mathcal{P}.$ , the probability that all its vertices are black and that all points outside of it are white is equal to $x^{a(P)}(1-x)^{b(P)}$

Thus the given sum is the expected number of polygons with all vertices black and only white points outside it. Since for any set of black vertices there is precisely only one such polygon, namely its convex hull, the expected value is equal to 1. The identity thus follows. $\square$

Example 135. Several chords are chosen on a unit circle with the sum of their lengths equal to 13. Prove that there a diameter which intersects at least 5 of the chords.

Solution. This is another typical example of using probabilities, this time in a geometric setting. This will require probabilities on an infinite sample space, but we will trust the reader is comfortable enough with probability that this is not a problem.

Let C be the set of chords and for $c\in C.$ , let $l(c)$ be its length.

Our sample space will be the set of diameters of the circle, with the “obvious" rotationally invariant probability distribution. Let X be the random variable which gives the number of chords cut by a diameter. For $c\in C_{1}$ let $X_{c}$ be the random variable that is 1 is the diameter cuts c and 0 otherwise. Then

$$
X=\sum_{c\in\mathcal{C}}X_{c}\quad{\mathrm{ and }}\quad E[X]=\sum_{c\in\mathcal{C}}E[X_{c}].
$$

Now $E[X_{c}]$ is just the probability that the diameter cut chord c. Viewed from the center of the circle, the chord c subtends a central angle of 2· arcsin $(\frac{l(c)}{2})$ The set of all diameters covers a range of π in central angles, so we get that the probability of crossing c is equal to $\frac{2}{\pi}\cdot\arcsin\left(\frac{l(c)}{2}\right)$ . Thus using that

arcsin $\begin{array}{r}{\ell(x)\geq x,}\end{array}$ we have

$$
E[X]=\sum_{c\in\mathcal{C}}\frac{2}{\pi}\cdot\arcsin\left(\frac{l(c)}{2}\right)\geq\sum_{c\in\mathcal{C}}\frac{2}{\pi}\cdot\frac{l(c)}{2}=\frac{1}{\pi}\sum_{c\in\mathcal{C}}l(c)>\frac{13}{\pi}\approx4.2.
$$

Thus there must be some point where $X>4.2$ , since is integer-valued there $X$ will be will be a point where X is at least 5. $\square$