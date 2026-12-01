---
title: "Chapter 4 Principle of Inclusion-Exclusion"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 39-48 页

# Chapter 4

# Principle of Inclusion-Exclusion

Sometimes, the set that we are trying to count can be expressed as the union of several other sets. If the sets are disjoint, we can apply the Sum Rule to determine our final count. But what if the sets overlap? This is where the Principle of Inclusion-Exclusion (PIE) comes into play.

Let's look at some smaller cases to motivate the general form of this principle. Suppose we have two sets A and B and want to find the size of $A\cup B$ When we add $|A|$ and |B| we end up counting any element that is in both A and B (i.e., in $A\cap B)$ twice! To avoid overcounting, we subtract off the size of that intersection to yield

$$
|A\cup B|=|A|+|B|-|A\cap B|.
$$

(PIE for 2 sets)

That wasn't so bad. But what happens when we have three sets instead of two? Things get slightly more complicated. As an example, suppose we have a class of students. Each student in this class likes some combination of armadillos, budgerigars, and capybaras (and every student likes at least one of these animals). Let A be the set of students who like armadillos, B be the set of students who like budgies, and C be the set of students who like capybaras. We would like to know how many students there are in our class, that is we want to find $|A\cup B\cup C|$

We start with $|A|+|B|+|C|$ since this ensures every student gets counted at least once. What gets overcounted when we compute this sum? We can use a Venn Diagram to help us figure this out. The number in each region tells us how many times students in that region have been counted.

![](images/04-Principle of Inclusion-Exclusion/page_39_image_0.jpg)

![](images/04-Principle of Inclusion-Exclusion/page_39_image_1.jpg)

![](images/04-Principle of Inclusion-Exclusion/page_39_image_4.jpg)

|A|+|B|+|C|

We can see there's definitely some overcounting going on. In particular, students who liked two types of animals have been counted twice, and students who like all three animals have been counting three times! To correct for this overcounting, let's try what we did with two sets and subtract off $|A\cap B|$ We will also subtract off $|A\cap C|$ , then $|B\cap C|$ . These are the Venn Diagrams representing the result after each of those steps:

![](images/04-Principle of Inclusion-Exclusion/page_39_image_7.jpg)

![](images/04-Principle of Inclusion-Exclusion/page_39_image_8.jpg)

![](images/04-Principle of Inclusion-Exclusion/page_39_image_9.jpg)

We're close! Now we just have to make sure our centermost region (i.e., the set of students who like all three animals) is counted. To achieve this, we can add back in the size of the intersection of all three sets and everything will have been counted exactly once. To summarize, we've discovered that

$$
\begin{array}{r}{|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|.}\\ {\mathrm{(PIE~for~3~\mathsf{sets})}}\end{array}
$$

Huzzah! But what about even more sets? As you might suspect, there are even more rounds of adding and subtracting to correct for under and overcounting. Fortunately there is a pattern to how PIE works; we have seen the beginning of it in our examples with two and three sets. To get the size of the union of several sets, we...

• start with the sizes of the sets;

• subtract the sizes of the two-set intersections;

• add the sizes of the three-set intersections;

• subtract the sizes of the four-set intersections;

• and so on.

We subtract the sizes of all the even-set intersections and add the sizes of all the odd-set intersections until we get to the end (i.e. the intersection of all the sets). More formally:

Theorem 3. (Principle of Inclusion-Exclusion) If we have n sets $A_{1},A_{2},\ldots,A_{n}$ then

$$
\begin{aligned}\left|A_{1}\cup A_{2}\cup\cdots\cup A_{n}\right|=&\sum_{i=1}^{n}\left|A_{i}\right|\\&-\sum_{i<j}\left|A_{i}\cap A_{j}\right|\\&+\sum_{i<j<k}\left|A_{i}\cap A_{j}\cap A_{k}\right|\\&-\cdots+(-1)^{n-1}\left|A_{1}\cap\cdots\cap A_{n}\right|\end{aligned}
$$

Let's look at how we would apply the Principle of Inclusion-Exclusion to some specific problems. The last three example in this chapter deserve special attention. They are all important theorems in their own right—about counting "onto" functions, the totient function in number theory, and "derangements." Each is proven using PIE!

Example 27. At a particular school, there are 145 students who like pie (the dessert), 103 students who like $\pi$ (the number), and 78 students who like PIE (the Principle of Inclusion-Exclusion). There are 54 students who like pie and $\pi_{r}$ 42 students who like $\pi$ and PIE, and 33 students who like pie and PIE. There are 19 students who like all three. Assuming every student likes at least one of pie, $pi,$ , and PIE, how many students are there at the school?

