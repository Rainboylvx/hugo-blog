---
title: "Chapter 15 Introductory Problems"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 155-162 页

## Chapter 15

# Introductory Problems

1. Let k be a positive integer. In how many ways can one select a subset of three distinct numbers from the set {1, 2, .. . , 3k} such that their sum is divisible by 3?

2. How many n-digit numbers have their digits in non-decreasing order? (For example, the number 122379999 has its digits in non-decreasing order, but the number 12330 does not.)

3. How many North-East lattice paths are there from (0,0) to (8,8) that never touch the point (4, 6) or the point (2, 3)?

4. A committee of 5 is to be chosen from a group of 10 people. How many ways can it be chosen if Dave and Richard must serve together or not at all, and Tina and Val refuse to serve with each other?

5. Call a number prime-looking if it is composite but not divisible by 2, 3, or 5. The three smallest prime-looking numbers are 49, 77, and 91. There are 168 prime numbers less than 1000. How many prime-looking numbers are there less than 1000?

(2005 AMC 12A)

6. How many permutations of 1,2,3,...,9 are there in which exactly 5 numbers are in their original position?

7. A game uses a deck of n different cards, where n is an integer and $n\geq6.$ The number of possible sets of 6 cards that can be drawn from the deck is 6 times the number of possible sets of 3 cards that can be drawn. Find n.

(2005 AIME II)

8. Ten points are marked on a circle. How many distinct convex polygons of three or more sides can be drawn using some (or all) of the ten points as vertices?

(1989 AIME)

9. Determine the number of functions

$$
f:\{1,2,\ldots,2014\}\to\{2015,2016,2017,2018\}
$$

satisfying the condition that $f(1)+f(2)+\cdots+f(2014)$ is even.

10. Compute the number of ordered pairs $(x,y)$ of integers with $1\leq x<$ $y\leq100$ such that $i^{x}+i^{y}$ is a real number where $i^{2}=-1$

11. Given a positive integer k and a set S with $|S|=n,$ how many sequences $(T_{1},T_{2},\ldots,T_{k})$ of subsets $T_{i}$ of $S$ are there such that $T_{1}\subseteq T_{2}\subseteq\cdots\subseteq T_{k}?$

12. Five regular six-sided dice are rolled. How many ways are there to roll the dice so that the total of the numbers on the five dice is 14?

13. In Awesome State, the license plates consist of three letters followed by three digits. How many possible license plates have both the letters and the digits form a palindrome? (Note: A palindrome is a sequence that reads the same backwards and forwards.)

14. 10 kids are sitting in a row. Each kid receives 1, 2, or 3 candies (all candies are identical). How many ways are there to give candy to kids so that no 2 neighbors have 4 candies in total?

15. A group of six puppies, four kittens, and three chinchillas are lined up in single file. In how many ways can they be arranged if each puppy is to be behind all smaller puppies, each kitten must stand behind all smaller kittens, and each chinchilla must sit behind all smaller chinchillas?

16. Let $(a_{1},a_{2},\ldots,a_{10})$ be a list of the first 10 positive integers such that for each $2\leq i\leq10$ either $a_{i}+1$ or $a_{i}-1$ or both appear somewhere before $a_{i}$ in the list. How many such lists are there?

(2012 AMC 12B)

17. Let $S=\{1,2,3,4,5\}$ . How many functions $f:S\to S$ satisfy

$$
f(f(x))=f(x){\mathrm{ for all }}x\in S?
$$

18. In the expansion of $(2x-3y)^{7}$ , what is the coefficient of $x^{4}y^{3}?$

19. Prove combinatorially that $k{\binom{n}{k}}=n{\binom{n-1}{k-1}}$

20. Each of the students in a class writes a different 2-digit number on the whiteboard. The teacher claims that no matter what the students write, there will be at least three numbers on the whiteboard whose digits have the same sum. What is the smallest number of the students in the class for the teacher to be correct?

21. (a) Show that for any 3 integer points chosen on the line, some pair of them average to another integer.

(b) Show that for any 5 points in $\mathbb{R}^{2}$ with integer coordinates, there exists some pair of them such that the midpoint of the line joining the two points also has integer coordinates.

(c) How many points with integer coordinates do you need for the corresponding result in $\mathbb{R}^{n_{7}}$

22. Suppose that A is a collection of subsets of $\{1,2,\ldots,n\}$ with the property that any two sets in $\mathcal{A}$ have a non-empty intersection. Show that A has at most $2^{n-1}$ elements.

