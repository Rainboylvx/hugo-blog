---
title: "Chapter 5 Pascal’s Triangle and the Binomial Theorem"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 49-58 页

## Chapter 5

# Pascal's Triangle and the Binomial Theorem

Pascal's Triangle is a fascinating construction. In this chapter we will barely begin to describe its many wonders. Before this chapter is over, we will see several example of a powerful prood technique, and we will learn why the entries in Pascal's Triangle are called "binomial coefficients."

$$
\begin{aligned}&n=0\colon\quad&1\quad&1\quad&1\\&n=1\colon\quad&1\quad&1\quad&1\quad&1\\&n=2\colon\quad&1\quad&2\quad&1\quad&1\\&n=3\colon\quad&1\quad&3\quad&3\quad&1\quad&1\\&n=4\colon\quad&1\quad&4\quad&\boxed{6}\quad&4\quad&1\\ \end{aligned}
$$

Pascal's Triangle. The rows start with $n=0,$ , and the entries in each row start with $k=0$ . For example, entry 2 of row 4 (the boxed entry) is ${\binom{4}{2}}=6.$

The top row (row $n=0)$ has just one entry, 1. After that, each row n has $n+1$ entries, and the first and last entry (entries $k=0$ and $k=n)$ are each 1. Aside from these 1's, every entry is the sum of the two entries above it.

We see that entry k in row n is exactly (n). (This is why we number our rows starting with 0 and the entries of each row starting with 0.)

Why is this the case? It turns out that when $n\geq2$ and $0<k\leq n$

$$
{\binom{n}{k}}={\binom{n-1}{k}}+{\binom{n-1}{k-1}}.
$$