Solution. This problem is a straightforward application of the Principle of Inclusion-Exclusion. Our sets will be people who like pie (A), people who like π (B), and people who like PIE (C). The Principle of Inclusion-Exclusion tells us

$$
|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|.
$$

Substituting the appropriate values, we have:

$$
|A\cup B\cup C|=145+103+78-54-33-42+19=216
$$

Example 28. In a class there are 40 students. 14 of them like math, 16 like physics, 11 like chemistry. 7 students like both math and physics, 8 students like both physics and chemistry, 5 students like both math and chemistry, and 4 students like all the subjects. How many students do not like any of the subjects?

Solution. This problem uses the Principle of Inclusion-Exclusion along with complementary counting; these techniques are often used together. Let A be the set of students who like math, B be the set of students who like physics, and C be the set of students who like chemistry. Then the set of students who like none of these subjects is $40-|A\cup B\cup C|$ . We compute $|A\cup B\cup C|$ using PIE to get

$$
40-\left|A\cup B\cup C\right|=40-\left(14+16+11-7-8-5+4\right)=15
$$

so there are 15 students who do not like any of the subjects.

Example 29. How many integers between 1 and 240 inclusive are multiples of 4 or 6?

Solution. We know there are $240/4=60$ multiples of 4 between 1 and 240 inclusive and $240/6=40$ multiples of 6 between 1 and 240 inclusive. If we add these two numbers, then we have counted multiples of lcm $(4,6)\simeq12$ twice, since they are counted in each category. To remedy this we subtract off the $240/12=20$ multiples of 24 to get $60+40-20=80$ integers. $\square$

When we have n sets, there is one term for every non-empty intersection of a subset of the sets $A_{1},A_{2},\ldots,A_{n}$ . This means there are $2^{n}-1$ terms on the right side of the PIE formula (Theorem 3). If we are unlucky, this can make PIE impractical when n is large.

Luckily, sometimes we will have a lot of symmetry. In this case, large values of n should not scare us. For example, for any k, we know there are $(n)$ terms representing k-set intersections. What if these are all the same size? Then we can count any one of them and multiply by $(h)$ , making the problem much easier. We see this put to use in the next example.

Example 30. The four sets $A,B,C,$ and D each have 400 elements. The intersection of any two of the sets has 115 elements. The intersection of any three of the sets has 53 elements. The intersection of all four sets has 28 elements. How many elements are there in the union of the four sets?

(2007 Purple Comet)

Solution. This is another straightforward application of PIE. We know each set has 400 elements and there are $n=4$ sets. Each intersection of two sets has 115 elements and there are $(\frac{4}{2})$ such pairs. Each intersection of three sets has 53 elements and there are $(\frac{4}{3})$ such triples. Finally, the intersection of all four sets has 28 elements. Overall, this gives us

$$
|A\cup B\cup C\cup D|=4\cdot400-\binom{4}{2}\cdot115+\binom{4}{3}\cdot53-28=1094.
$$

(You might wonder whether $\binom{4}{1}$ and $(\frac{1}{4})$ should appear in this formula. Where would they go?) $\square$

Example 31. In how many ways can we arrange the letters in the word MEMENTO if no two of the same letter may appear consecutively in an arrangement?

Solution. We know using multinomial coefficients that the total number of ways to arrange the letters of MEMENTO is $7!/(2!2!)$ . The number of ways for the two M's to appear consecutively is $6!/2!$ since we can just treat the two $M^{y}s$ as a single unit and move them together. By similar logic, there are $6!/2!$ ways for the two $E^{9}S$ to appear together. When we subtract these two numbers, we find we have overcorrected for the case where both M's are together and both E's appear together so we must add that back. Treating the M's as a single group and the E's as a single group leaves us with 5 objects and thus 5! arrangements. Overall, this gives us

$$
\frac{7!}{2!2!}-2\frac{6!}{2!}+5!=660
$$

valid arrangements.

Example 32. How many integer solutions are there to the system

$$
w+x+y+z=11\text{ such that }0\leq w,x,y,z\leq4?
$$

Solution. We have seen from Example 21 that there are $\textstyle{\binom{14}{3}}=364$ nonnegative integer solutions to $w+x+y+z=11$ . This takes care of the restriction that $0\leq w,x,y,z.$ We will use complementary counting to determine how many nonnegative integer solutions to our equation are such that at least one of $w,x,y,z$ is greater than 4.

