---
title: "Chapter 7 Pigeonhole Principle"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 69-74 页

## Chapter 7

# Pigeonhole Principle

The Pigeonhole Principle states that if there are k holes and more than k pigeons, and every pigeon is in a hole, then there must be a hole that contains at least two pigeons. More generally, if there are k holes and n pigeons, some hole must contain at least $\lceil n/k\rceil$ pigeons and some other hole must contain at most $\lfloor n/k\rfloor$ pigeons.

Despite its simplicity, the Pigeonhole Principle can be applied in creative ways to prove some surprisingly complicated results. We approach a Pigeonhole Principle problem by identifying which objects represent our “pigeons" and which objects represent our "holes." Doing this generally makes up the bulk of the proof; once we have identified our objects, we apply the Pigeonhole Principle to reach our conclusion.

Example 52. Consider five points in a square with side length 2. Prove that no matter how these points are placed, some pair of them are no more than √2 apart.

When we begin thinking about this problem, we might consider the worst case scenario—a case in which the points are as far apart as possible. This seems to be when we place four points in the corners of the square and one in the center. Even in this case, the statement holds true. But this is far from a rigorous argument! How do we know we have found the worst case? Each case we consider is easy, but there are so many cases that it is difficult to cover them all.

The Pigeonhole Principle comes to the rescue.

Solution. The five points are the pigenos in this problem, but what are the holes? None are specifically outlined in the problem statement, so we must come up with our own. We partition the square into four unit squares by connecting the midpoints of opposite sides; each of these unit squares is a hole. By the Pigeonhole Principle, one of these four unit squares must contain at least two of the five points. In a unit square, the maximum distnce between two points is $\sqrt{2},$ so these two points are at most distance $\sqrt{2}$ apart as desired.

