---
title: "Chapter 17 Solutions for Introductory Problems"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 171-202 页

# Solutions for Introductory Problems

1. Let k be a positive integer. In how many ways can one select a subset of three distinct numbers from the set $\{1,2,\ldots,3k\}$ such that their sum is divisible by 3?

Solution. In order for the sum of three numbers to be divisible by 3, either all of the chosen numbers must have the same remainder upon division by 3 or one has remainder 0, one has remainder 1, and the last has remainder 2. We will consider each case separately.

Suppose all three of our chosen numbers are multiples of 3 (i.e., they all have remainder 0 upon division by 3). There are k such numbers in the set $\{1,2,\ldots,3k\}$ (namely $\{3,6,9,\ldots,3k\})$ and we wish to choose 3 of them. The number of ways to do this is $(k)$ . Similarly, since there are k numbers in our set with remainder 1 upon division by 3, there are $(k)$ ways for all three of our numbers to have remainder 1. The same holds for remainder 2. Thus, there are $\textstyle{\binom{k}{3}}+{\binom{k}{3}}+{\binom{k}{3}}=3{\binom{k}{3}}$ ways for all three of our numbers to have the same remainder upon division by 3.

Now suppose all three of our numbers have different remainders upon division by 3. There are k choices for which number with remainder 0 we choose, k choices for which number with remainder 1 we choose, and k choices for which number with remainder 2 we choose for a total of $k\cdot k\cdot k=k^{3}$ ways to have a set of three different numbers from our set with different remainders upon division by 3.

Adding our results from these two cases up, we find there are $3{\binom{k}{3}}+k^{3}$ ways to select our subset such that the sum of the elements is divisible by 3. $\square$

2. How many n-digit numbers have their digits in non-decreasing order (i.e., each digit is greater than or equal to each digit to its right)? For example, the number 122379999 has its digits in non-decreasing order, but the numbers 12330 and 13572468 do not.

Solution. First, note that any number with its digits in non-decreasing order cannot have 0 as a digit. Notice also that once we have chosen our n digits, the order in which they must appear in order to form a number with its digits in non-decreasing order is fixed. Thus, this problem is really asking how many ways there are to choose n digits from the set $\{1,2,\ldots,9\}$ allowing for repetition. We can solve this problem using stars and bars where the n stars represent a particular occurrence of a digit in our number and the 8 bars divide the stars into different digits $1,2,\ldots,9.$ . The number of arrangements of n stars and 8 bars is ${\binom{n+8}{n}}$ so this is how many n-digit numbers have their digits in non-decreasing order. $\square$

3. How many North-East lattice paths are there from (0,0) to (8,8) that never touch the point (4, 6) or the point (2, 3)?

Solution. We know the total number of paths from (0, 0) to (8, 8) is (16) since we must take 16 total steps and we need to choose 8 of those to be to the right. Now we subtract off those paths from (0,0) to (8,8) which pass through the point (4, 6). There are ${10\choose4}$ paths from (0,0) to $(4,6)$ , and there are $(\frac{6}{4})$ paths from (4, 6) to $(8,8)$ . Thus overall there are ${\binom{10}{4}}\cdot{\binom{6}{4}}$ paths from (0,0) to (8, 8) which touch $(4,6)$ . Similarly, there are ${\binom{5}{2}}^{\cdot2^{\prime}}{\binom{11}{6}}$ paths from (0, 0) to (8,8) which touch (2, 3). We then must add back those paths that pass through both (4,6) and (2,3). There are $(\frac{5}{2})$ paths from (0, 0) to (2, 3), (2) paths from (2, 3) to (4, 6), and () paths from (4, 6) to (8, 8). Thus overall we have

$$
{\binom{16}{8}}-{\binom{10}{4}}\cdot{\binom{6}{4}}-{\binom{5}{2}}\cdot{\binom{11}{6}}+{\binom{5}{2}}\cdot{\binom{5}{2}}\cdot{\binom{6}{4}}=6600
$$

total paths from (0, 0) to (8, 8) which never touch (4, 6) or (2, 3).

4. A committee of 5 is to be chosen from a group of 10 people. How many ways can it be chosen if Dave and Richard must serve together or not at all, and Tina and Val refuse to serve with each other?

Solution. We look at two cases: the case where Dave and Richard are on the committee together and the case where neither of them is. If both are on the committee, we must choose the remaining 3 members of the committee from the remaining 8 people. There are $\binom{8}{3}$ ways to choose 3 of 8 people, but this counts the possibility that Tina and Val are both on the committee, so we must subtract those cases off. If Dave, Richard, Tina, and Val are all on the committee, we just have 1 more person to choose from the remaining 6 so there are $(\frac{6}{1})^{\frac{1}{2}}$ ways to do this.

On the other hand, if neither Dave nor Richard are on the committee, we must pick 5 of the remaining 8 people for the committee. This can be done in $(\frac{B}{S})$ ways. Again, however, we have included committees with both Tina and Val. These committees will have Tina, Val, and 3 of the remaining 6 people, so there are $(\frac{6}{3})$ ways to form such a committee. This gives a total of

$$
{\binom{8}{3}}-{\binom{6}{1}}+{\binom{8}{5}}-{\binom{6}{3}}=56-6+56-20=86
$$

committees that satisfy the given conditions.

□

5. Call a number prime-looking if it is composite but not divisible by 2, 3, or 5. The three smallest prime-looking numbers are 49, 77, and 91. There are 168 prime numbers less than 1000. How many prime-looking numbers are there less than 1000?

(2005 AMC 12A)

Solution. We use the Principle of Inclusion-Exclusion to count how many numbers less than or equal to 1000 are multiples of 2, 3, or 5. We know the number of multiples of 2 is $1000/2=500$ , the number of multiples of 3 is $\lfloor1000/3\rfloor=333$ , and the number of multiples of 5 is $1000/5=200$ However we must subtract off the numbers that are multiples of any pair of these numbers. There are $\lfloor1000/6\rfloor=166$ multiples of $2\cdot3=6,$ $1000/10=100$ multiples of $2\cdot5=10.$ and $[1000/15]=66$ multiples of $3\cdot5=15$ . Finally we need to add back those numbers that are multiples of all three. There are $\left[1000/30\right]=33$ multiples of $2\cdot3\cdot5=30$ This gives us $500+333+200-166-100-66+33=734$ numbers less than or equal to 1000 that are multiples of either 2, 3, or 5.

Since we want to know how many composite numbers less than 1000 are not divisible by 2, 3, or 5, we find

$$
1000\sim734-168+3-1=100
$$

prime-looking numbers less than 1000. Note that we must add back 3 because 2, 3, and 5 are both multiples of 2,3, or 5 and prime. We subtract off 1 because 1 is neither prime nor composite. □

6. How many permutations of $1,2,3,\ldots,9$ are there in which exactly 5 numbers are in their original position?

Solution. We first choose which 5 numbers are in their original positions. There are $(\frac{9}{5})$ ways to do this. Once we have fixed these 5 numbers, we must derange the remaining 4 (see Example 34). We know the number of ways to derange 4 objects is

$$
4!-{\frac{4!}{1!}}+{\frac{4!}{2!}}-{\frac{4!}{3!}}+{\frac{4!}{4!}}=9!
$$

so there are ${\binom{9}{5}}\cdot9=1134$ such permutations.

7. A game uses a deck of n different cards, where n is an integer and $n\geq6.$ The number of possible sets of 6 cards that can be drawn from the deck is 6 times the number of possible sets of 3 cards that can be drawn. Find n.

(2005 AIME II)

Solution. The number of ways to choose a set of 6 cards from a deck of n total cards is $(\frac{n}{6})$ , and the number of ways to choose a set of 3 cards from a deck of n total cards is. Thus we have $(n)$ $\textstyle{\binom{n}{6}}=6{\binom{n}{3}}$ . Substituting in our formula for the binomial coefficients, we have

$$
\frac{n!}{(n-6)!6!}=6\frac{n!}{(n-3)!3!}
$$

Canceling out an n! from each side and cross multiplying, we have

$$
(n-3)!3!=6(n-6)!6!\Rightarrow(n-3)(n-4)(n-5)=720.
$$

Thus our goal is to find three consecutive integers whose product is 720. Since $720=8\cdot9\cdot10,$ we know $n-3=10$ and thus $n=13$

8. Ten points are marked on a circle. How many distinct convex polygons of three or more sides can be drawn using some (or all) of the ten points as vertices?

(1989 AIME)

Solution. A convex polygon with k sides is uniquely formed by choosing k of the points on the circle and drawing the chords between consecutive pairs of points clockwise around the circle. There are $\binom{10}{k}$ ways to choose k of the 10 points, so the number of convex polygons is

$$
\begin{aligned}\sum_{k=3}^{10}\binom{10}{k}&=\sum_{k=0}^{10}\binom{10}{k}-\binom{10}{2}-\binom{10}{1}-\binom{10}{0}\\&=2^{10}-45-10-1=968.\end{aligned}
$$

□

9. Determine the number of functions