23. Prove that for $n\geq1$

$$
{\binom{n}{0}}-{\binom{n}{1}}+{\binom{n}{2}}-{\binom{n}{3}}+\cdots+(-1)^{n}{\binom{n}{n}}=0.
$$

by using the binomial theorem.

24. Show that any integer $n\geq2$ has a prime factorization.

25. We have seen two proofs of the identity

$$
2^{n}=\sum_{k=0}^{n}{\binom{n}{k}}={\binom{n}{0}}+{\binom{n}{1}}+\cdots+{\binom{n}{n}},
$$

one by a counting argument and one using the binomial theorem. Now prove this identity using induction on n.

26. Consider the recurrence $a_{n}=28a_{n-2}-3a_{n-1}$ with initial conditions $a_{0}=2$ and $a_{1}=19$ . Find a closed form for $a_{n}$

27. Define a graph $Q_{k}$ for $k\geq1$ to be the “k-cube graph". Each vertex of corresponds to some length k binary string. Two vertices are adjacent if and only if their strings differ in exactly 1 coordinate. How many vertices does the graph $Q_{k}$ have? How many edges does $Q_{k}$ have? (Note: your answers to both of these questions should be functions of k.)

28. Show that the number of vertices of odd degree in a graph must be even.

29. Give a formula for $\chi(\overline{{K_{n}}};k)$ and $\chi(K_{n};k)$ . Note that $\overline{{K_{n}}}$ indicates the graph on n vertices with no edges. You may assume $k\geq\chi(K_{n})$

30. A graph $G=(V,E)$ is called bipartite if there exists some partition $X,Y$ of $V(\mathrm{ i. e., }X\cup Y=V$ and $X\cap Y=\varnothing)$ such that every edge of G has one endpoint in X and one endpoint in Y. Explain why every bipartite graph is 2-colorable.

31. Let $b_{n}$ the number of ways to write a positive integer n as a sum of nonnegative powers of 2, where by convention we set $b_{0}=1$ . Find the generating function for this sequence and use it to prove that $b_{n}=\sum_{k=0}^{\lfloor\frac{n}{2}\rfloor}b_{k}.$

32. Let n be a positive integer. Show that the number of partitions of $n,$ where each part appears at least twice, is equal to the number of partitions of n into parts that are divisible by 2 or 3.

33. Let $f(n,k)$ be the number of ways of distributing k candies to n children so that each child receives at most 2 candies. For example $f(3,7)=0.$ $f(3,6)=1,f(3,4)=6$ . Determine the value of

$$
\begin{aligned}f(2006,1)&+f(2006,4)+\ldots+f(2006,1000)\\&+f(2006,1003)+\ldots+f(2006,4012).\end{aligned}
$$

(Adapted Canada 2006)

34. How many n digit numbers are there such that they are divisible by 3 and all their digits are either 2, 3, 7, 9?

(Romania)

35. Consider n points $P_{1},P_{2},\ldots,P_{n}$ lying on a straight line. We color each point in white, red, green, blue and violet. A coloring is admissible if for each pair of consecutive points $P_{i},P_{i+1}(i=1,2,\ldots,n-1)$ either both points have the same color, or at least one of them is white. How many admissible collorings are there?

(Austrian-Polish 1998)

36. At a summer camp there are n girls, $G_{1},G_{2},\ldots,G_{n}$ and $2n-1$ boys $B_{1},B_{2},\ldots,B_{2n-1}$ . Girl $G_{i}$ knows boys $B_{1},B_{2},\ldots,B_{2i-1}$ and no others. Prove that the number of ways to choose $r$ boy-girl pairs so that each girl in the pair knows the boy in the pair is ${\binom{n}{r}}{\frac{n!}{(n-r)!}}.$

(Czech-Slovak Match 1998)

37. Let p be a positive integer, $p>1$ . Find the number of m × n tables with entries in the set $\{1,2,\ldots,p\}$ and such that the sum of elements in each row and each column is not divisible by $p.$

(Mediterranean 2010)

38. Let $\mathcal{F}$ be a family of subsets of the set $\{1,2,\ldots,n\}$ such that every element in $\mathcal{F}$ has cardinality 3 and moreover for any two distinct elements $A,B\in{\mathcal{F}}$ we have $|A\cap B|\leq1$ . Prove that