Suppose at least one of our variables is too large. There are 4 ways to choose which of our variables is violating the upper bound of 4. We can assign 5 units to the chosen variable, leaving 6 additional units to be distributed. There are $(\frac{9}{3})$ ways to distribute these units among all 4 variables.

Now suppose at least two of our variables are too large; there are $(\frac{4}{2})$ ways to choose which. When we assign 5 units to each of these variables, we are left with 1 more unit. There are $(\frac{4}{3})$ ways to distribute this. We notice that it is impossible for more than two variables to violate the upper bound while all of our variables are nonnegative, since this would give us a sum of at least 15. Thus, applying the Principle of Inclusion-Exclusion, we have

$$
{\binom{14}{3}}-4\cdot{\binom{9}{3}}+{\binom{4}{2}}{\binom{4}{3}}=52
$$

solutions such that $0\leq w,x,y,z\leq4.$ (Does it surprise you that this excludes most of the original 364 solutions?) $\square$

Problems can be more difficult when they contain variables rather than actual numbers, but they are still approachable as long as we keep the general pattern of the Principle of Inclusion-Exclusion in mind. Of course, if you find the variables muddling up your counting, you can always try substituting some small values for the variables to give yourself a sense of what is going on before moving to the general case.

Example 33. Recall that a function f from X to Y is said to be onto if for every $y\in Y$ , there exists some $x\in X$ such that $y=f(x)$ (i.e., every element of $Y$ is mapped to by $f$ applied to some element of X). Prove that the number $s_{m,n}$ of onto functions $f:X\to Y$ , where $|X|=n$ and $|Y|=m$ (both positive) is given by the expression:

$$
s_{m,n}=m^{n}-{\binom{m}{1}}(m-1)^{n}+{\binom{m}{2}}(m-2)^{n}-\cdots+(-1)^{m-1}{\binom{m}{m-1}}1^{n}.
$$

(A common synonym for “onto" is “surjective".)

Solution. We have two variables in this problem, which may at first seem intimidating. Let's try plugging in a small value for m (say $m=4)$ and see what happens.

It's not immediately clear how we could go about counting onto functions. However, we know that a function that is not onto must “miss" mapping to some element of Y. Counting these functions seems more approachable, so we try complementary counting and the Principle of Inclusion-Exclusion. Let $A_{i}$ be the set of all functions that miss the ith element of $Y$ for $1\leq i\leq4$ . Then what we want to count is

$$
\mathrm{ total }\neq\mathrm{ of functions }-|A_{1}\cup A_{2}\cup A_{3}\cup A_{4}|.
$$

First, how many functions are there from $X$ to Y where $|Y|=4?$ For each $x\in X$ we must choose some element of $Y$ to be $f(x)$ , so there are 4 possible assignments of $f(x)$ for each x. The Product Rule tells us we have $4^{n}$ functions from $x$ to $Y$ .

Now we count the functions that are not onto. This implies at least one element of $Y$ is missed. Suppose a is some element of $Y$ and we wish to count all functions such that a is not mapped to by anything in $X$ . This means we only have 3 possible values for each $f(x)$ , so we end up getting $3^{n}$ functions that miss $a,$ How many possibilities are there for what $a$ could be? There are ${\binom{4}{1}}=4$ possible values of $a.$ Thus overall we have counted ${\binom{4}{1}}\cdot3^{n}$ functions that miss at least one element of $Y$

We know that we have overcounted several functions here (namely those that miss more than one element), so we follow the Principle of Inclusion-Exclusion and continue our count. Next we count functions that miss two elements of $Y$ (say a and $b)$ . There are $2^{n}$ functions that miss both a and $b,$ and there are $\binom{4}{2}$ possible choices for what $\alpha$ and b are, giving us a total of ${4\choose2}\cdot2^{n}$ functions. Similarly, we find there are ${\binom{4}{3}}\cdot1^{n}$ functions missing three of our elements. There are no functions missing all four elements; objects in X have to map to something!

Applying our usual Principle of Inclusion-Exclusion formula yields

$$
s_{4,n}=4^{n}-{\binom{4}{1}}\cdot3^{n}+{\binom{4}{2}}\cdot2^{n}-{\binom{4}{3}}\cdot1^{n},
$$

which agrees with the formula given in the problem statement when $m=4$ Now let's see if we can generalize this.