$$
f:\{1,2,\ldots,2014\}\to\{2015,2016,2017,2018\}
$$

satisfying the condition that $f(1)+f(2)+\cdots+f(2014)iseven$

Solution. There are 4 choices for each $f(i)$ . This means there are $4^{2013}$ ways to assign values to $f(1),f(2),\ldots,f(2013)$ . At that point we consider $s=f(1)+f(2)+\cdots+f(2013)$ . If s is odd, $f(2014)$ must also be odd in order for the total sum to be even. This implies $f(2014)$ is either 2015 or 2017. On the other hand, if s is even, f(2014) must also be even, so again we have two choices for f(2014) (2016 or 2018). Thus there are ${2\cdot4^{\bar{2}013}}$ functions $f$ such that $f(1)+f(2)+\cdots+f(2014)$ is even. □

10. Compute the number of ordered pairs $(x,y)$ of integers with $1\leq x<$ $y\leq100$ such that $i^{x}+i^{y}$ is a real number where $i^{2}=-1$

Solution. In order for $i^{x}+i^{y}$ to be a real number, either both $i^{x}$ and $iy$ must themselves be real numbers or we must have $i^{x}+i^{y}=0$ with $i^{x}$ and $iy$ imaginary. We will examine each of these cases in turn. If $i^{x}$ and $i^{y}$ are both real, x and $y$ must both be even numbers. Since there are 50 even numbers between 1 and 100 inclusive, there are $(\frac{50}{2})$ ways to select x and $y$ (since $x<y$ once we choose two numbers we know which must be x and which must be y). Alternatively, we could have $i^{x}=-i^{y}$ with both imaginary. This will occur when one of the numbers has a remainder of 1 upon division by 4 and the other has a remainder of 3 upon division by 4. There are 25 of each of these from 1 to 100 inclusive, so there are $25\cdot25=25^{2}$ ways to choose x and $y$ in this case (as before, once the two numbers are chosen it is predetermined which is x and which is y). Thus, there are $\textstyle{\binom{50}{2}}+25^{2}{\stackrel{\mathrm{ \scriptsize \cdot }}{=}}1850$ total ordered pairs $(x,y)$ such that $1\leq x<y\leq100$ and $i^{x}+i^{y}$ is a real number. □

11. Given a positive integer k and a set $s$ with $|S|=n$ , how many sequences $(T_{1},T_{2},\ldots,T_{k})$ of subsets $T_{i}$ of $S$ are there such that $T_{1}\subseteq T_{2}\subseteq\cdots\subseteq T_{k}?$

Solution. We will consider each element of $S$ one at a time. Note that if an element $x\in S$ is in $T_{i}.$ , then $x\in T_{j}$ for all $j\geq i.$ Thus we can uniquely determine the subsets by deciding which subset an element first appears in: $T_{1},T_{2},\ldots,T_{k}$ or if it does not appear at all. This is a total of $k+1$ possibilities for each of the $n$ elements of $S,$ giving a total of $(k+1)^{n}$ sequences of subsets of S such that $T_{1}\subseteq T_{2}\subseteq\cdots\subseteq T_{k}$ $\square$

12. Five regular six-sided dice are rolled. How many ways are there to roll the dice so that the total of the numbers on the five dice is 14?

Solution. Let $n_{1},n_{2},n_{3},n_{4},n_{5}$ be the numbers rolled on each die. So we are essentially counting the positive integral solutions to $n_{1}+n_{2}+$ $n_{3}+n_{4}+n_{5}=14$ where each $n_{i}$ is at most 6. If we let $n_{1}=\ell_{1}+1$ we can simplify our problem even further, looking for nonnegative integral solutions to $\ell_{1}+\ell_{2}+\ell_{3}+\ell_{4}+\ell_{5}=9$ where each $l_{i}$ is at most 5. We will use complementary counting: first counting without the at most 5 restriction, then subtracting off the possible solutions where at least one of the $l_{i}$ is greater than 5.

We know from Example 21 that the number of nonnegative integral solutions to $\ell_{1}+\ell_{2}+\ell_{3}+\ell_{4}+\ell_{5}=9\mathrm{ is }\binom{13}{4}$ . Now suppose that at least one of the $l_{i}$ is greater than 5. Notice that since all $l_{i}$ are nonnegative and their sum is $9,$ at most one can be greater than 5 at a time. There are ${\binom{5}{1}}=5$ ways to choose which of the five variables will be greater than 5. Once chosen, we can assign 6 units to this variable to ensure it is greater than $5,$ leaving 3 extra units to be assigned amongst all 5. Note that this allows the chosen variable to end up with a value greater than 6 so that we can avoid extra casework. The number of ways to assign these 3 units will be $(\frac{7}{4})$ , so our final answer is

$$
{\binom{13}{4}}-5\cdot{\binom{7}{4}}=715-5\cdot35=540.
$$

possible rolls.

13. In Awesome State, the license plates consist of three letters followed by three digits. How many possible license plates have both the letters and the digits form a palindrome? (Note: A palindrome is a sequence that reads the same backwards and forwards.)

Solution. We have 26 choices for the first letter and 26 choices for the second letter as well. Since the letters must form a palindrome, the third letter will be the same as the first so there are $26^{2}$ ways to choose the three letters of the license plate. Similarly, there are 10 choices for the first digit and 10 choices for the second digit, but the third must match the first in order to form a palindrome. In total this gives us $26^{2}\cdot10^{2}=67600$ license plates such that both the letter and digits form a palindrome. $\square$

14. 10 kids are sitting in a row. Each kid receives 1, 2, or 3 candies (al candies are identical). How many ways are there to give candy to kids so that no 2 neighbors have 4 candies in total?

Solution. We begin with the child on the left and move down the row to the right. The first kid can receive 1, 2, or 3 candies so there are 3 choices for how many candies he will receive. For the next child, there will be exactly one number among 1, 2, and 3 that adds with the first child's candies to make $4,$ so we have only 2 choices for how many candies this child will receive. Similarly, the next child only has 2 choices of how many candies to receive so that her candies do not sum to 4 with the second child's candies. This continues for each of the remaining 7 children to give us a total of $3\cdot2^{9}=1536$ possible distributions of candy. $\square$

15. A group of six puppies, four kittens, and three chinchillas are lined up in single file. In how many ways can they be arranged if each puppy is to be behind all smaller puppies, each kitten must stand behind all smaller kittens, and each chinchilla must sit behind all smaller chinchillas?

Solution. We can think of this as the number of ways to arrange six $P^{y}s,$ four $Ks_{i}$ and three $C^{\mathfrak{g}}s.$ , since once we know which positions the animals of a particular species occupy, we know which order they must stand in (namely smallest to largest from front to back). We know the number of arrangements of these letters is $\binom{13}{6,4,3}=60{,}060$ so there are 60,060 lines of animals meeting the given criteria. $\square$

16. Let $(a_{1},a_{2},\ldots,a_{10})$ be a list of the first 10 positive integers such that for each $2\leq i\leq10$ either $a_{i}+1$ or $a_{i}-1$ or both appear somewhere before $a_{i}$ in the list. How many such lists are there?

(2012 AMC 12B)

Solution. We will condition on the first number $a_{1}$ . If $a_{1}=k,$ we must choose $k-1$ of the remaining 9 spots to contain the integers less than k. We know these integers must appear in the order $k-1,k-2,\ldots,1$ to ensure that $a_{i}{+}1$ appears before them on the list. Similarly, the integers greater than k must appear in the order $k+1,k+2,\ldots,10$ to ensure $a_{i}-1$ appears before them on the list. Since the values in a particular slot are determined as soon as we choose which spots contain the $k-1$ integers smaller than $k,$ there are $(9)$ lists meeting the criteria with $a_{1}=k$ . Summing over all values of $k,$ we have

$$
\sum_{k=1}^{10}{\binom{9}{k-1}}=\sum_{j=0}^{9}{\binom{9}{j}}=2^{9}=512{\mathrm{ valid lists }}.
$$

17. Let $S=\{1,2,3,4,5\}$ . How many functions $f:S\to S$ satisfy

$$
f(f(x))=f(x){\mathrm{ for all }}x\in S?
$$