(Pascal's Identity)

Since binomial coefficients follow the same rule as we have used to construct the triangle (and since $\textstyle{\binom{n}{0}}={\binom{n}{n}}=1$ for every n), every new entry we create is the appropriate binomial coefficient!

Of course, we still need to prove Pascal's Identity. There are many ways to prove it. One way is to use algebra, starting with the formula we saw earlier

$$
{\binom{n}{k}}={\frac{n!}{k!(n-k)!}}.
$$

You can check this proof for yourself. Instead, we offer a combinatorial argument.

The idea behind the proof is to define a set, then count its members in two different ways. The two expressions we find must be equal since they count the same set! This is sometimes called the "double counting" method, and it is an essential technique in combinatorics.

Let's state our theorem formally.

Theorem 4. (Pascal's Identity)

$$
\binom{n}{k}=\binom{n-1}{k}+\binom{n-1}{k-1}\text{ for all }0<k\leq n.
$$

$\square$

Some people define the expression $\binom{n}{k}$ even when k is not in the range from 0 to n by saying $\binom{n}{k}=0$ whenever $k<0$ or $k>n.$ . If we use this definition, Theorem 4 applies more generally: It is true when $n\geq1$ and k is any integer. For simplicity (and so our counting makes sense), our proof will assume $0<k\leq n$

Proof. How many ways are there to form a committee of size k from a class of n students?

Answer 1: We need to pick k people from a set of n different people. Each person can be chosen at most once, and the order in which we choose the representatives does not matter. This gives us a result of $\binom{n}{k}$

Answer 2: Let's focus on one particular student in the class (say Jenny). This is where our assumption that $n\geq1$ is important, as otherwise we would not be able to select Jenny! There are two possibilities - either Jenny is on the committee, or she is not. If she is, we need to pick $k-1$ other students from the remaining $n-1$ students to complete the committee; we can do this in $\textstyle{\binom{n-1}{k-1}}$ ways. Otherwise, she is not on the committee, and we must pick all k members from the remaining $n-1$ students, which can be done in ${n-1\choose k}$ ways. By the Sum Rule, this means the total number of ways to create a committee is ${\binom{n-1}{k}}+{\binom{n-1}{k-1}}$

Since we have two expressions that count the same thing, they must be equal. Thus, we have shown that

$$
{\binom{n}{k}}={\binom{n-1}{k}}+{\binom{n-1}{k-1}}
$$

as desired.

Committee-forming arguments like this one are a good technique to keep in mind when trying to prove combinatorial identities involving binomial coefficients. Another common type of argument involves North-East lattice paths, which we saw previously in Example 14. We can give an alternate proof of Pascal's Identity using a lattice path argument as follows:

Proof. How many North-East lattice paths are there from the origin $(0,0)$ to $(k,n-k)?$

Answer 1: We take a total of n steps in our path, of which k are to the right and $n-k$ are up. There are $(\frac{n}{k})$ ways to choose which k of our steps are to the $\mathrm{ right };$ the other $n-k$ steps are up.

Answer 2: We look at two cases: the case where the last step is up and the case where the last step is to the right.

If the last step is up, the point we visit immediately prior to $(k,n-k)$ is $(k,n-k-1)$ . The number of lattice paths from $(0,0)$ to $(k,n-k-1)$ is ${n_{k}^{{-}1}})$ (we take a total of $n-1$ steps and choose k to be to the right).

If the last step is to the right, the point we visit immediately prior to $(k,n-k)$ is $(k-1,n-k)$ . The number of lattice paths from $(0,0)$ to $(k-1,n-k)$ is ${\binom{n-1}{k-1}}$ (we take a total of $n-1$ steps and choose $k-1$ to be to the right) Since these are our only two cases, we apply the Sum Rule to find that there are ${\binom{n-1}{k}}+{\binom{n-1}{k-1}}$ total North-East lattice paths from $(0,0)$ to $(k,n-k)$

Since we have two expressions that count the same thing, they must be equal. Thus, we have shown that

$$
{\binom{n}{k}}={\binom{n-1}{k}}+{\binom{n-1}{k-1}}
$$

as desired.

$\square$

Pascal's Triangle has many interesting properties beyond Pascal's Identity. For example, let's look at what happens if we take the sum of a row of Pascal's Triangle. (We have seen part of this argument before in Example 5.)

Example 36. Use a counting argument to show that the sum of the elements of row n of Pascal's triangle is $2^{n}$ . That is,

$$
\sum_{k=0}^{n}{\binom{n}{k}}={\binom{n}{0}}+{\binom{n}{1}}+\cdots+{\binom{n}{n}}=2^{n}.
$$

Solution. How many committees (of any size) can be formed from a class of n students?

Answer 1: We know that the number of ways to form a committee of size k from a group of n people is $(h)$ . Now we simply have to sum over all possible values of $k.$ Our committee could have as few as zero members or as many as all n people in the class, so k ranges from $0$ to $\mathfrak{n}.$ Thus we have

$$
{\binom{n}{0}}+{\binom{n}{1}}+{\binom{n}{2}}+\cdots+{\binom{n}{n}}=\sum_{k=0}^{n}{\binom{n}{k}}.
$$

Answer 2: For each person, we have two possibilities - either the student is on the committee or he is not. We must make this decision for each of the n students. By the Product Rule the number of ways we can do this is $2^{n}$

Since we have two expressions that count the same thing, they must be equal. Thus, we have shown that

$$
\sum_{k=0}^{n}{\binom{n}{k}}=2^{n}.
$$

as desired.

□

Notice that we could just as easily have framed our proof here in terms of the question “How many subsets of $\{1,2,\ldots,n\}$ are there?"(which is how we saw the quesiton posed in Example 5). How we describe the set of objects we are counting does not matter as long as it is the appropriate size. Generally you can come up with your set to count based on one side of the equation you are trying to prove, then the challenge is finding a counting procedure that will yield the other side.

Now let's turn our attention to the diagonals of Pascal's Triangle. We cal this result the "Hockey Stick Theorem" (try circling all the numbers involved in the identity in Pascal's Triangle and you'll see why). There is an algebraic proof that can be done by appealing to Pascal's identity which we do not include here. We will, however, provide both a committee-forming proof as well as a lattice path version of the proof.

Theorem 5. (Hockey Stick Theorem) If $n\geq k\geq0,$ , then

$$
{\binom{k}{k}}+{\binom{k+1}{k}}+{\binom{k+2}{k}}+\cdots+{\binom{n}{k}}={\binom{n+1}{k+1}}.
$$

Proof. How many ways are there to pick a $k+1$ person hockey team from $n+1$ players (wearing jerseys numbered 1 to $n+1)?$

Answer 1: This is simply the number of ways to choose $k+1$ people from a set of $n+1$ distinct players, which we know is ${\textstyle{\binom{n+1}{k+1}}}$

Answer 2: Let's suppose the highest jersey number of a player on the team is $r+1$ . Then we know that the other k players must have jersey numbers $r$ or lower, so we can choose them in $(h)$ ways. We know $r+1$ must be at least $k+1$ (or else we won't have enough players on our team) and it can be as large as $n+1$ . Thus r ranges from k to n. Summing over the possible values of r gives us