(Even in this formal solution we have been a bit sloppy. We have not specified to which "hole" each of the boundary lines belongs. There are multiple fixes for this: Either we can define the "holes" more carefully so each boundary point is only included in one of the squares; or we can argue that it doesn't matter, since the Pigeonhole Principle still applies if objects can be placed in multiple holes.)

Example 53. Suppose there are n people at a conference and some of these people shake hands with one another. Show that there are at least two people who shake hands with the same number of people.

Solution. Each person's "handshake number" – the number of other persons he or she shook hands with – must be in the range $0,1,\ldots,n-1$ . The people are the pigeons, and the handshake numbers are the holes.

Is it possible that every hole is occupied? That would mean, in particular, that at least one person (say, Alice) shook hands 0 times, but at least one person (say, Bob) shook hands with everyone else at the conference. But Bob didn't shake hands with Alice! This is a contradiction, so at least one hole must be unoccupied.

Now there are n pigeons and n - 1 remaining holes, so there must be two pigeons in one hole. That means that at least two people have the same handshake numbers, and we are done.

Example 54. Given any 5 distinct points on the surface of a sphere show there exists a closed hemisphere that contains at least 4 of them.

(2002 Putnam)

Solution. Pick any two of the five points; say P and Q. There exists a great circle C through these two points, and the circle C is the boundary of two closed hemispheres. By the Pigeonhole Principle, one of these hemispheres must contain at least two of the remaining three points. Since it is closed, this hemisphere also contains P and Q, and thus contains at least four of the five given points. $\square$

The following two examples seem very similar in their problem statements, but the sets we end up using as our "holes" are very different.

Example 55. Show that in any subset of 51 numbers taken from $\{1,2,\ldots,100\}$ , there exists a pair of elements which do not have a common prime divisor.

Solution. Two consecutive integers cannot share a common prime divisor, since that prime would also have to divide the difference of the two numbers, namely 1. Consider the pairs of numbers $\{1,2\},\{3,4\},\{5,6\},\ldots,\{99,100\}$ Each pair consists of two consecutive integers, and there are 50 pairs. By the Pigeonhole Principle, if we choose 51 numbers from $\{1,2,\ldots,100\}$ , we must choose both numbers from at least one of the pairs. Such a pair gives us our two elements with no common prime divisor. $\square$

Example 56. Show that in any subset of 51 numbers taken from $\{1,2,\ldots,100\}$ , there exists a pair of elements such that one divides the other.

Solution. We define 50 subsets $S_{1},S_{2},S_{3},\ldots,S_{50}$ of $\{1,2,\ldots,100\}$ in the following way. The smallest element of $s_{k}$ is the odd number $2k-1$ . In addition, $s_{k}$ contains every number of the form $(2k-1)2^{j}$ that does not exceed 100. For example, $S_{1}=\{1,2,4,8,16,32,64\},S_{11}=\{21,42,84\},S_{32}=\{63\}$ . Now every number from 1 to 100 is included in some $S_{k}$ . Also note that for a pair of numbers $a,b$ both in a particular $s_{k}$ with $a<b,$ we have $a|b.$

Consider a subset of 51 numbers from $\{1,2,\ldots,100\}$ . Since we have 50 subsets $S_{1},\dots,S_{50}$ , by the Pigeonhole Principle there must exist some $k\left(1\leq\right.$ $k\leq50)$ such that at least two elements of $s_{k}$ are contained in our subset. In this pair of elements, one divides the other. $\square$

The Pigeonhole Principle can often be useful in problems involving divisibility by a particular number n. We can take advantage of the facts that there are only n possible remainders upon division by $n,$ and only $n-1$ of these are nonzero.

Example 57. Let $n\geq1$ be a positive integer. If $a_{1},\ldots,a_{n}$ are positive integers, prove that it is possible to paint some of these numbers green in such a way that the sum of the green numbers is divisible by n.

Solution. Define a new set of numbers $A_{0},A_{1},A_{2},\ldots,A_{n}$ where $A_{k}=\sum_{i=1}^{k}a_{i}.$ (s $\circ A_{0}=0,A_{1}=a_{1},A_{2}=a_{1}+a_{2},A_{3}=a_{1}+a_{2}+a_{3},$ and so on).

Consider the remainders of the $A_{k}$ upon division by n. We have n possible remainders for these $n{+}1$ divisions, so by the Pigeonhole Principle at least two must have the same remainder. We can take the difference of these numbers (say $A_{j}$ and $A_{k}$ with $j<k)$ to get $A_{k}-A_{j}=a_{j+1}+a_{j+2}+\cdots+a_{k-1}+a_{k}$ which is a sum of a subset of the original numbers and is divisible by n. We paint $a_{j+1},a_{j+2},\ldots,a_{k}$ green, and we are done. □

Another interesting case occurs when we have infinitely many "pigeons" but only finitely many "holes." In this case, some hole must contain an infinite number of pigeons (otherwise, every hole would contain finitely many pigeons and the sum of finitely many finite numbers is finite, a contradiction). We apply this in the following example.

Example 58. Show that there is some four-digit sequence that occurs infinitely often as the first four digits of the powers of 2.

Solution. We know that there are $9\cdot10\cdot10\cdot10=9000$ possible four-digit sequences (excluding those that start with a zero). Imagine creating a bucket for each four-digit sequence, and sorting powers of 2 into the buckets according to their first four digits. (The first nine powers don't go in any bucket, but we have plenty more!) Since there are an infinite number of powers of $2_{y}$ some bucket must contain infinitely many of them. The four-digit sequence corresponding to this bucket occurs infinitely often as the first four digits of powers of 2. □

Example 59. Two permutations $a_{1},a_{2},\ldots,a_{2010}$ and $b_{1},b_{2},\ldots,b_{2010}$ of the numbers $1,2,\ldots,2010$ are said to intersect if $a_{k}=b_{k}$ for some value of k in the range $1\leq k\leq2010$ . Show that there exist 1006 permutations of the numbers $1,2,\ldots,2010$ such that any other permutation is guaranteed to intersect at least one of these 1006 permutations.

(2010 USAJMO)

Solution. Consider the set of permutations defined as follows: For each permutation $a_{1},a_{2},\ldots,a_{2010}.$ , we set $a_{k}=k\;{\mathrm{ for }}\;1007\leq k\leq2010\;{\mathrm{ ( i. e., }}$ all numbers greater than or equal to 1007 are fixed). For the ith permutation in our set, ${a_{l}}$ is set to be i. Each following element in the permutation will be the previous element plus one, with the exception that once we reach 1006 we loop back around to 1. This gives us the set of permutations

$1,2,3,\ldots,1006,1007,1008,\ldots,2010$

2, 3, 4, ..., 1006, 1, 1007, 1008, ..., 2010

3, 4, 5, ..., 1006, 1, 2, 1007, 1008, ..., 2010

$$
1005,1006,1,2,\ldots,1004,1007,1008\ldots,2010
$$

$$
1006,1,2,\ldots,1004,1005,1007,1008\ldots,2010
$$

Note that our set of permutations has been structured specifically so that each number $1,2,\ldots$ , 1006 appears as the kth entry in one of our permutations for $1\leq k\leq1006.$

Consider any permutation $a_{1},a_{2},\ldots,a_{2010}$ . There are 1006 entries in the range $a_{1},a_{2},\ldots,a_{1006}$ ,but only 1004 values above 1006. Since no value can occur twice in a permutation, one of these entries must take a value not exceeding 1006—say $a_{k}=j,$ with $1\leq k\leq1006$ and $0\;\leq\;j\;\leq\;1006$ But then, as noted above, there is some permutation $b_{1},\ldots,b_{2010}$ in our list such that $a_{k}=b_{k}=j.$ Thus any permutation will intersect some permutation in our list, and we have shown the existence of 1006 permutations such that any other permutation is guaranteed to intersect at least one of these 1006 permutations. $\square$

One fnal technique to keep in mind is that in some cases, we can repeatedly apply the Pigeonhole Principle to obtain the desired result.

Example 60. Given a set M of 1985 distinct positive integers, none of which has a prime divisor greater than 23, prove that M contains a subset of 4 elements whose product is the 4th power of an integer.

(1985 IMO)

Solution. If no element in M has a prime divisor greater than 23, every element can be written in the form

$$
2^{\alpha_{1}}3^{\alpha_{2}}5^{\alpha_{3}}7^{\alpha_{4}}11^{\alpha_{5}}13^{\alpha_{6}}17^{\alpha_{7}}19^{\alpha_{8}}23^{\alpha_{9}}
$$

for some integers $\alpha_{i}\geq0$ . Notice that if two numbers have the same parities for the exponent of each prime, their product will be a perfect square. Since there are 2 possible parities (even or odd) for each of the 9 exponents, there are $2^{9}=512$ different parity distributions.

By the Pigeonhole Principle, since we have 1985 distinct integers and 512 parity distributions, there must be at least two numbers with the same parity distribution. We will set this pair aside, leaving us with 1983 distinct integers. We can apply the Pigeonhole Principle again to find another pair of numbers with the same parity distribution (not necessarily the same as the first set of numbers'distribution). Note that we can repeat this process 513 times (at which point we will have removed 1026 of the 1985 numbers, leaving us with 959 additional numbers; since this is still more than 512, we are fine applying the Pigeonhole Principle in this case).

Now we have 513 pairs of numbers such that each pair of numbers multi-plies to a perfect square. Consider these 513 perfect squares. We will examine the remainders of the exponents in the prime factorization of these numbers upon division by 4. Since these are perfect squares, the only possible remainders are 0 and 2. Note that, similar to the parity case before, if two perfect squares have the same remainder distribution, their product will be a 4th power of an integer. Since we have 513 perfect squares and $2^{9}=512$ possible remainder distributions, by the Pigeonhole Principle there must be two perfect squares with the same remainder distribution.

Taking the numbers from our original set M that multiplied to the perfect squares which we multiplied to obtain our perfect 4th power, we have a subset of 4 elements whose product is the 4th power of an integer. $\square$