Solution. Notice that if $s\in f(S)\mathrm{ ( i. e., }s$ is in the image of $(f)$ , then $f(s)=s$ since we must have $f(f(x))=f(x)$ for all $x\in S.$ We do casework based on the size of $f(S){\mathrm{ ( i. e. }}$ , how many elements are in the image of $(f)$

• There is only one way to have all five elements of $S$ be in $f(S)$ . In this case, $f(x)=x$ for all $x\in S$

• If there are four elements of S in $f(S)$ , there are ${\binom{5}{4}}=5$ ways to choose which four elements are in $f(S)$ . Each of these elements must map to itself. There are then 4 choices for what the remaining element will map to since it cannot map to itself. This gives a total of $5\cdot4=20$ functions.

• If there are three elements of S in $f(S)$ , there are $(\frac{5}{3})=10$ ways to choose which three they are. There are 3 ways each to assign the mapping of the remaining two elements under $f$ for a total of $10\cdot3^{2}=90$ functions.

• If there are two elements of $S$ in $f(S)$ , there are ${\binom{5}{2}}=10$ ways to choose those two elements. Then for each of the other three elements we have 2 choices for what $f$ maps them to. This gives us $10\cdot2^{3}=80$ different functions.

• If only one element of S is in $f(S)$ , every element of S maps to that element so there are only 5 functions $f$ (one for each element of S).

Since this covers all possible cases for the size of $f(S)$ , we sum them to obtain $1+20+90+80+5=196$ functions from S to $S$ satisfying $f(f(x))=f(x)$ for all $x\in S$

18. In the expansion of $(2x-3y)^{7}$ , what is the coefficient of $x^{4}y^{3}?$

Solution. We know by the binomial theorem that

$$
(x+y)^n=\sum_{k=0}^{n}\binom{n}{k}x^ky^{n-k}
$$

so we know

$$
(2x-3y)^{7}=\sum_{k=0}^{7}{\binom{7}{k}}(2x)^{k}(-3y)^{n-k}
$$

This tells us the $x^{4}y^{3}$ term will be

$$
{\binom{7}{4}}(2x)^{4}(-3y)^{3}=-15120x^{4}y^{3}.
$$

Thus the coefficient is –15120.

$\square$

19. Prove combinatorially that $k{\binom{n}{k}}=n{\binom{n-1}{k-1}}$

Solution. We use a committee forming argument here, counting the number of ways to pick a committee of k people, one of whom is the chairman, from a class of n students.

We know there are $(n)$ ways to choose a group of k students from n total students. Once we have these k people, there are then ${\binom{k}{1}}=k$ ways to choose who will be the chairperson. This gives a total of $k\binom{n}{k}$ ways to choose our committee.

Alternatively, we could first choose our chairman from the n students in the class. There are ${\binom{n}{1}}=n$ ways to do this. We then pick the other $k-1$ committee members from the remaining $n-1$ students; this can be done in ${\binom{n-1}{k-1}}$ ways for a total of $n{\binom{n-1}{k-1}}$ committees.

Since these two quantities count the same thing, they must be equal. Thus we have $k{\binom{n}{k}}=n{\binom{n-1}{k-1}}$ as desired. $\square$

20. Each of the students in a class writes a different 2-digit number on the whiteboard. The teacher claims that no matter what the students write, there will be at least three numbers on the whiteboard whose digits have the same sum. What is the smallest number of the students in the class for the teacher to be correct?

Solution. We solve this problem by applying the Pigeonhole Principle. Let N be the number of students. At most one student can write the number 10 on the board and at most one student can write the number

Break the remaining two digit numbers into sets $A_{k}$ with digit sum equal to k. Thus $A_{2}=\{11,20\},\;A_{3}=\{12,21,30\},\;\ldots,\;A_{17}=\{89,98\}$ There are 16 such sets and these will be our "holes". The remaining $N-2$ students will be our pigeons. If $N-2>32.$ then there must be one of these 16 holes that gets 3 students, and hence the teacher will be correct. Thus the teacher is correct for classes with $N\geq35$ students.

If $N=34,$ then it is easy to see that the teacher can be wrong. For example, if the students write down the 34 numbers 10, 11, 12,... , 29, 38, 39, 48, 49,..., 98, 99, there will be no three numbers on the whiteboard whose digits have the same sum, since the numbers chosen are 11, 99, and the two smallest numbers in each of the sets $A_{k}$

Thus, the smallest number of students in the class for the teacher to be correct is 35. $\square$

21. (a) Show that for any 3 integer points chosen on the line, some pair of them average to another integer.

(b) Show that for any 5 points in $\mathbb{R}^{2}$ with integer coordinates, there exists some pair of them such that the midpoint of the line joining the two points also has integer coordinates.

(c) How many points with integer coordinates do you need for the corresponding result in $\mathbb{R}^{n}?$

## Solution.

(a) If we have 3 integers, by the Pigeonhole Principle at least two of these numbers must have the same parity (odd or even). Since the sum of two numbers with the same parity is even and every even number is a multiple of 2, the average of our pair of numbers with the same parity will be an integer.

(b) Suppose we have 5 points with integer coordinates in $\mathbb{R}^{2}.$ There are $2\cdot2=4$ possible parity combinations for the two coordinates: (odd, odd), (odd, even), (even, odd), and (even, even). If we have 5 points, by the Pigeonhole Principle we know at least two of them must have the same parity combination. Recall that the coordinates of the midpoint of the line segment between two points are the average of the corresponding coordinates of the two endpoints Thus if we take the midpoint of these two points, it will have integer coordinates based on our result in part a.

(c) The result in $\mathbb{R}^{n}$ is: for any $2^{n}+1$ points in $\mathbb{R}^{n}$ with integer coordinates, there exists some pair of them such that the midpoint of the line joining the two points also has integer coordinates. This is due to the fact that there are $2^{n}$ possible parity combinations for points in $\mathbb{R}^{n}$ $\square$

22. Suppose that $A$ is a collection of subsets of $\{1,2,\ldots,n\}$ with the property that any two sets in $A$ have a non-empty intersection. Show that $A$ has at most $2^{n-1}$ elements.

Solution. We know that there are $2^{n}$ total subsets of the set $\{1,2,\ldots,n\}$ We will create $2^{n-1}$ pairs of subsets with each pair consisting of a subset of $\{1,2,\ldots,n\}$ and its complement. In order for $\mathcal{A}$ to satisfy the property that any two sets in $A$ have a non-empty intersection, we cannot have both a set and its complement contained in $A.$ However, if $A$ has more than $2^{n-1}$ elements, by the Pigeonhole Principle there must be one of our pairs such that both subsets are in $A.$ But this violates our property, so $A$ must have at most $2^{n-1}$ elements in order for our property to hold.

23. Prove that for $n\geq1$

$$
{\binom{n}{0}}-{\binom{n}{1}}+{\binom{n}{2}}-{\binom{n}{3}}+\cdots+(-1)^{n}{\binom{n}{n}}=0
$$

by using the binomial theorem.

Solution. The binomial theorem tells us that

$$
(x+y)^n=\binom{n}{0}x^0y^n+\binom{n}{1}x^1y^{n-1}+\cdots+\binom{n}{n}x^ny^0.
$$

Setting $x=-1,y=1$ , this yields

$$
\begin{aligned}0&=(-1+1)^n\\&=\binom{n}{0}(-1)^01^n+\binom{n}{1}(-1)^11^{n-1}+\cdots+\binom{n}{n}(-1)^n1^0\\&=\binom{n}{0}-\binom{n}{1}+\binom{n}{2}-\binom{n}{3}+\cdots+(-1)^n\binom{n}{n}\end{aligned}
$$

as desired.

24. Show that any integer $n\geq2$ has a prime factorization.

Solution. We proceed by strong induction on $n.$

Base Case: $(n=2)$ 2 is prime, so it is its own prime factorization. Induction Hypothesis: Suppose n has a prime factorization for all $2\leq n\leq k$

Inductive Step: Consider $k+1$ . There are two possibilities since $k+1$ is an integer greater than 2: either $k+1$ is prime or it is composite. If $k+1$ is prime, it is its own prime factorization and we are done. Otherwise, there exist some integers $a_{j}$ b with $1<a,b<k+1$ such that $k+1=ab,$ By our strong induction hypothesis, this implies a and $b$ both have prime factorizations. The product of these prime factorizations gives us in turn a prime factorization of $k+1$

By the principle of mathematical induction, this concludes our proof.

25. We have seen two proofs of the identity

$$
2^{n}=\sum_{k=0}^{n}{\binom{n}{k}}={\binom{n}{0}}+{\binom{n}{1}}+\cdots+{\binom{n}{n}},
$$

one by a counting argument and one using the binomial theorem. Now prove this identity using induction on n.

Solution. Base Case: $(n=0)$ , We have $2^{0}=1={\binom{0}{0}}$ , so our identity holds when $n=0$

Induction Hypothesis: Suppose that for some $m\geq0$ , we know

$$
2^{m}=\sum_{k=0}^{m}{\binom{m}{k}}.
$$

Inductive Step: Consider $2^{m+1}$ . We know this is $2\cdot2^{m}$ , so by our induction hypothesis we can substitute and rearrange to obtain

$$
2^{m+1}=2\sum_{k=0}^{m}\binom{m}{k}=\binom{m}{0}+\binom{m}{m}+\sum_{k=1}^{m}\left(\binom{m}{k}+\binom{m}{k-1}\right).
$$

Applying Pascal's Identity and taking advantage of the fact that

$$
{\binom{m}{0}}={\binom{m+1}{0}}={\binom{m}{m}}={\binom{m+1}{m+1}}=1,
$$

we have

$$
2^{m+1}=\binom{m}{0}+\binom{m}{m}+\sum_{k=1}^{m}\binom{m+1}{k}=\sum_{k=0}^{m+1}\binom{m+1}{k}
$$

as desired. $By$ the principle of mathematical induction, this concludes our proof. □

26. Consider the recurrence $a_{n}\;=\;28a_{n-2}-3a_{n-1}$ with initial conditions $a_{0}=2$ and $a_{1}=19$ . Find a closed form for $a_{n}$

Solution. Suppose our solution has the form $a_{n}=c{\cdot}r^{n}$ for some constants c and r. We can substitute into our recurrence

$$
\begin{aligned}{a_{n}}&{{}=28a_{n-2}-3a_{n-1}}\\ {c\cdot r^{n}}&{{}=28\cdot c\cdot r^{n-2}-3\cdot c\cdot r^{n-1}.}\\ \end{aligned}
$$

This implies

$$
\begin{aligned}c\cdot r^{n}+3\cdot c\cdot r^{n-1}-28\cdot c\cdot r^{n-2}&=0\\r^{2}+3r-28&=0\\(r-4)(r+7)&=0\end{aligned}\qquad(dividingbyc\cdot r^{n-2})
$$

This tells us that $r=4$ or $r=-7.$ , This gives us a general solution of

$$
a_{n}=c_{1}4^{n}+c_{2}(-7)^{n}.
$$

Now we use our initial conditions to find ${c_{1}}$ and ${c_{2}}$ . We note that

$$
\begin{aligned}2&=a_{0}&=c_{1}4^{0}+c_{2}(-7)^{0}&=c_{1}+c_{2}\\19&=a_{1}&=c_{1}4^{1}+c_{2}(-7)^{1}&=4c_{1}-7c_{2}\end{aligned}
$$

This gives us a system of linear equations which we can solve to obtain $c_{1}=3$ and $c_{2}=-1$ . Thus our closed form for $a_{n}$ is

$$
a_{n}=3\cdot4^{n}-(-7)^{n}.
$$

27. Define a graph $Q_{k}$ for $k\geq1$ to be the “k-cube $\mathtt{graph}^{\mathfrak{n}}$ . Each vertex of $Q_{k}$ corresponds to some length k binary string. Two vertices are adjacent if and only if their strings differ in exactly 1 coordinate. How many vertices does the graph $Q_{k}$ have? How many edges does $Q_{k}$ have? (Note: your answers to both of these questions should be functions of k.)

Solution. Each vertex of $Q_{k}$ represents a binary string of length k. There are $2^{h}$ binary strings of length k, and thus $2^{k}$ vertices of $Q_{k}$

The degree of any vertex in our graph will be exactly k (there is one edge for each coordinate being flipped). By the Handshaking Lemma, we know

$$
\sum_{v\in V(Q_{k})}d(v)=\sum_{v\in V(Q_{k})}k=k\cdot2^{k}=2|E(Q_{k})|
$$

so the number of edges in $Q_{k}$ is $k\cdot2^{k-1}$

$\square$

28. Show that the number of vertices of odd degree in a graph must be even.

Solution. Recall that the Handshaking Lemma states that

$$
\sum_{v\in V}d(v)=2|E|.
$$

In particular, this means that if we sum up the degree of all vertices in the graph, we get an even number. Since the sum of all the even degrees will be even, this implies the sum of the odd degrees must also be even in order for the total sum to be even. But this means we must sum up an even number of odd degrees, and since each degree corresponds to a vertex in our graph, we conclude that the number of vertices of odd degree in a graph must be even. $\square$

29. Give a formula for $\chi(\overline{{K_{n}}};k)$ and $\chi(K_{n};k)$ . Note that $\overline{{K_{n}}}$ indicates the graph on n vertices with no edges. You may assume $k\geq\chi(K_{n})$

Solution. Because there are no edges in $\overline{{K_{n}}},$ , there are no restrictions on the colors of the vertices; that is, each vertex may receive any of the k possible colors. Thus, $\chi(\overline{{K_{n}}};k)=k^{n}$

Now consider the complete graph $K_{n}$ . Let the vertices of our $K_{n}$ be $v_{1},v_{2},\ldots,v_{n}$ . We will assign colors to the vertices in order. We can assign any of the k colors to ${v_{1}}$ . Since $v_{2}$ is adjacent to ${v_{1}}$ , it cannot be the same color, so we have $k-1$ options for coloring ${v_{2}}.$ Similarly, v3 is adjacent to both ${v_{2}}$ and ${v_{1}}$ so there are $k-2$ allowed colors for its assignment. This pattern continues, yielding

$$
\chi(K_{n};k)=k\cdot(k-1)\cdot(k-2)\cdots(k-n+1)={\frac{k!}{(n-k)!}}.
$$

$\square$

30. A graph $G=(V,E)$ is called bipartite if there exists some partition $X,Y$ of $V(\mathrm{ i. e., }X\cup Y=V$ and $X\cap Y=\varnothing)$ such that every edge of G has one endpoint in X and one endpoint in Y. Explain why every bipartite graph is 2-colorable.

Solution. We claim that coloring all vertices of X with one color (say red) and all vertices of Y with a second color (say blue) gives a proper 2-coloring of a bipartite graph. Since any edge in a bipartite graph must have exactly one endpoint in X and one endpoint in $Y,$ every edge of our graph has one red and one blue endpoint. Thus, no two adjacent vertices are the same color, so this is a proper 2-coloring, implying any bipartite graph is 2-colorable. $\square$

31. Let $b_{n}$ the number of ways to write a positive integer n as a sum of nonnegative powers of 2, where by convention we set $b_{0}=1$ . Find the generating function for this sequence and use it to prove that $b_{n}=\sum_{k=0}^{\lfloor\frac{n}{2}\rfloor}b_{k}.$

Solution. This is a standard example for using products of generating functions. The sums of copies of $2^{j}$ correspond to the generating function $1+X^{2^{j}}+X^{2\cdot2^{j}}+X^{3\cdot2^{j}}+\ldots.$ Hence the generating function for the sequence $(b_{n})$ is

$$
F(X)=\sum_{k=0}^{\infty}b_{k}X^{k}=\prod_{j=0}^{\infty}(1+X^{2^{j}}+X^{2\cdot2^{j}}+X^{3\cdot2^{j}}+\ldots).
$$

Now obviously $1+X^{2^{j}}+X^{2\cdot2^{j}}+X^{3\cdot2^{j}}+\ldots={\frac{1}{1-X^{2^{j}}}},\;\mathrm{ so }$

$$
F(X)=\prod_{j=0}^{\infty}{\frac{1}{1-X^{2^{j}}}}
$$

Now let us denote by $a_{n}=\sum_{k=0}^{\lfloor\frac{n}{2}\rfloor}b_{k}.$ The trick is to prove that the generating function of $a_{n}$ is the same as that of $b_{n}$

Thus consider

$$
G(X)=\sum_{n\geq0}a_{n}X^{n}=\sum_{n\geq0}\left(\sum_{k=0}^{\lfloor\frac{n}{2}\rfloor}b_{k}\right)X^{n}.
$$

Switching the order of sums, we have

$$
G(X)=\sum_{k\geq0}b_{k}(X^{2k}+X^{2k+1}+\ldots)=\sum_{k\geq0}b_{k}{\frac{X^{2k}}{1-X}}.
$$

Thus we see that

$$
G(X)={\frac{1}{1-X}}\sum_{k\geq0}b_{k}X^{2k}={\frac{F(X^{2})}{1-X}}=F(X).
$$

32. Let n be a positive integer. Show that the number of partitions of $n,$ where each part appears at least twice, is equal to the number of partitions of n into parts that are divisible by 2 or 3.

Solution. Again we are interested the two sequences considered have the same generating function. Let $a_{n}$ be the number of partitions of n where each part appears at least twice and the number of partitions of n $b_{n}$ where each part is divisible by 2 or 3.

Also let $F(X)=\sum_{n\geq0}a_{n}X^{n}{\mathrm{ and }}G(X)=\sum_{n\geq0}b_{n}X^{n}.$

According to the hypothesis

$$
F(X)=\prod_{k=1}^{\infty}(1+X^{2k}+X^{3k}+\ldots+X^{nk}+\ldots)
$$

and thus we can rewrite as

$$
F(X)=\prod_{k=1}^{\infty}(1+X^{k}+X^{2k}+X^{3k}+\ldots-X^{k})=\prod_{k=1}^{\infty}\left({\frac{1}{1-X^{k}}}-X^{k}\right)
$$

We obtain the equality

$$
F(X)=\prod_{k=1}^{\infty}{\frac{X^{2k}-X^{k}+1}{1-X^{k}}}.
$$

For the second generating function we can at first write as

$$
G(X)=\prod_{k=1}^{\infty}{\frac{\left(\displaystyle\sum_{i=0}^{\infty}X^{2ki}\right)\left(\displaystyle\sum_{i=0}^{\infty}X^{3ki}\right)}{\displaystyle\sum_{i=0}^{\infty}X^{6ki}}}.
$$

since when we take multiples of 2 or 3 on top we are overcounting the multiples of 6.

Now again we can rewrite

$$
\begin{aligned}G(X)&=\prod_{k=1}^{\infty}\frac{1-X^{6k}}{(1-X^{2k})(1-X^{3k})}\\&=\prod_{k=1}^{\infty}\frac{(1-X^{3k})(1+X^{3k})}{(1-X^{2k})(1-X^{3k})}\\&=\prod_{k=1}^{\infty}\frac{1+X^{3k}}{1-X^{2k}}.\\ \end{aligned}
$$

The fact that $F(X)=G(X)$ now boils down to the identity

$$
1+a^{3}=(1+a)(1-a+a^{2})
$$

applied to each $a=X^{k}$ in the infinite product.

33. Let $f(n,k)$ be the number of ways of distributing k candies to n children so that each child receives at most 2 candies. For example $f(3,7)=0$ $f(3,6)=1,f(3,4)=6$ . Determine the value of

$$
\begin{aligned}f(2006,1)&+f(2006,4)+\ldots+f(2006,1000)\\&+f(2006,1003)+\ldots+f(2006,4012).\end{aligned}
$$

(Adapted Canada 2006)

Solution. Note that $f(n,k)$ is the number of solutions $(x_{1},x_{2},\cdots,x_{n})$ to $x_{1}+x_{2}+\cdots+x_{n}=k$ where $x_{i}\in\{0,1,2\}$ for $1\leq i\leq n$ . Equivalently, $f(n,k)$ is the coefficient of $X^{k}$ in $G(X)=(1+X+X^{2})^{n}$

Let $\omega$ be a primitive third root of unity. Note that

$$
\frac{1}{3}[G(X)+\omega^{2}G(\omega X)+\omega G(\omega^{2}X)]=f(n,1)X+f(n,4)X^{4}+f(n,7)X^{7}+\cdots
$$

Plugging in $X=1$ we get

$$
\frac{1}{3}[G(1)+\omega^{2}G(\omega)+\omega G(\omega^{2})]=f(n,1)+f(n,4)+f(n,7)+\cdots
$$

Now it is easy to see that $G(1)=3^{n},G(\omega)=0,G(\omega^{2})=0$ so the desired sum is simply $3^{n-1}$ . The answer to the problem is thus ${3^{2005}}$

Alternate Solution. Note that, after unwinding definitions, the requested sum is the number of ways to distribute a number of candies which is 1 mod 3 to the 2006 children. For this we use the Product Rule, going through the children in order. For the first child, there are 3 possibilities, we give him 0, 1, or 2 candies. □

34. How many n digit numbers are there such that they are divisible by 3 and all their digits are either 2,3, 7,9?

(Romania)

Solution. Let us consider the following generating function

$$
F(X)=\sum_{a+b+c+d=n}X^{2a+3b+7c+9d}.
$$

which quantifies the numbers we have since our number has a digits equal to 2, b digits equal to 3, c digits equal to 7 and d digits equal to 9. Note that actually

$$
F(X)=(X^{2}+X^{3}+X^{7}+X^{9})^{n}.
$$

Also from the initial expression we need something that detects divisibility by 3 in the exponent, and again we are led to consider a primitive root of unity of order 3, call it $\omega,$

Then $F(\omega)=A+B\omega+C\omega^{2}$ where A represents the number of n digit numbers divisible by 3, B is those which are congruent to 1 modulo 3 and finally $C$ is coming from numbers which are congruent to 2 modulo 3.

From our observation

$$
F(\omega)=(\omega^{2}+\omega^{3}+\omega^{7}+\omega^{9})^{n}=(2+\omega+\omega^{2})^{n}=1,
$$

since $1+\omega+\omega^{2}=0$

Thus $A-1+B\omega+C\omega^{2}=0$ and so $\omega$ is a root of the polynomial $(A-1)+BT+CT^{2}$ , and since the minimal polynomial of ω is $T^{2}+T+1$ it follows that

$$
T^{2}+T+1|(A-1)+BT+CT^{2}
$$

and since they have the same degree we must have $A-1=B=C$ .To finish up note that $A+B+C=F(1)=4^{n}$ so $A={\frac{4^{n}+2}{3}}.$ $\square$

35. Consider n points $P_{1},P_{2},\ldots,P_{n}$ lying on a straight line. We color each point in white, red, green, blue and violet. A coloring is admissible if for each pair of consecutive points $P_{i},P_{i+1}(i=1,2,\ldots,n-1)$ either both points have the same color, or at least one of them is white. How many admissible collorings are there?

(Austrian-Polish 1998)

Solution. Let $w_{n}$ the number of those collorings for which $P_{n}$ is white, $r_{n}$ the number of those collorings where it is red, $g_{n}$ where it is green, $b_{n}$ where it is blue and finally $v_{n}$ where it is violet. We are interested in a recurrence for $s_{n}=w_{n}+r_{n}+g_{n}+b_{n}+v_{n}$

Obviously if $P_{n}$ is white then $P_{n-1}$ can have any color so $w_{n}=s_{n-1}$ If $P_{n}$ is not white then we have the following recurrences

$$
r_{n}=w_{n-1}+r_{n-1}
$$

$$
g_{n}=w_{n-1}+g_{n-1}
$$

$$
b_{n}=w_{n-1}+b_{n-1}
$$

$$
v_{n}=w_{n-1}+v_{n-1}
$$

Thus summing we obtain $s_{n}=s_{n-1}+3w_{n-1}+s_{n-1}=2s_{n-1}+3s_{n-2}$ The characteristic equation is $r^{2}-2r-3=0$ with roots $r_{1}=3$ and $r_{2}=-1$

It follows that $s_{n}=C_{1}3^{n}+C_{2}(-1)^{n}$ . Since $s_{1}=5$ and $s_{2}=13$ , solving we have $C_{1}=\frac{3}{2}$ and $C_{2}=-\frac{1}{2}$ thus

$$
s_{n}={\frac{3^{n+1}+(-1)^{n+1}}{2}}.
$$

36. At a summer camp there are n girls, $G_{1},G_{2},\ldots,G_{n}$ and $2n-1$ boys $B_{1},B_{2},\ldots,B_{2n-1}$ . Girl $G_{i}$ knows boys $B_{1},B_{2},\ldots,B_{2i-1}$ and no others. Prove that the number of ways to choose $r$ boy-girl pairs so that each girl in the pair knows the boy in the pair is ${\binom{n}{r}}{\frac{n!}{(n-r)!}}.$

(Czech-Slovak Match 1998)

Solution. Let $P(n,r)$ the number of such pairings. We seek to obtain a recurrence relation.

If the girl $G_{n}$ is not in the pairs then we simply have $P(n-1,r)$

If the girl $G_{n}$ in included in the pairs, then obviously the other $r-1$ girls can be paired with boys in $P(n{-}1,r{-}1)$ ways and she will still have $2n{-}r$ boys to choose from to make a a pair. Thus we have $(2n{-}r)P(n{-}1,r{-}1)$ such pairings.

Thus $P(n,r)=P(n-1,r)+(2n-r)P(n-1,r-1).$

To finish up it suffices to show that we have agreement for $r=1$ and that the two sequences satisfy the same recurrence.

For $r=1$ we have $P(n,1)=1+3+4+\ldots+2n-1=n^{2}$ and they agree and we leave it up to the reader to check the identity involving the binomial coefficients.

37. Let be a positive integer, $p$ $p>1$ . Find the number of $m\times n$ tables with entries in the set $\{1,2,\ldots,p\}$ and such that the sum of elements in each row and each column is not divisible by $p.$

(Mediterranean 2010)

Solution. Let's solve the $1\times n$ case first. We need to find the number of sequences of n terms from $1,2,\ldots p-1$ whose sum is not divisible by $p,$ Let $a_{n}$ be the number of such sequences.

We claim the recurrence $a_{n}=(p-2)a_{n-1}+(p-1)a_{n-2}$ holds. Suppose we have an n-term sequence. If the sum of the frst $n-1$ terms of this sequence is not a multiple of $p,$ say it is $s$ (mod $p)$ , then we can pick the first $n-1$ terms in $a_{n-1}$ ways and the last term can be any residue mod $p$ except 0 and $-s,$ for $(p-2)a_{n-1}$ sequences. If the sum of the first $n-1$ terms is divisible by $p,$ then the sum of the first $n-2$ terms is not a multiple of $p.$ Hence there are $a_{n-2}$ ways to pick these terms. The $(n-1)-st$ term must be the unique value that gives a multiple of $p$ for the sum of the first $n-1$ terms, and the last term can be any of the $p-1$ nonzero values. Thus this case gives $(p-1)a_{n-2}$ sequences. Summing these two cases up gives the desired recurrence.

It is trivial to see that $a_{1}=p-1$ and $a_{2}=(p-1)(p-2)$ . Combining this with the recurrence, which has characteristic polynomial

$$
r^{2}-(p-2)r-(p-1)=0,
$$

and thus roots $r_{1}=-1$ and $\tau_{2}=p-1$ we obtain

$$
a_{n}={\frac{p-1}{p}}\left((p-1)^{n}-(-1)^{n}\right).
$$

The reader may notice the similarity between this answer and the answers to Examples 74 and 91. This part of the current problem, and those two exercises are all essentially the same problem in different guises.

Now let's proceed to the general case. We can consider the top right $(m-1)\times(n-1)$ subgrid of the table and fill it arbitrarily with numbers. There are $p^{(m-1)(n-1)}$ possible ways to do this.

For any of these choices, let the bottom row have entries $x_{1},x_{2},\ldots,x_{n-1},z,$ and the last column have entries $y_{1},\ldots,y_{m-1},z,$ where $z$ is the common element in the corner. We claim that we can construct a bijection to $1\times(m+n-1)$ good tables. If we prove this, we will be done.

To do this let's denote by $r_{1},r,\ldots,r_{n-1}$ the sums of the rows of the $(m-1)\times(n-1)$ subgrid and by $c_{1},\ldots,c_{m-1}$ the sums of the columns of this subgrid. Note that $s\:=\:r_{1}+\ldots+r_{n-1}\:=\:c_{1}+\ldots+c_{m-1}.$ Let us also denote by $z^{*}=y_{1}+\ldots+y_{m-1}+z.$ Our map will send $(x_{1},\ldots,x_{n-1},y_{1},\ldots,y_{m-1},z)$ to the residues modulo $p$ of

$$
(x_{1}+r_{1},\ldots,x_{n-1}+r_{n-1},-(y_{1}+c_{1}),\ldots,-(y_{m-1}+c_{m-1}),z^{*}).
$$

The checking is easy. Each component is nonzero because each is either a row sum of the full table or the negative of a column sum, hence nonzero modulo $p.$ The last step is to note that the sum of all the components is $x_{1}+\ldots+x_{n-1}+z.$ , which is also nonzero since it is the final column sum. Also note that $r_{1},r,\ldots,r_{n-1}$ and $c_{1},\ldots,c_{m-1}$ are fixed, so we can invert the map in an obvious way.

Thus we obtain in total

$$
p^{(m-1)(n-1)-1}(p-1)\left((p-1)^{m+n-1}-(-1)^{m+n-1}\right)\mathrm{ tables }.
$$

38. Let $\mathcal{F}$ be a family of subsets of the set $\{1,2,\ldots,n\}$ such that every element in $\mathcal{F}$ has cardinality 3 and moreover for any two distinct elements $A,B\in{\mathcal{F}}$ we have $|A\cap B|\leq1$ . Prove that

$$
|{\mathcal{F}}|\leq{\frac{n(n-1)}{6}}.
$$

Solution. Consider the collection C of 2-element subsets of any subset from $\mathcal{F},$

From the hypothesis we know that for any two distinct A and B from $\mathcal{F}$ we have $|A\cap B|\leq1$ , so the 2-element subsets of these have to be distinct.

Thus $|\mathcal{C}|=3|\mathcal{F}|$ , since every 3-element set has three 2-element subsets. On the other hand $c$ is contained in the family of all 2-element subsets of $\{1,2,\ldots,n\}$ , thus $|{\mathcal{C}}|\leq{\binom{n}{2}}$

Thus we obtain $3|\mathcal{F}|\leq{\binom{n}{2}}$ and so $|\mathcal{F}|\leq\frac{n(n-1)}{6}.$

39. Let S be a set of n persons such that:

(a) Any person is acquainted to exactly k other persons in S.

(b) Any two persons that are acquainted have exactly l common acquaintances in S.

(c) Any two persons that are not acquainted have exactly m common acquaintances in S.

Prove that $m(n-k)-k(k-l)+k-m=0.$

Solution. Rearrange the required equality as $m(n-k-1)=k(k-l-1)$ For a given person $p$ consider the tuples of the type $(p,A,B)$ such that $p$ knows A and $p$ knows B but A does not know B.

At first glance we can choose A in k ways, and since $p$ knows B but A does not know $B,$ it follows that B is not a common acquaintance of $p$ and A and thus we can choose B in $k-l-1$ ways from the acquaintances of $p.$

Thus we have a total of $k(k-l-1)$ tuples. Now sum it over over all $p$ in S to obtain $nk(k-l-1)$ such triples.

Now let's count in a different way, starting from B. We can choose B from $s$ in n ways, then since A does not know B, we can choose A out of $n-k-1$ person, and since $p$ is a common acquiantance of A and B this can be done out of m possibilities. Thus we get a total of $n(n-k-1)m$ of triples. Putting together the two different counts we must have $nk(k-l-1)=n(n-k-1)m$ and the required equality follows. $\square$

40. A school has n students, and each student can take any number of classes. Every class has at least two students in it. We know that if two different classes have at least two common students, then the number of students in these two classes is different. Prove that the number of classes is not greater that $(n-1)^{2}$

(Iran 2010) (Iran 2010)

(Iran 2010)

Solution. For each $2\leq k\leq n$ let $a_{k}$ be the number of classes that have precisely k students. Then the total number of classes is $\sum\limits_{k=2}^{n}a_{k}$

Now, let us look at pairs of students who share a class with precisely k students. By hypothesis, no pair of students share two classes of size $k,$ so there are $a_{k}{\binom{k}{2}}$ such pairs. However, there are at most $\binom{n}{2}$ such pairs, since there are only this many pairs of students. Thus we have the inequality $a_{k}k(k-1)\leq n(n-1)$ or $a_{k}\leq{\cfrac{n(n-1)}{k(k-1)}}.$

Summing up we obtain that the number of classes is at most

$$
\begin{aligned}n(n-1)&\sum_{k=2}^{n}\frac{1}{k(k-1)}=n(n-1)\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac{1}{k}\right)^{2}\\&=n(n-1)\left(1-\frac{1}{n}\right)=(n-1)^{2}.\end{aligned}
$$

41. There are 10001 students at an university. Some students join together to form several clubs (a student may belong to different clubs). Some clubs join together to form several societies (a club may belong to different societies). There are a total of k societies. Suppose that the following conditions hold:

(a) Each pair of students are in exactly one club.

(b) For each student and each society, the student is in exactly one club of the society.

(c) Each club has an odd number of students. In addition, a club with $2m+1$ students ( m is a positive integer) is in exactly m societies.

Find all possible values of k.

(IMO Shortlist 2004)

Solution. Let $\mathcal{C}_{1},...,\mathcal{C}_{n}$ be the clubs at the university and let $2c_{i}+1$ be the number of students in the club $c_{i}$ , for $1\leq i\leq n$

Each club has $\binom{2c_{i}+1}{2}$ pairs of students. Thus $\sum_{i}^{n}\binom{2c_{i}+1}{2}$ gives us the total number of pairs of students. Thus we have the equality

$$
\sum_{i=1}^{n}{\binom{2c_{i}+1}{2}}={\binom{10001}{2}}.
$$

Now let us count something two ways. Condition (b) tells us that each society has precisely 10001 members. Thus the number of pairs of a student and a society he belongs to is equal to 10001k, where k is the number of societies.

We can also count these pairs using the clubs in each society. The last condition, (c), tells us that it is also equal to $\sum_{i=1}^{n}(2c_{i}+1)c_{i}$

Thus we have

$$
\sum_{i=1}^{n}(2c_{i}+1)c_{i}=10001k.
$$

Putting together the two identities we've obtained, we have

$$
10001k=10001\cdot5000\quad\mathrm{ so }\quad k=5000.
$$

Such a distribution can be attained by taking one club to have 10001 students and all 5000 societies to consist of just this club. We may also add any number of clubs with only 1 student belonging to no society.□

42. Each member of a club has at most three enemies in the club. (Here enemies are mutual.) Show that the members can be divided into two groups so that each member in each group has at most one enemy in the group.

Solution. Fix a division of the club members into two groups. Call a pair of people bad if they are in the same group and are enemies. Since there are only finitely many divisions of the club, we can choose one that minimizes the number of bad pairs. We claim that in this division no one will have two enemies in his group.

To see this suppose Bob has two enemies in his group. Then Bob has at most one enemy in the other group. Hence if we move Bob to the other group, we will lower the number of bad pairs. This contradicts our minimallity assumption, hence no such member exists. $\square$

43. Several positive integers are written on a blackboard. One can erase any two distinct integers and write their greatest common divisor and least common multiple instead. Prove that eventually the numbers will stop changing.

(St Petersburg, 1996)

Solution. The first observation is that the product of the numbers written on the board does not change. This is a consequence of the identity $(a,b)\cdot[a,b]=ab,$ where we've used the standard notations for the greatest common divisor and lowest common multiple.

This is not enough to solve the problem. Let us look at $S=\sum_{i=1}^{n}a_{i}$ where $a_{i}$ are the numbers written on the board.

We claim that $S$ increases with each operation; namely we have to prove that $(a,b)+[a,b]\geq a+b$

For this let $a=pq,\;b=pr.$ where $p=(a,b)$ and thus $[a,b]=pqr.$ The inequality becomes $p+pqr\geq pq+pr$ and thus we should have $1+rq\geq r+q$ which is equivalent to $(r-1)(q-1)\geq0$ and this is obvious.

On the other hand we can use a crude bound $S\;\leq\;n\prod_{i=1}^{n}a_{i}.$ and this quantity on the right hand side is invariant under the operations done on the board.

We can conclude thus that since S increases and is bounded, it must at one point stop changing and thus the numbers on the board stop changing. □

44. Which single squares can be removed from a $7\times7$ board so that the rest can be tiled with 1 × 3 trominos?

Solution. We produce the following two labellings of the cells in $7\times7$ board

| 0 | 1 | 2 | 0 | 1 | 2 | 0 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 | 0 | 1 | 2 | 0 | 1 |
| 2 | 0 | 1 | 2 | 0 | 1 | 2 |
| 0 | 1 | 2 | 0 | 1 | 2 | 0 |
| 1 | 2 | 0 | 1 | 2 | 0 | 1 |
| 2 | 0 | 1 | 2 | 0 | 1 | 2 |
| 0 | 1 | 2 | 0 | 1 | 2 | 0 |

| 0 | 1 | 2 | 0 | 1 | 2 | 0 |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | 0 | 1 | 2 | 0 | 1 | 2 |
| 1 | 2 | 0 | 1 | 2 | 0 | 1 |
| 0 | 1 | 2 | 0 | 1 | 2 | 0 |
| 2 | 0 | 1 | 2 | 0 | 1 | 2 |
| 1 | 2 | 0 | 1 | 2 | 0 | 1 |
| 0 | 1 | 2 | 0 | 1 | 2 | 0 |

where think about 0, 1, 2 as modulo 3. No matter how we place a tromino on the board, in either labeling we have that the sum of the labels inside it is 0 modulo 3.

Since the sum of the the labels in the cells, in both labellings, is equal to 0 modulo 3; if such a covering exists we must have removed a cell labeled with 0 in both cases.

Thus the removed cell must be in one of the following cell positions (starting from top left): (1, 1), (1, 4), (1, 7), (4, 1), (4, 4), (4, 7), (7, 1), $(7,4),(7,7)$

Finally, note that if any of these cells is removed, then it is easy to find a tiling with 1 × 3 trominos. $\square$

45. An m × n array of real numbers is given. When the sum of the numbers in any row or column is negative, we may switch the signs of all the numbers in that row or column. If this operation is iterated, prove that all of the row or column sums eventually become nonnegative.

(Russia)

Solution. Let S be the sum of all the mn numbers in the table. Note that after an operation, each number stays the same or turns to its negative. Hence there are at most 2mn possible tables. So S can only have finitely many possible values.

Look for a line (a row or a column) whose numbers have a negative sum. If no such line exists, then we are done. Otherwise, reverse the signs of all the numbers in that line. Then S will increase. Since S can take on only finitely many values, S can increase only finitely many times. So eventually the sum of the numbers in every line must be nonnegative.

46. For a n × n table with positive integer entries we are allowed to make the following operations: multiply each entry of a row by 2 or subtract 1 from each number in a column. Prove that we can always reach a table where are all the entries are 0.

Solution. We will show that it is possible to make any column into a column of all ones, keeping all entries positive. If one has done this, then subtracting one from that column will leave a column of all zeroes. Once it has all zeroes no row operation will change it and neither will a column operation on a different column, so we can effectively reduce to the case of a grid with one fewer column.

We will show that by row operations and column operations on the last column, we can make it into the all ones column. Over all combinations of these operations that give only positive numbers in this column, consider the outcome for which the sum of the elements is lowest. Let $c_{1},c_{2},\ldots,c_{n}$ be the resulting entries.

First, note that we must have some 1's among these entries. Otherwise, we could subtract a 1 from each entry of the last column and thus get a lower sum. Assume without loss of generality, that $c_{1},\ldots,c_{k}$ are equal to 1, with $k<n$ . Now, multiply the first k rows by 2 and subtract one from the last column.

Thus our entries would have become $(1,\ldots,1,c_{k+1}-1,\ldots,c_{n}-1)$ which has a lower sum, a contradiction.

Thus we must end with the last column consisting only of 1's and sub tracting a 1 from each entry would make it all zeroes. Hence we can drop this column. Since we have not performed a column operation on any other column, all the remaining entries will still be positive.

47. Alfred and Bonnie play a game in which they take turns tossing a fair coin. The winner is the first person to obtain a head. They play this game several times, with the stipulation that the loser of a game goes first in the next game. Suppose Alfred goes first in the first game, what is the probability that he wins the 6th game?

(AIME 1993)

Solution. Since play always alternates between Alfred and Bonnie, we can imagine that they alternate flipping a coin, and we ask for the prob ability that Alfred gets the 6th heads overall.

In general, let $a_{n}$ be the probability that the first player gets the nth heads overall. We will write down a recursion for $a_{n}$ . Suppose the first player, gets a tail (which occurs with probability $1/2)$ . Then he effectively becomes the second player. Hence the probability that he gets the n-th head is $1-a_{n}$ . Suppose the first player gets a head (also probability 1/2). If $n=1$ , then he gets the first head and wins. $\operatorname{ If }n>1$ then he effectively becomes the second player and the contest becomes to get the $(n-1)$ -st head. Hence he wins with probability $1-a_{n-1}$ Note that we can combine these two cases if we define $a_{0}=0$ . Thus we get

$$
a_{n}=\frac{1}{2}(1-a_{n})+\frac{1}{2}(1-a_{n-1}),
$$

or after rearranging

$$
a_{n}={\frac{2-a_{n-1}}{3}}.
$$

To solve this we let $x_{n}{=}a_{n}-\frac{1}{2}.$ Then $x_{0}=-\frac{1}{2}$ and the recursion becomes $x_{n}=-\frac{x_{n-1}}{3}$ . Hence

$$
x_{n}={\frac{(-1)^{n-1}}{2\cdot3^{n}}}\quad{\mathrm{ and }}\quad a_{n}={\frac{1}{2}}+{\frac{(-1)^{n-1}}{2\cdot3^{n}}}.
$$

In particular,

$$
a_{6}={\frac{364}{729}}.
$$

48. Let $A_{1},A_{2},\ldots,A_{k}$ be subsets of $\{1,2,\ldots,n\}$ , each with three elements. Show that it is possible to color the elements of $\{1,2,\ldots,n\}$ with c colors, such that at most $\frac{k}{c^{2}}$ of the $A_{i}\gamma_{s}$ are monochromatic.

Solution. Look at random colorings, where we assign each of the c colors to an element with equal probability $1/c$ and with different elements colored independently. Let X be the random variable whose value is the number of monochromatic sets among the $A_{i}$

The probability that a set is monochromatic is obviously equal to $\frac{1}{c^{2}},$ since there are only c ways to monochromatically color a set with 3 elements, and there are $c^{3}$ ways to color it.

Thus $E[X]={\frac{k}{c^{2}}}$ since there are sets and thus there must be a coloring $k$ with at most $\frac{k}{c^{2}}$ of the $A_{i}\gamma_{s}$ monochromatic.

49. Consider a set $s$ with n elements. Let $A_{1},\:A_{2},\:\ldots,\:A_{n+1}$ be non-empty distinct subsets of S. Then

$$
\sum_{1\leq i<j\leq n}{\frac{|A_{i}\cap A_{j}|}{|A_{i}|\cdot|A_{j}|}}\geq1.
$$

Solution. Suppose we choose a random element $X_{i}$ of $A_{i},$ where each element of $A_{i}$ is equally likely to be chosen and our choices for different indices are independent. Then there are $|A_{i}|$ possible choices for $X_{i}$ and $|A_{j}|$ possible choices for $X_{j}$ and there are $\{A_{i}\cap A_{j}\}$ ways to choose them to be equal. Hence

$$
P(X_{i}=X_{j})=\frac{|A_{i}\cap A_{j}|}{|A_{i}|\cdot|A_{j}|}.
$$

Let $Y$ be the random variable whose value is the number of pairs $(i,j)$ with $i<j$ and $X_{i}=X_{j}$ . Then by linearity of expectation we have

$$
E[Y]=\sum_{1\leq i<j\leq n}{\frac{|A_{i}\cap A_{j}|}{|A_{i}|\cdot|A_{j}|}}.
$$

Since overall we chose $n+1$ elements of $S,$ the Pigeonhole Principle implies two of them must be equal. Hence $Y\geq1$ for any choice and $E[Y]\geq1$ , which is exactly the desired inequality. □

50. Let $a_{j},b_{j},c_{j}$ be integers for $1\leq j\leq N$ . Assume for each $j,$ at least one of $a_{j},b_{j},c_{j}$ is odd. Show that there exists integers $r,s,t$ such that $ra_{j}+sb_{j}+tc_{j}$ is odd for at least $\frac{4N}{7}$ of the values of $j,1\leq j\leq N$

(Putnam 2000)

Solution. We begin with an easy observation. We will work modulo 2. Suppose that $a,b,c\in\mathbb{Z}/2\mathbb{Z}$ are not all zero. Then there are four choices of $r,s,t\in\mathbb{Z}/2\mathbb{Z}$ such that $ra+sb+tc=1$

Now choose $r,s,t\in\mathbb{Z}/2\mathbb{Z}$ randomly (uniformly) not all zero, and let $X_{1},X_{2},\ldots,X_{N}$ be random variables for the events $ra_{i}+sb_{i}+tc_{i}=1$ where $X_{i}$ is 1 if $ra_{i}+sb_{i}+tc_{i}=1$ , and 0 otherwise.

Then since there are 7 choices for $(r,s,t)$ and using the observation at the beginning we have that $E[X_{i}]={\cfrac{4}{7}}.$ By using linearity of expectation

$$
E[X_{1}+\ldots+X_{N}]=E[X_{1}]+\ldots+E[X_{N}]=\frac{4N}{7}.
$$

As $X_{1}+\ldots+X_{N}$ is a random variable giving the number of possible values for i such that $ra_{i}+sb_{i}+tc_{i}=1$ , we immediately conclude that there is a choice of $r,s,t$ that gives at least $\frac{4N}{7}$ values of i such that $ra_{i}+sb_{i}+tc_{i}=1$ in $\mathbb{Z}/2\mathbb{Z}$ , as desired.

51. What is the probability that n random points on a circle are contained in a semicircle?

Solution. Suppose the points are $x_{1},\ldots,x_{n}$ . Call a point xi a leftmost point if $x_{j}\in[x_{i},x_{i}+\pi)$ for all $j$ (addition is modulo $2\pi)$ . Note that the collection of n random points will be contained in a semicircle if and only if there is a leftmost point. For any pair $i,j$ of distinct indices, the probability that $x_{j}\in[x_{i},x_{i}+\pi)$ is obviously $1/2$ . Thus the probability that $x_{i}$ is a leftmost point is $\frac{1}{2^{n-1}}.$

Note that if $x_{j}\:\in\:[x_{i},x_{i}+\pi)$ , then $x_{i}\notin\{x_{j},x_{j}+\pi\}$ Thus for any configuration there is at most one leftmost point. Thus the expected number of leftmost points is the same as the probability that there is a leftmost point. Since there are n points each with a probability of $\frac{1}{2^{n-1}}$ of being leftmost, we get that the probability is $\frac{n}{2^{n-1}}.$ $\square$

52. A broken line with length greater than 1000 lies inside a unit square. Prove that there exists a line which intersects the broken line in at least 501 points.

Solution. Denote by $A_{1},\ldots,A_{n}$ the vertices of the broken line, let $P_{1},\ldots,P_{n}$ be the projections on a horizontal side of the square and let $R_{1},\ldots,R_{n}$ be the projections on a vertical side.

By the triangle inequality

$$
A_{i}A_{i+1}\leq P_{i}P_{i+1}+R_{i}R_{i+1}.
$$

Thus

$$
\sum_{i=1}^{n-1}P_{i}P_{i+1}+\sum_{i=1}^{n-1}R_{i}R_{i+1}>1000.
$$

Thus we can assume without loss of generality that

$$
\sum_{i=1}^{n-1}P_{i}P_{i+1}>500.
$$

Since the union of the segments $P_{i}P_{i+1}$ has total length greater than 500 and all these segments lie on a side of the unit square, there must some point that is in at least 501 of them. Call it B. Then the vertical line through B intersects at least 501 of the segments $A_{i}A_{i+1}$ $\square$

53. Prove that 2015 points, no three collinear, in the plane determine at least 403 convex quadrilaterals, which have disjoint interiors.

Solution. There are only finitely many lines passing through two of the 2015 points, so we can choose a line l which is not parallel to any of them. Regard the line l as being horizontal. Then the 2015 points all have different y-coordinates. Hence we can assume they are ordered $P_{1},\dots,P_{2015}$ in increasing order of y-coordinates. Break these points into 403 sets of 5 so that the k-th set is $\{P_{5k-4},P_{5k-3},P_{5k-2},P_{5k-1},P_{5k}\}$ . By Example 110, we can pick 4 vertices from each of these sets which are vertices of a convex quadrilateral.

It remains to show that these quadrilaterals are disjoint. But this is easy. If $j<k,$ then since the y-coordinates are increasing, we can choose a horizontal line m which is above $P_{5j}$ , the highest point in the first set and below $P_{5k-4},$ the lowest point in the second. Hence the j-th convex quadrilateral is below m and the k-th is above m. Thus they cannot meet. $\square$

54. Given 2n distinct points, no three collinear, in the plane, if we color n of them with red and n of them with blue, prove that we can connect each blue with a red point such that the pairwise segments are nonintersecting.

Solution. Consider all possible pairings of red and blue points. For each pairing P, we define the sum $\stackrel{\mathcal{P}}{S(\mathcal{P})}=\sum_{i=1}^{n}R_{i}B_{i}.$ , where $R_{i}$ and $B_{i}$ are the red points and blue points, respectively, and paired points have the same index.

Since the number of pairings is finite, we can consider a pairing such that the sum for that pairing is minimal. Let's show that this pairing satisfies the conditions of the problem.

Assume the contrary. This would mean that there exist four points $A=B_{i},B=B_{j},C=R_{i}$ , and $D=R_{j}$ such that $AC$ intersects BD. Thus the quadrilateral ABCD is convex.

It follows easily from the triangle inequality, that in this case $AD+BC<$ $AC+BD$ . Define a new pairing by making $C=R_{j}$ and $D=R_{i},$ keeping the other points the same. This would lead to a new pairing with a lower sum, and thus we have a contradiction. □

55. Suppose that a set S in the plane containing n points has the property that any three points can be covered by an infinite strip of width 1. Prove that S can be covered by a strip of width 2

(Balkan Math Olympiad 2010)

Solution. Let's start like in Example 107. Consider the triangle ABC with vertices in S of maximal area. Let $D,E,F$ be the points such A is the middpoint of $EF,$ ,B is the midpoint of FD, and C is the midpoint of DE. We know from the argument in Example 107, that the set S is contained completely inside the triangle DEF.

By the hypothesis $\Delta ABC$ can be covered by a strip of width 1. Let G be the centroid of $\Delta ABC,$ and consider the homothety centered at G with ratio -2. This will send triangle $\Delta ABC$ to triangle $\Delta DEF$ and the strip of width 1 containing $\triangle ABC$ will be sent to a strip of width 2 containing $\Delta DEF$ . Thus we are done since $s$ is contained in triangle $\Delta DEF$

## Alternate Solution.

Lemma. The minimum width w of a strip containing triangle $\triangle ABC$ is the length h of the altitude to the longest side.

Proof. It is easy to see that triangle $\triangle ABC$ is contained in a strip of width h. Merely, take the strip between the line through the longest side and the parallel to that side through the opposite vertex. Hence $w\leq h.$

Suppose $\triangle ABC$ is contained in a strip of width w between parallel lines l and m. Without loss of generality, we may assume the projection of B onto l lies between the projections of A and $C$ onto l. Then there is a vertical segment through B of length at most w that meets $AC$ Since the altidude from B to $AC$ is the shortest segment joining B to $AC$ we have $w\geq h_{B}$ . Since the altitude to the longest side is the shortest of the three altitudes, we have $w\geq h$ . Combining these we see that $w=h$

Solving the problem with this lemma is easy. Let A and B be points in S at a maximum distance apart. Then for any point C in S, the side AB is the longest side of triangle $\triangle ABC$ , and hence by the lemma, C lies at distance at most 1 from the line AB. Thus S lies in the strip of width two whose midline is the line AB. $\square$

56. Let S be a set of points, no three collinear, with at least three points, such that for any distinct $A,B,C\in S$ the circumcenter of $\Delta ABC$ is in S. Prove that S is infinite.

Solution. Assume the contrary. Consider the triangle $\triangle ABC$ with vertices in S of minimum circumradius. Let R be the circumradius of $\triangle ABC$ and assume without loss of generality that $\angle A\geq\angle B\geq\angle C$

We have two cases

a) The triangle $\Delta ABC$ is obtuse or right. Let O the circumcenter. Since $\angle ACB\leq45^{\circ}$ , triangle $\triangle AOB$ has circumradius

$$
\frac{AB}{2\sin\angle AOB}=\frac{2R\sin\angle ACB}{2\sin(2\angle ACB)}=\frac{R}{2\cos\angle ACB}\leq\frac{R}{\sqrt{2}}<R,
$$

and we contradict the minimality of R.

b) The triangle $\Delta ABC$ is acute. Note that $\angle BAC\geq60^{\circ}$ . Now look at triangle $\Delta BOC$ . The circumradius is

$$
\frac{BC}{2\sin\angle BOC}=\frac{2R\sin\angle BAC}{2\sin(2\angle BAC)}=\frac{R}{2\cos\angle ABC}\leq\frac{R}{2\cos60^{\circ}}=R.
$$

By minimality of R, we must have equality. Thus the triangle $\triangle ABC$ must be equilateral. However, in this case we get a contradiction with part a) since $\Delta BOC$ is an obtuse triangle with minimal circumradius R. $\square$