$$
\sum_{r=k}^{n}\binom{r}{k}=\binom{k}{k}+\binom{k+1}{k}+\cdots+\binom{n}{k}.
$$

Since we have two expressions that count the same thing, they must be equal. Thus, we have shown

$$
{\binom{k}{k}}+{\binom{k+1}{k}}+{\binom{k+2}{k}}+\cdots+{\binom{n}{k}}={\binom{n+1}{k+1}}
$$

as desired.

$\square$

For our lattice path proof, we will rewrite the identity in a way that is more convenient for this technique. Let $m=n-k$ . Then our identity, in terms of m and k, becomes

$$
{\binom{k}{k}}+{\binom{k+1}{k}}+{\binom{k+2}{k}}+\cdots+{\binom{m+k}{k}}={\binom{m+k+1}{k+1}}.
$$

Proof. How many North-East lattice paths are there from (0, 0) to $(k+1,m)?$ Answer 1: Our path must contain $k+1$ steps to the right and m steps up. There are ${\binom{m+k+1}{k+1}}$ ways to choose which steps will be to the right (the rest will be up).

Answer 2: We will break into cases based on the smallest l such that $(k+1,\ell)$ is on our path (i.e. the first time our path reaches the line $x=k+1)$ . Since we define $\ell$ to be the smallest such value, we know the step immediately prior to reaching $(k+1,\ell)$ was to the right, so we count paths from $(0,0)$ to $(k,\ell)$ There are $\binom{\ell+k}{k}$ such paths. Since we only allow steps up or to the right, once the path reaches $(k+1,\ell)$ all remaining steps must be up so there is only one way to complete the path to $(k+1,m)$ . Now $\ell$ could range from $0$ to $m,$ so summing over all possible values of $\ell,$ we have

$$
\sum_{\ell=0}^{m}{\binom{k+\ell}{k}}={\binom{k}{k}}+{\binom{k+1}{k}}+{\binom{k+2}{k}}+\cdots+{\binom{m+k}{k}}.
$$

Since we have two expressions that count the same thing, they must be equal. Thus, we have shown

$$
{\binom{k}{k}}+{\binom{k+1}{k}}+{\binom{k+2}{k}}+\cdots+{\binom{m+k}{k}}={\binom{m+k+1}{k+1}}
$$

as desired.

Binomials and Multinomials. We can also use our knowledge of binomial coefficients to help us when we're looking at polynomials.

Theorem 6. (Binomial Theorem) For a nonnegative integer $n\geq1$

$$
(x+y)^n=\binom{n}{0}x^0y^n+\binom{n}{1}x^1y^{n-1}+\cdots+\binom{n}{n}x^ny^0=\sum_{k=0}^{n}\binom{n}{k}x^ky^{n-k}.
$$

Now we see the reason for the term "binomial coefficients"! They are the coefficients in the binomial expansion. We will see a proof by induction of this theorem later (see Example 61), but here we give a justification for why this is true based on counting principles.

Let's first examine a small case with $n=4$ .We can think of $(x+y)^{4}$ as

$$
(x+y)(x+y)(x+y)(x+y).
$$

When we apply the distributive law to expand this out but do not simplify or gather like terms, we end up with something like

$$
x\cdot x\cdot x\cdot x+x\cdot x\cdot x\cdot y+x\cdot x\cdot y\cdot x+x\cdot x\cdot y\cdot y+x\cdot y\cdot x\cdot x+x\cdot y\cdot x\cdot y+x\cdot y\cdot y\cdot x+x\cdot y\cdot y\cdot y
$$

$$
+y{\cdot}x{\cdot}x{\cdot}x+y{\cdot}x{\cdot}x{\cdot}y+y{\cdot}x{\cdot}y{\cdot}x+y{\cdot}x{\cdot}y{\cdot}y+y{\cdot}y{\cdot}x{\cdot}x+y{\cdot}y{\cdot}x{\cdot}y+y{\cdot}y{\cdot}y{\cdot}x+y{\cdot}y{\cdot}y{\cdot}x+y{\cdot}y{\cdot}y{\cdot}y.
$$

