---
title: "Chapter 16 Advanced Problems"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 163-170 页

## Chapter 16

## Advanced Problems

1. Determine the number of $8\times8$ matrices in which each entry is a 0 or a 1 and each row and each column contains an odd number of 1's.

2. How many seven-digit integers have exactly three distinct digits?

3. An animal shelter has n cats and 3n dogs. Every cat hates exactly three dogs, and no two cats hate the same dog. Find a formula for the number of ways to assign each cat a dog kennel-mate that the cat doesn't hate.

4. There are two distinguishable fagpoles, and there are 19 flags of which 10 are identical blue flags and 9 are identical green flags. Let N be the number of distinguishable arrangements using all of the flags in which each flagpole has at least one flag and no two green flags on either pole are adjacent. Find the remainder when N is divided by 1000.

(2008 AIME II)

5. Derive a closed form expression (without summations) for the number of lists of m 1s and n Os that have k runs of 1s, where a run is a maximal consecutive string of identical values.

6. At a conference for superheroes and supervillains, 5 pairs of heroes and villains are giving a panel where they will sit in a row. Of course, if any superhero sits next to his or her archnemesis, complete chaos will break out and ruin the convention. How many ways can you arrange the panelists so that the program proceeds smoothly?

7. Consider 3 sets $X,Y,Z$ with $|X|=n,|Y|=m,|Z|=r,$ and $Z\subset Y$ Denote by $s_{m,n,r}$ the number of functions $f:X\to Y$ for which $z\subseteq$ f(X). Prove that:

$$
s_{m,n,r}=m^{n}-{\binom{r}{1}}(m-1)^{n}+{\binom{r}{2}}(m-2)^{n}-\cdots+(-1)^{r}(m-r)^{n}.
$$

8. A collection of letters consists of n X's and $r\textbf{Ys}$ . Find the number of different words (sequences) that can be formed from the $X_{S}$ and $Y_{S}$ i each sequence must contain n X's (and not necessarily all $Y^{y}s)$

9. Define an ordered triple $(A,B,C)$ of sets to be minimally intersecting if $|A\cap B|=|B\cap C|=|C\cap A|=1$ and $A\cap B\cap C=\varnothing$ . For example, $(\{1,2\},\{2,3\},\{1,3,4\})$ is a minimally intersecting triple. Find the number of minimally intersecting ordered triples of sets for which each set is a subset of $\{1,2,3,4,5,6,7\}$

## (variation of 2010 AIME I # 7)

10. A palindrome on the alphabet $\{H,T\}$ is a sequence of $H^{y}g$ and $T_{S}$ which reads the same from left to right as from right to left. Thus, HTH, HTTH, HTHTH, and HTHHTH are palindromes of lengths $3,4,5,$ and 6 respectively. Let $P(n)$ denote the number of palindromes of length n on $\{H,T\}$ . For how many values of n is $1000<P(n)<10000?$

11. How many nonnegative integral solutions does the equation $n_{1}+n_{2}+$ $\cdots+n_{k}\leq m$ have?

12. How many nonnegative integer solutions are there to $x+y+z=30$ such that none of $x,y,z$ is divisible by 3?

13. Find the number of triples $(a,b,c)$ of positive integers such that each positive integer is a number from 1 to 9 and the product abc is divisible by 10.

14. Find the number of ways of arranging the numbers $1,2,\ldots,8$ into three non-empty sets. For example, {1,3,6, 7}, {2, 5}, and {4, 8} is one arrangement. The order of the sets does not matter.

15. Let $S_{1}$ and $S_{2}$ represent two binary strings of length n. The Hamming distance between $S_{1}$ and $S_{2}$ , denoted by $\mathcal{H}(S_{1},S_{2})$ , is the number of positions in which $S_{1}$ and $S_{2}$ differ. For example, $\mathcal{H}(001011,101001)=2.$ Given positive integers n and k with $k\leq n,$ count the number of ordered pairs $(S_{1},S_{2})$ of two binary strings $S_{1}$ and $S_{2}$ , each of length n, such that $\mathcal{H}(S_{1},S_{2})=k$