As with our $m=4$ case, we will use complementary counting and the Principle of Inclusion-Exclusion to determine the number of onto functions. Since $|Y|=m$ and $|X|=n$ , there are m choices for each $x,$ and thus $m^{n}$ total functions $f:X\to Y$

We could go through the cases of at least 1 element being missed, at least 2 elements being missed, and so on as before. Let's see if we can speed this up a bit by considering the case of k elements being missed where $k$ is some integer $1\leq k<m$

Suppose we have a function that misses at least some set $s$ of k elements of $Y$ . That is, $S\subset Y,|S|=k$ , and for each $s\in S$ , there is no $x\in X$ such that $f(x)=s$ . This implies every element of $X$ must be mapped by $f$ to an element in $Y\setminus S$ . There are $m-k$ such elements; thus there are $(m-k)^{n}$ functions that avoid $S.$ Overall there are ${m\choose k}$ subsets $s$ of size $k.$ Applying the Principle of Inclusion-Exclusion, we obtain

$$
\begin{align*}s_{m,n}&=\sum_{k=0}^{m}(-1)^k\binom{m}{k}(m-k)^n\\&=m^n-\binom{m}{1}(m-1)^n+\binom{m}{2}(m-2)^n-\cdots+(-1)^{m-1}\binom{m}{m-1}1^n.\end{align*}
$$

This is exactly what we were asked to prove. Example 34. Euler's Totient function, $\varphi(n)$ is the number of positive integers less than or equal to n that are relatively prime to n (i.e., that share no common factors with n greater than 1). If the prime factorization of n is $n=p_{1}^{\alpha_{1}}p_{2}^{\alpha_{2}}\cdots p_{k}^{\alpha_{k}}$ where the $p_{i}$ are distinct primes and the $\alpha_{i}$ are positive integers, show that

$$
\varphi(n)=n\left(1-{\frac{1}{p_{1}}}\right)\left(1-{\frac{1}{p_{2}}}\right)\cdots\left(1-{\frac{1}{p_{k}}}\right).
$$

Solution. This is a particularly challenging exercise, largely due to the number of variables floating around. Here especially it is useful to plug in actual numerical values of $n$ to try to get a sense of the pattern. Before jumping to the general case, let us examine what happens when $n=360$ We know the prime factorization of 360 is $2^{3}\cdot3^{2}\cdot5$ We will use complementary counting and the Principle of Inclusion-Exclusion to approach this problem.

Let us count how many positive integers less than or equal to 360 share a common factor greater than 1 with 360. Such numbers must be multiples of $2,3,$ or $5,$ so we define A to be the set of positive multiples of 2 up to 360, B to be the set of positive multiples of 3 up to 360, and $C$ to be the set of positive multiples of 5 up to 360. Our answer is then

$$
\begin{align*}\varphi(360)&=360-|A\cup B\cup C|\\&=360-(|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|).\end{align*}
$$

The set A∩ B contains exactly those numbers that are multiples of 2 and $3,$ or multiples of $2\cdot3=6$ Similarly, $A\cap C$ contains the multiples of 10, $B\cap C$ contains the multiples of 15, and $A\cap B\cap C$ contains the multiples of 30. Plugging in the appropriate values, we see

$$
\begin{aligned}\varphi(360)&=360-\frac{360}{2}-\frac{360}{3}-\frac{360}{5}+\frac{360}{6}+\frac{360}{10}+\frac{360}{15}-\frac{360}{30}\\&=360\left(1-\frac{1}{2}-\frac{1}{3}-\frac{1}{5}+\frac{1}{2\cdot3}+\frac{1}{2\cdot5}+\frac{1}{3\cdot5}-\frac{1}{2\cdot3\cdot5}\right)\\&=360\left(1-\frac{1}{2}\right)\left(1-\frac{1}{3}\right)\left(1-\frac{1}{5}\right)\end{aligned}
$$

as expected. Now let us move to the case for general $n.$

As before, we count how many natural numbers less than or equal to n share a common factor greater than 1 with n. Any multiple of $p_{i}$ will share a factor of $p_{i}$ with n. There are $\frac{n}{p_{i}}$ natural numbers less than or equal to $n$ that are multiples of $p_{i}$ . Summing up over all values of i yields $\sum\limits_{i=1}^{k}\frac{n}{p_{i}}$