Which of these terms will simplify to $x^{2}y^{2}?$ Exactly those terms which contain two $x^{i}s$ and two $y^{j}s$ in some order. How many such orders are there? We have 4 total characters, and we wish to select 2 of them to be $x^{i}s_{i}$ we know we can do this in $\binom{4}{2}$ ways. This implies there are $\binom{4}{2}$ terms in our sum with two $x$'s and two $y^{j}S.$ , and thus the coefficient on $x^{2}y^{2}$ will be $(\frac{4}{2})$ . Try checking the other coefficients for this case to see that they work out as well.

Now we generalize by consider $(x+y)^{n}$ where n is a nonnegative integer. What is the coefficient on $x^{k}y^{n-k}$ in the expansion of this expression?

As before, we can imagine having n different "units" of $(x+y)$ . When we expand this out, each term ends up being some number of $x$'s and some number of $y$'s (n characters in total) in some order. The terms that simplify to $x^{k}y^{n-k}$ are exactly those consisting of $k$ $x$'s and $n-k$ $y$'s in some order. The number of possible orders of these characters is the number of ways to choose k of the n characters to be $x^{3}g$ , which we know is $(n)$ . Thus, we end up seeing the product $x^{k}y^{n-k}$ in our expansion $(\frac{n}{k})$ times, so its coefficient is ${\binom{n}{k}}$

There is a similar theorem for multinomials, called (intuitively enough), the Multinomial Theorem. It tells us how to expand out a multinomial to the nth power.

$$
(x_{1}+x_{2}+\cdots+x_{m})^{n}=\sum_{k_{1}+k_{2}+\cdots+k_{m}=n}{\binom{n}{k_{1},k_{2},\ldots,k_{m}}}x_{1}^{k_{1}}x_{2}^{k_{2}}\cdots x_{m}^{k_{m}}
$$

The justification is similar to the argument for the Binomial Theorem, so we will not discuss it here. Instead, let's jump into some examples showing how we can apply the Binomial and Multinomial Theorems to problems we may encounter (and not just problems with polynomials!)

Example 37. Here we use the Binomial and Multinomial Theorems to find coefficients for terms in polynomials.

(a) What is the coefficient on the $x^{2}y^{3}$ term in the expansion of $(x+2y)^{5}?$

(b) What is the coefficient on the $x^{3}y^{3}$ term in the expansion of $(2x-3y)^{6}?$

(c) What is the coefficient on the $x^{3}y^{3}$ term in the expansion of $(x-2y+3)^{8}?$

Solution.

(a) By the Binomial Theorem, we know that the $x^{2}y^{3}$ term will be $\binom{5}{2}x^{2}(2y)^{3}$ so the coefficient will be $2^{3}\cdot{\binom{5}{2}}=80$ , and the term is $80x^{2}y^{3}$

(b) By the Binomial Theorem, we know that the $x^{3}y^{3}$ term will be $\vec{(\xi)}(2x)^{3}(-3y)^{3}$ so the coefficient will be $2^{3}\cdot(-3)^{3}\cdot{\binom{6}{3}}\stackrel{\circ}{=}-4320$ , and the term is $-4320x^{3}y^{3}$

(c) By the Multinomial Theorem, we know that the $x^{3}y^{3}$ term will be $\stackrel{\circ}{\binom{8}{3,3,2}}x^{3}(-2y)^{3}3^{2}$ so the coefficient will be $(-2)^{3}\cdot3^{2}\cdot\tilde{\binom{8}{3,3,2}}=-40320,$ 1 and the term is $-40320x^{3}y^{3}$ $\square$

Example 38. Earlier we used a counting argument to prove

$$
\sum_{k=0}^{n}{\binom{n}{k}}={\binom{n}{0}}+{\binom{n}{1}}+\cdots+{\binom{n}{n}}=2^{n}.
$$

Now prove this identity using the binomial theorem.

Solution. The binomial theorem tells us that

$$
(x+y)^{n}={\binom{n}{0}}x^{0}y^{n}+{\binom{n}{1}}x^{1}y^{n-1}+\cdots+{\binom{n}{n}}x^{n}y^{0}.
$$

Setting $x=y=1$ , this yields

$$
\begin{align*}2^n=(1+1)^n&=\binom{n}{0}1^01^n+\binom{n}{1}1^11^{n-1}+\cdots+\binom{n}{n}1^n1^0\\&=\binom{n}{0}+\binom{n}{1}+\cdots+\binom{n}{n}\end{align*}
$$

as desired.

Example 39. What is the hundreds digit of $2011^{2011}?$