$$
|{\mathcal{F}}|\leq{\frac{n(n-1)}{6}}.
$$

39. Let S be a set of n persons such that:

(a) Any person is acquainted to exactly k other persons in S;

(b) Any two persons that are acquainted have exactly l common acquaintances in S;

(c) Any two persons that are not acquainted have exactly m common acquaintances in S.

Prove that $m(n-k)-k(k-l)+k-m=0.$

40. A school has n students, and each student can take any number of classes. Every class has at least two students in it. We know that if two different classes have at least two common students, then the number of students in these two classes is different. Prove that the number of classes is not greater that $(n-1)^{2}$

(Iran 2010)

41. There are 10001 students at an university. Some students join together to form several clubs (a student may belong to diferent clubs). Some clubs join together to form several societies (a club may belong to different societies). There are a total of k societies. Suppose that the following conditions hold:

(a) Each pair of students are in exactly one club.

(b) For each student and each society, the student is in exactly one club of the society.

(c) Each club has an odd number of students. In addition, a club with $2m+1$ students ( m is a positive integer) is in exactly m societies.

Find all possible values of k.

(IMO Shortlist 2004)

42. Each member of a club has at most three enemies in the club. (Here enemies are mutual.) Show that the members can be divided into two groups so that each member in each group has at most one enemy in the group.

43. Several positive integers are written on a blackboard. One can erase any two distinct integers and write their greatest common divisor and least common multiple instead. Prove that eventually the numbers will stop changing.

(St Petersburg, 1996)

44. Which single squares can be removed from a $7\times7$ board so that the rest can be tiled with $1\times3$ trominos?

45. An $m\times n$ array of real numbers is given. When the sum of the numbers in any row or column is negative, we may switch the signs of all the numbers in that row or column. If this operation is iterated, prove that all of the row or column sums eventually become nonnegative.

(Russia) (Russia)

(Russia)

46. For a $n\times n$ table with positive integer entries we are allowed to make the following operations: multiply each entry of a row by 2 or subtract 1 from each number in a column. Prove that we can always reach a table where are all the entries are 0.

47. Alfred and Bonnie play a game in which they take turns tossing a fair coin. The winner is the first person to obtain a head. They play this game several times, with the stipulation that the loser of a game goes first in the next game. Suppose Alfred goes first in the first game, what is the probability that he wins the 6th game?

(AIME 1993)

48. Let $A_{1},A_{2},\ldots,A_{k}$ be subsets of $\{1,2,\ldots,n\}$ , each with three elements. Show that it is possible to color the elements of $\{1,2,\ldots,n\}$ with c colors, such that at most $\frac{k}{c^{2}}$ of the $A_{i}s$ are monochromatic.

49. Consider a set S with n elements. Let $A_{1},\:A_{2},\:...,\:A_{n+1}$ be non-empty distinct subsets of S. Then

$$
\sum_{1\leq i<j\leq n}\frac{|A_{i}\cap\overline{{A_{j}}}|}{|A_{i}|\cdot|A_{j}|}\geq1.
$$

50. Let $a_{j},\;b_{j},\;c_{j}$ be integers for $1\leq j\leq N.$ . Assume for each , at least $j,$ one of $a_{j},b_{j},c_{j}$ is odd. Show that there exists integers $\boldsymbol{r},\boldsymbol{s},\boldsymbol{t}$ such that $ra_{j}+sb_{j}+tc_{j}$ is odd for at least $\frac{4N}{7}$ of the values of j, $1\leq j\leq N$

(Putnam 2000)

51. What is the probability that n random points on a circle are contained in a semicircle?

52. A broken line with length greater than 1000 lies inside a unit square. Prove that there exists a line which intersects the broken line in at least 501 points.

53. Prove that 2015 points, no three collinear, in the plane determine at least 403 convex quadrilaterals, which have disjoint interiors.

54. Given 2n distinct points, no three collinear, in the plane, if we color n of them with red and n of them with blue, prove that we can connect each blue with a red point such that the pairwise segments are nonintersecting.

55. Suppose that a set $s$ in the plane containing n points has the property that any three points can be covered by an infinite strip of width 1. Prove that S can be covered by a strip of width 2

(Balkan Math Olympiad 2010)

56. Let S be a set of points, no three collinear, with at least three points, such that for any distinct $A,B,C\in S$ the circumcenter of $\triangle ABC$ is in S. Prove that S is infinite.