We know, however, that this is overcounting. By the Principle of Inclusion-Exclusion, we subtract off all numbers that are multiples of two of the $p_{i}^{j}s$ There are $\sum_{1\leq i_{1}<i_{2}\leq k}\frac{n}{p_{i_{1}}p_{i_{2}}}.$ such numbers. Then we add back those that are multiples of three of the $p_{i}^{j}s$ to obtain $\sum_{1\leq i_{1}<i_{2}<i_{3}\leq k}\frac{n}{p_{i_{1}}p_{i_{2}}p_{i_{3}}}.$

We repeat this process till we arrive at multiples of all k primes in the prime factorization of $n.$ yielding $(-1)^{k-1}{\frac{n}{p_{1}p_{2}\cdots p_{k}}}$ added to our sum. Subtracting our result from $n,$ we find

$$
\varphi(n)=n-\sum_{i=1}^{k}{\frac{n}{p_{i}}}+\sum_{1\leq i<j\leq k}{\frac{n}{p_{i}p_{j}}}-\cdots+(-1)^{k}{\frac{n}{p_{1}p_{2}\cdots p_{k}}}.
$$

Finally, this can be factored to yield

$$
\varphi(n)=n\left(1-{\frac{1}{p_{1}}}\right)\left(1-{\frac{1}{p_{2}}}\right)\cdots\left(1-{\frac{1}{p_{k}}}\right)
$$

as desired.

$\square$

Example 35. A derangement of a set of objects is a permutation of those objects such that no object ends up in its orignal spot. For example, 4, 3, 1,2 is a derangement of 1, 2, 3, 4.

Questions involving derangements are often posed as a story problem. For example, suppose that n homework assignments are randomly returned to n students. In how many ways could the papers be returned such that no student gets his or her own homework back (i.e., how many derangements of $1,...,n$ are there)?

Solution. Unsurprisingly, we use the Principle of Inclusion-Exclusion and complementary counting! Let $A_{i}$ be the set of arrangements where student i gets his or her own homework back (for $1\leq i\leq n)$ . We want the total number of ways to return homework, minus $|A_{1}\cup\cdots\cup A_{n}|$ We know that the number of ways to return the homework with no restrictions is simply the number of ways to permute n objects; that is, n!. Now let's determine the number of arrangements where at least one student gets his or her homework back.

Here is where we start using PIE. First we have to add the size of each individual set. Notice that since all the students are treated equally, we can take advantage of symmetry. For any one student $i,\left|A_{i}\right|$ (the number of ways he can get his own homework back) is $(n-1)!$ (since the remaining $n-1$ papers may be distributed in any way). Since there are n such sets, we add $n\cdot(n-1)!$

Now what about the intersection of two sets $|A_{i}\cap A_{j}|$ (i.e., when students i and j get their own papers back)? We can distribute the remaining papers in any way, so there are $(n-2)!$ possibilities. How many intersections of two sets do we have? This is exactly the number of ways to pick a pair of students from our total of n students, which we know is $(n)$ . Thus we subtract off ${n\choose2}(n-2)!$ from our running count.

As we continue working, this pattern continues. If k students get their own homework back, there are $(n)$ ways to choose which students those are and then $(n-k)!$ ways to distribute the rest of the homework. Ultimately, this ends up giving us:

$$
n\cdot(n-1)!-\binom{n}{2}\cdot(n-2)!+\binom{n}{3}\cdot(n-3)!+\cdots+(-1)^{n-1}\binom{n}{n}\cdot0!
$$

Remember though that this is the complement of what we want to count, so we need to subtract it from the total possible ways to return papers $(\mathrm{ i. e., }n!)$

$$
\begin{aligned}n!-n\cdot(n-1)!&+\binom{n}{2}\cdot(n-2)!-\binom{n}{3}\cdot(n-3)!+\cdots+(-1)^n\binom{n}{n}\cdot0!\\&=\sum_{k=0}^{n}(-1)^k\binom{n}{k}(n-k)!\end{aligned}
$$

We can simplify this algebraically to find the number of derangements of n objects is

$$
\begin{aligned}\sum_{k=0}^{n}(-1)^{k}\binom{n}{k}(n-k)!&=\sum_{k=0}^{n}(-1)^{k}\frac{n!}{k!(n-k)!}(n-k)!\\&=n!\sum_{k=0}^{n}\frac{(-1)^{k}}{k!}.\end{aligned}
$$

(This is the famous "derangements formula." If you have studied power series, the sum may look familiar to you. If not, you have many exciting mathematical treats to look forward to!) □