16. How many 15-letter arrangements of $\mathrm{~5~A^{\prime}s,5~B^{\prime}s}$ , and ${5\;C^{\dagger}s}$ have no $As$ in the first 5 letters, no $B$'s in the next 5 letters, and no $C$'s in the last 5 letters?

(variation on 2003 AMC 12A)

17. Consider numbers such that all digits of the numebr are different, the first digit is not zero, and the sum of the digits is 36. There are $N\times7!$ such numbers. What is the value of N?

18. In a sequence of coin tosses one can keep a record of instances in which a tail is immediately followed by a head, a head is immediately followed by a head, etc. We denote these by TH, HH, etc. For example, in the sequence HHTTHHHHTHHTTTT of 15 coin tosses we observe that there are five HH, three HT, two TH, and four TT subsequences. How many different sequences of 15 coin tosses will contain exactly two HH three HT, four TH, and five TT subsequences?

(1986 AIME)

19. The expression

$$
(x+y+z)^{2006}+(x-y-z)^{2006}
$$

is simplified by expanding it and combining like terms. How many terms are in the simplified expression?

(2006 AMC 12A)

20. The polynomial $1-x+x^{2}-x^{3}+\cdots+x^{16}-x^{17}$ may be written in the form $a_{0}+a_{1}y+a_{2}y^{2}+\cdots+a_{16}y^{16}+a_{17}y^{17}$ , where $y=x+1$ and the $a_{i}^{j}s$ are constants. Find the value of $a_{2}$

(1986 AIME)

21. Let S be a set containing n elements. Prove that

$$
\sum_{A\subseteq S}\sum_{B\subseteq S}|A\cap B|=n\cdot4^{n-1}.
$$

22. Show that any odd number not divisible by 5 must divide some number of the form 10101...01, an alternating string of 1's and $0^{9}S.$ For example, 13 divides 10101, 17 divides 101010101010101, 9 and 19 divide 10101010101010101.

23. Show that for every 16-digit number there is a string of one or more consecutive digits such that the product of these digits is a perfect square.

(1991 Japan Mathematical Olympiad)

24. 10 integers are chosen from 1 to 100. Prove that we can find 2 disjoint, non-empty subsets of the chosen integers such that the 2 subsets give the same sum of elements.

25. Every point in a plane is either red, green, or blue. Prove that there exists a rectangle in the plane such that all of its vertices are the same color.

(USAMTS Year 18)

26. Jenny starts with a pile of n stones, where $n\geq2$ is a positive integer. At each step, she takes a pile of stones and splits it into two smaller piles. If the two new piles have a stones and b stones, then she writes the product ab on a blackboard. She keeps repeating these steps, until each pile has exactly one stone. Prove that no matter how Jenny splits the stones, the sum of the numbers on the blackboard at the end is always the same.

(For example, if Jenny starts with a pile of 12 stones, she can split it into a pile of 5 stones and a pile of 7 stones, and writes the number $5\cdot7=35$ on the blackboard. She can then split the pile of 5 stones into a pile of 2 stones and a pile of 3 stones, and writes the number $2\cdot3=6$ on the blackboard.)

27. Prove that $\chi(T;k)=k(k-1)^{n-1}$ for all trees $T$ on n vertices.

28. Show that every graph on n vertices with at least n edges contains a cycle.

29. Let $p>2$ be a prime number.

Find the number of subsets of $\{1,2,\ldots,p-1\}$ with sum divisible by p. (Bulgaria, 2006)

30. A deck of 32 cards has 2 different jokers each of which is numbered 0. There are 10 red cards numbered 1 through 10 and similarly for blue and green cards. One chooses a number of cards from the deck to form a hand. If a card in the hand is numbered k, then the value of the card is $2^{k}.$ , and the value of the hand is sum of the values of the cards in hand. Determine the number of hands having the value 2004.

(CGMO 2004)