(2011 AMC 10B)

Solution. This problem can be solved using a clever application of the multi-nomial theorem. Note that we can write 20112011 as $(2000+10+1)^{2011}$ . Then by multinomial theorem, we have

$$
\sum_{a+b+c=2011}{\binom{2011}{a,b,c}}2000^{a}10^{b}1^{c}.
$$

Note that since we are interested in the hundreds digit, we can ignore any term with a positive power of 2000. This leaves us to deal with the case where $a=0$ Rewriting this in terms of one variable (as we are used to with the binomial theorem) we have

$$
\sum_{k=0}^{2011}{\binom{2011}{k}}10^{k}1^{n-k}.
$$

Here again there are many terms we can ignore; any term with $k\geq3$ will have a factor of $10^{3}=1000$ and thus will not contribute to the hundreds digit. This leaves us with

$$
\binom{2011}{0}10^{0}+\binom{2011}{1}10^{1}+\binom{2011}{2}10^{2}=1+20110+202105500
$$

so the hundreds digit of $2011^{2011}$ will be 6.

In addition to the interesting properties within Pascal's Triangle and in the binomial expansion, binomial coefficients pop up in other contexts, as shown by the next example.

Example 40. A triangular array of squares has one square in the first row, two in the second, and in general, k squares in the kth row for $1\leq k\leq11$ With the exception of the bottom row, each square rests on two squares in the row immediately below (illustrated in the given diagram). In each square of the 11th row, a 0 or a 1 is placed. Numbers are then placed into the other squares, with the entry for each square being the sum of the entries in the two squares below it.

![](images/05-Pascal’s Triangle and the Binomial Theorem/page_55_image_11.jpg)

For how many initial distributions of $0^{3}s$ and 1's in the bottom row is the number in the top square a multiple of 3?

(2007 AIME II) (2007 AIME II)

(2007 AIME II)

Solution. Label the elements in the bottom squares $a,b,c,d,e,f,g,h,i,j,$ k from left to right where each entry is either a 0 or 1. If we look at the leftmost element in the bottom row, we see it is a. The leftmost element in the next row up is $a+b,$ then $a+2b+c$ in the row above that, $a+3b+3c+d$ in the row above that, and $a+4b+6c+4d+e$ in the next row up.

We notice that the coefficients on the variables in these entries correspond to elements of Pascal's triangle. In particular, the coefficients for the lth row correspond to the $(11-\ell)$ th row of Pascal's triangle for $1\leq\ell\leq11$ Thus the coefficients in the top square will match the 10th row of Pascal's triangle. This tells us the entry in this square will be

$$
a+10b+45c+120d+210e+252f+210g+120h+45i+10j+k.
$$

Since we are only concerned with this number being a multiple of 3, let's pull out as many multiples of 3 as we can:

$$
3(3b+15c+40d+70e+84f+70g+40h+15i+3j)+(a+b+j+k).
$$

Since the first part will always be a multiple of 3, we can simply focus on $a+b+j+k$ . Since each of these is 1 or 0, their sum must be either 0 or 3 if we want a multiple of 3. The sum is 0 only when $a,b,j,$ k all equal 0. The sum is 3 when three of the four are 1 and the last is 0. This can happen in $\binom{4}{3}=4$ ways (we choose which 3 will be 1). The remaining 7 variables can be assigned either 0 or 1 freely; this can be done in $2^{7}$ ways. Thus our total distributions are $5\cdot2^{7}=640$

We could compute the coefficients in many ways: by writing out the first 11 rows of Pascal's triangle, by using our formula $\begin{array}{r}{\binom{n}{k}=\frac{n!}{k!(n-k)!}}\end{array}$ , etc. A neat shortcut here, since we are only interested in what their remainder is upon division by 3, is to write Pascal's triangle only keeping track of the remainder upon division by 3. For example, the first several rows would be

$$
\begin{aligned}&n=0;\quad&1\quad&1\quad&1\\&n=1;\quad&1\quad&1\quad&1\quad&1\\&n=2;\quad&1\quad&2\quad&1\quad&1\\&n=3;\quad&1\quad&0\quad&0\quad&1\quad&1\\&n=4;\quad&1\quad&1\quad&0\quad&1\quad&1\quad&1\\ \end{aligned}
$$

This method for computing the remainder of the coefficients is appealing because it is much faster and less prone to arithmetical error. □