31. The set of natural numbers is partitioned into finitely many arithmetic progressions $\{a_{i}+dr_{i}\},1\leq i\leq n$ . Prove that:

(a) $\sum_{i=1}^{n}\frac{1}{r_{i}}=1.$

(b) There exist $i\neq j$ such that $r_{i}=r_{j}$

$(c)\sum_{i=1}^{n}\frac{a_{i}}{r_{i}}=\frac{n-1}{2}.$

32. Find all natural numbers n for which there exist two distinct sets of integers $\{a_{1},a_{2},\ldots,a_{n}\}$ and $\{b_{1},b_{2},\ldots,b_{n}\}$ such that the multisets

$$
\{a_{i}+a_{j}|1\leq i<j\leq n\}\quad\mathrm{ and }\quad\{b_{i}+b_{j}|1\leq i<j\leq n\},
$$

coincide.

(Erdös-Selfridge)

33. Determine with proof whether there exist a subset X of the nonnegative integers with the following property : for any integer n there is exactly one solution to $a+2b=n$ with a, $b\in X$

(Adapted from USAMO 1996)

34. Let n be a positive integer, and $X=\{1,2,\ldots,2n\}$ . How many subsets S of X are there, such that no two elements $x,y\in S$ differ by 2?

35. A rectangle is divided into $200\times3$ unit squares. Prove that the number of ways of splitting this rectangle into rectangles of size $1\times2$ is divisible by 3.

(Baltic Way 2005)

36. A word is a sequence of n letters of the alphabet $\{a,b,c,d\}$ . A word is said to be complicated if it contains two consecutive groups of identic letters. The words caab, baba and cababdc, for example, are complicated words, while bacba and dcbdc are not. A word that is not complicated is a simple word. Prove that the numbers of simple words with n letters is greater than 2ⁿ, if n is a positive integer.

(Romania TST 2003)

37. A permutation $\sigma:\{1,2,\ldots,n\}\to\{1,2,\ldots,n\}$ is called straight if and only if for each integer k, $1\leq k\leq n-1$ the following inequality is fulfilled

$$
|\sigma(k)-\sigma(k-1)|\leq2.
$$

Find the smallest integer n for which there exist at least 2003 straight permutations.

(Romania TST 2003)

38. 16 students took part in a mathematical competition where every problem was a multiple choice question with four choices. After the contest, it is found that any two students had at most one answer in common. Prove that there are at most 5 problems in the contest.

(China 1992)

39. A group of 10 people went to a bookstore. It is known that everyone bought exactly 3 books and for every two persons, there is at least one book both of them bought. What is the least number of people that could have bought the book purchased by the greatest number of people?

(China 1993)

40. Let X be a set with n elements. Given $k>2$ subsets of , each with at $X,$ least r elements, show that we can find two of them whose intersection has at least $r-{\frac{nk}{4(k-1)}}$ elements.

(Iberoamerican 2001)

41. Let X be a finite set with n elements and let $A_{1},\:A_{2},\:...,\:A_{m}$ be three element subsets of X such that $|A_{i}\cap A_{j}|\leq1$ for all $i\neq j$ . Show that there exists a subset A of X with at least $[{\sqrt{2n}}]$ elements containing none of the $A_{i}\gamma_{s}$

42. Let T be a finite set of integers greater than 1. A subset S of $T$ is good if for any $t\in T$ one can find $s\in S$ such that s and t are not relatively prime. Prove that the number of good subsets of T is odd.

(USA TST 2010)

43. Prove that for any set of n points in the plane there at most $cn{\sqrt{n}}$ distances among these points equal to 1, for some absolute constant $c>0.$

44. The numbers from 1 through 2015 are written on a blackboard. Every second, Dr. Math erases four numbers of the form $a,b,c,a+b+c,$ and replaces them with the numbers $a+b,b+c,c+a$ . Prove that this can continue for at most 9 minutes.

45. Several stones are placed on an infinite (in both directions) strip of squares, indexed by the integers. We perform a sequence of moves, each move being one of the following two types:

(a) Remove one stone from each of the squares n - 1 and n and place one stone on square n + 1.

(b) Remove two stones from square n and place one stone on each of the squares $n-2$ and $n+1$

Prove that any sequence of such moves will lead to a position in which no further moves can be made, and moreover that this position is inde pendent of the sequence of moves.

(Russia 1997)

46. Consider a matrix whose entries are integers. Adding the same integer to all entries on a row, or in a column, is called an operation. It is given that, for infinitely many positive integers n, one can obtain, through a finite number of operations, a matrix having all entries divisible by n. Prove that, through a finite number of operations, one can obtain the null matrix.

(Romania 2009)

47. At the vertices of a regular hexagon six nonnegative integers are written whose sum is n. One is allowed to make moves of the following form: (s)he may pick a vertex and replace the number written there by the absolute value of the difference between the numbers written at the two neighboring vertices. Prove that if n is odd then one can make a sequence of moves, after which the number 0 appears at all six vertices.

(USAMO 2003)

48. A $(2n+1)\times(2n+1)$ board is going to be tiled with pieces of the types as shown

![](images/16-Advanced-Problems/page_168_image_7.jpg)

![](images/16-Advanced-Problems/page_168_image_8.jpg)

![](images/16-Advanced-Problems/page_168_image_9.jpg)

where rotations and reflections of the tiles are allowed.

Prove that at least $4n+3$ pieces of the first type will be used.

(IMO Shortlist 2002)

49. A regular 2004-sided polygon is given, with all of its diagonals drawn. After some sides and diagonals are removed, every vertex has at most five segments coming out of it. Prove that one can color the vertices with two colors such that at least $\frac{3}{5}$ of the remaining segments have ends with different colors.

(MOP Homework 2004)

50. Let A be a set of N residues modulo $N^{2}$ . Prove that there exists a set B of N residues modulo $N^{2}$ such that $A+B=\{a+b|a\in A,b\in B\}$ has at least $\frac{N^{2}}{2}$ elements.

(IMO Shortlist 1999)

51. An $m\times n$ checkerboard is colored randomly: each square is independently assigned red or black with probability $\frac{1}{2},$ we say that two squares, p and $q,$ are in the same connected monochromatic region if there is a sequence of squares, all of the same color, starting at $p$ and ending at $q,$ in which successive squares in the sequence share a common side. Show that the expected number of connected monochromatic regions is greater than $\frac{mn}{8}.$

(Putnam 2004)

52. A finite collection of squares has total area 4. Show that they can be arranged to cover a square of side 1.

53. Given $2n+3$ points in the plane, no three collinear and no four on a circle, prove that there exists a circle containing three of the points such that exactly n of the remaining points are in its interior.

54. Let $n\geq4$ be a fixed positive integer. Given a set $S=\{P_{1},P_{2},\ldots,P_{n}\}$ of n points in the plane such that no three are collinear and no four concyclic, let $a_{t},1\leq t\leq n,$ be the number of circles $P_{i}P_{j}P_{k}$ that contain $P_{t}$ in their interior, and let $m(S)=\sum_{i=1}^{n}a_{i}$ . Prove that there exists a positive integer $f(n)$ , depending only on $n,$ such that the points of S are the vertices of a convex polygon if and only if $m(S)=f(n)$

(IMO Shortlist 2000)

55. Let S be a set of n points in the plane. No three points of S are collinear. Prove that there exists a set P containing $2n-5$ points satisfying the following condition: In the interior of every triangle whose three vertices are elements of S lies a point that is an element of P.

(IMO Shortlist 1991)

56. A is a closed polygon set so that for any two points in $A,$ the line segment joining the two points lies completely in $\mathcal{A}$ . Prove that there exists a point O in A, such that for any points $x,X^{\prime}$ on the boundary of A, such that O lies on line segment $XX^{\prime}$ we have

$$
{\frac{1}{2}}\leq{\frac{O{\bar{X}}}{O{\bar{X}}^{\prime}}}\leq2.
$$

(Iran 2004)