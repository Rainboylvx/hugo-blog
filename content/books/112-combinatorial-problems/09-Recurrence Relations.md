---
title: "Chapter 9 Recurrence Relations"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 87-98 页

## Chapter 9

## Recurrence Relations

Although the Rules of Sum and Product provide powerful tools for counting, there are problems which cannot be solved easily with just these. Some problems resist solutions using more direct methods and instead they can be solved easily using recurrence relations. In this sort of problem, we have a general count that we want to do which depends on a free parameter, say n. For instance, returning to Example 5, we could want to count the number of subsets of $\{1,2,\ldots,n\}$ One approach to solving such a problem is to look at the sequence of all such counts as n varies. In the case of Example 5, we would let $(a_{n})_{n\geq0}$ be the sequence with $a_{n}$ equal to the number of subsets of $\{1,2,\ldots,n\}$ We know from Example 5 that $a_{n}=2^{n}$ , but pretend that you do not know this for the moment. Instead of looking for a formula for $a_{n_{1}}$ we look for a formula for $a_{n}$ in terms of all the previous terms in the sequence, $a_{1},\ldots,a_{n-1}$ . In the case of Example 5, this is very easy. A subset of $\{1,2,\ldots,n\}$ either contains n or it doesn't. If it contains $n,$ , then it is built from a subset of $\{1,2,\ldots,n-1\}$ by adding n. If it doesn't, then it is already a subset of $\{1,2,\ldots,n-1\}$ Hence, we see that there are $a_{n-1}$ subsets of $\{1,2,\ldots,n\}$ that contain n and another $a_{n-1}$ that do not contain n. Thus $a_{n}=2a_{n-1}$

There is an analogy between recurrence relations and induction. In the inductive step of a (strong) induction proof, we show that if we can prove all previous cases of the induction hypothesis, then we can prove the next one. A recurrence relation tells us that if we know all previous terms in the sequence $(a_{n})$ , then we could compute the next one.

If we can find a recurrence relation for the sequence $(a_{n})$ , then we can compute $a_{n}$ reasonably efficiently (in roughly n steps). For some problems this is the best one can do. However, for many recurrence relations, we can use the recurrence to obtain an explicit formula for the general term $a_{n}$ . For example, for the recursion $a_{n}=2a_{n-1}$ , we easily see that the general solution to this recurrence is $a_{n}=C2^{n}$ for some constant C. Using the value of any one term in the sequence (say $a_{0}=1$ , since the only subset of the empty set is the empty set itself), we can determine that $C=1$ and we again have $a_{n}=2^{n}$ Example 68 in the previous section provides another example where we turned a recurrence relation for the Fibonacci numbers into a concrete formula. We also refer the reader to the appendix for some theoretical results on solving recurrence relations

Example 70. We are given sufficiently many tiles of the forms of a $2\times1$ rectangle and $1\times1$ square. Let $n>3$ be a natural number. In how many ways can one tile a rectangle $3\times n$ using these tiles, so that no two $2\times1$ rectangles have overlaps(their borders are adjacent), and each of them has the longer side parallel to the shorter side of the big rectangle?

(Austria 2003)

Solution. Call such a tiling with no two $2\times1$ rectangles having a common point a good tiling. Let us denote by $a_{n}$ the number of good tillings of a $3\times n$ rectangle. We will start from $n=1$ , insisting that all the $2\times1$ rectangles are oriented with the long side vertical. For $n>3$ this agrees with the phrasing of the problem. Drawing the possible pictures, we see that there are 3 ways to tile a $3\times1$ rectangle, so $a_{1}=3$

In the case $n=2$ split the $3\times2$ rectangle into two $3\times1$ vertical bands. If in one of the bands we use a $2\times1$ rectangle, then we can use no such rectangle in the other band, so we must fill in the rest with squares. There are 4 possible placements for the rectangle in the two bands, hence four tilings that use a rectangle. Adding in the tiling using only $1\times1$ squares, we get $a_{2}=5.$

In the general situation, we extend this same approach. For a $3\times(n+1)$ rectangle, we have $n{+}1$ vertical bands of length 3. If we place a $2\times1$ rectangle in the $(n+1)$ -st band, then we are forced to not have a rectangle in the n-th band. Thus the n-th band is tiled using only $1\times1$ squares. Since there are two ways to place the $2\times1$ rectangle in the last band, and we can place any good tiling for a $3\times(n-1)$ rectangle in the first $n-1$ bands, we see that there are $2a_{n-1}$ tillings of this form. On the other hand, if we do not place a $2\times1$ rectangle in the last band, then we must tile it in the only way possible with $1\times1$ squares. In the remaining n bands, we place an arbitrary good tiling for the $3\times n$ rectangle. This gives us $a_{n}$ possible tiling. Combining these cases, we obtain the recurrence $a_{n+1}=a_{n}+2a_{n-1}$ , for $n\geq2$

The theory of second-order constant coefficient linear recurrences lets us use this recurrence to write down a general formula for $a_{n}$ . The characteristic polynomial for this linear recurrence is $r^{2}-r-2=0$ which has roots $r_{1}=2$ and $r_{2}=-1$ . Thus we see that the sequences $2^{n}$ and $(-1)^{n}$ satisfy the recurrence. Hence the general form for such a sequence is $a_{n}=C_{1}2^{n}+C_{2}(-1)^{n}$ for some constants $c_{1}$ and $C_{2}$ . Plugging in the initial values $a_{1}=3$ and $a_{2}=5$ gives us two linear equations $2C_{1}-C_{2}=3$ and $4C_{1}+C_{2}=5$ . Solving these gives $C_{1}=4/3$ and $C_{2}=-1/3$ , hence we obtain that

$$
a_{n}={\frac{2^{n+2}+(-1)^{n+1}}{3}}.
$$

(We could have simplified the arithmetic slightly if we had begun the recursion from $a_{0}=1.)$ $\square$

Example 71. Find the number of subsets of $\{1,2,\ldots,n\}$ that contain no two consecutive elements.

Solution. Let us denote the number of such sets by $a_{n}$ . To obtain a recursion, we look at the last element n. If n is in our set, then $n-1$ cannot be, so we are looking at similar subsets of $\{1,2,\ldots,n-2\}$ . Note that to each such subset, we can adjoin n and get a set with no consecutive numbers. Thus the subsets with no consecutive elements containing n are in bijection with the subsets with no consecutive elements of $\{1,2,\ldots,n-2\}$ , so there are $a_{n-2}$ of these.

The other case is when n is not in our subset and then we have a subset of $\{1,2,\ldots,n-1\}$ with no consecutive elements. There are $a_{n-1}$ of these.

Putting it all together, we get the recurrence relation $a_{n}=a_{n-1}+a_{n-2}.$ Note that $a_{1}=2,a_{2}=3$ , so we see that $a_{n}=F_{n+2}$ where $F_{n}$ are the Fibonacci numbers.

Example 72. Find the number of strings of n letters, each equal to $A,B,C,D$ such that the same letter never occurs three times in succession.

Solution. Let us call us such strings good. We look for a recursion again. Look at what happens when we try to add a new letter to a string of length $n-1$ There are usually 4 choices, but if the string ends in a double letter, then we cannot adjoin this letter again and there are only 3 choices.

The idea is to define two sequences. Let $a_{n}$ be the number of good strings of length n and let be the number of good strings of length n ending in a $b_{n}$ double letter. We will find two recursions relating and, respectively, to $a_{n}$ $b_{n},$ the earlier terms in both sequences. This is more work that finding a recursion for a single sequence, but it makes the individual recursions simpler. This in turn enables us to find more complicated recursions.

We almost found the recursion for above. If a good string of length $a_{n}$ $n-1$ does not end in a double letter (and there are $a_{n-1}-b_{n-1}$ such strings), then there are 4 ways we can add a letter to get a good string of length n. If it does end in a double letter, then there are only 3 ways to add a letter. Hence we get $a_{n}=4(a_{n-1}-b_{n-1})+3b_{n-1}=4a_{n-1}-b_{n-1}$

The recursion for $b_{n}$ is similar. If a good string of length $n-1$ does not end in a double letter, then by repeating its last letter we get a good string of length n which ends in a double letter. If a good string of length $n-1$ ends in a double letter, then there is no way to add a single letter to get a good string of length n ending in a double letter. Hence we get $b_{n}=a_{n-1}-b_{n-1}$

Since we do not need to compute the sequence $b_{n},$ we can eliminate it from our equations to get a recursion just involving $a_{n}$ . The first recurrence gives $b_{n-1}=4a_{n-1}-a_{n}$ and hence $b_{n}=4a_{n}-a_{n+1}$ . Plugging these into the second recursion gives $4a_{n}-a_{n+1}=a_{n-1}-(4a_{n-1}-a_{n})$ or $a_{n+1}\:=\:3a_{n}+3a_{n-1}$ Shifting the index we can write this as $a_{n}=3a_{n-1}+3a_{n-2}$ for $n\geq3$ . It is easy to compute the first two terms in the sequence $\langle a_{1}=4$ and $a_{2}=16)$ , so this would allow us to compute any $a_{n}$

To get a closed formula for $a_{n}$ , we look at the characteristic polynomial $r^{2}-3r-3=0$ of the recursion. This polynomial has roots

$$
r_{1}={\frac{3+{\sqrt{21}}}{2}}{\mathrm{ and }}r_{2}={\frac{3-{\sqrt{21}}}{2}}.
$$

Hence the general solution to this recursion is

$$
a_{n}=C_{1}\left(\frac{3+\sqrt{21}}{2}\right)^{n}+C_{2}\left(\frac{3-\sqrt{21}}{2}\right)^{n}
$$

for constants $C_{1}$ and $C_{2}$ . Plugging in the first two terms in the sequence and solving the resulting equations for $C_{1}$ and $C_{2}$ , we find after a little algebra that

$$
a_{n}=\frac{4}{3\sqrt{21}}\left(\left(\frac{3+\sqrt{21}}{2}\right)^{n+1}-\left(\frac{3-\sqrt{21}}{2}\right)^{n+1}\right).
$$

Example 73. We divide a circle into n circular sectors. Find the number of ways to color these sectors with m colors such that no two adjacent sectors have the same color.

Solution. Call such a coloring good. Let us denote by $c_{n}$ the number of good colorings of the circle split up into n sectors.

Let's see what happens if carelessly we try to count colorings using only the Rule of Product. We can pick the color for the first sector in m ways, the color for the second one in $m-1$ ways, the next one again in $m-1$ ways, and continuing until the end we have $m-1$ colors for the last sector. This would give a total of $m\cdot(m-1)^{n-1}$ colorings.

The reader should notice immediately that this count is not correct. We have not ensured that the first sector and last sector have different colors. The remarkable thing is that if we think more carefully about what we have counted, then we will get a recursion for the sequence $c_{n}$

If the first sector and the last sector have different colors, then we get a good coloring for n sectors. By definition, there are $c_{n}$ such colorings. If we end up with the same color for the first and last sector, then we do not get a good coloring. However, in this case we note that we can fuse the first and last sector and obtain a good coloring for a circle divided into $n-1$ sectors. Thus there are $c_{n-1}$ colorings of this type. Thus we have the recursion $c_{n}+c_{n-1}=m(m-1)^{n-1}$ . The reader should be careful because this is only valid for $n\geq3$ . If we write down the recursion for $n=2$ , we get $c_{1}+c_{2}=m(m-1)$ It is easy to count $c_{2}=m(m-1)$ and $c_{1}=m$ so this is an issue. We can introduce a false value for $c_{I}$ , namely pretend it is 0 and the arithmetic will actually be easier to solve the given recurrence relation. To find a closed formula for $c_{n}$ , let us look at the sum $\sum_{j=2}^{n}(-1)^{n-j}(c_j+c_{j-1}).$ . On one hand, if we unravel this sum by looking at cancellation between consecutive terms, it is equal to $c_{n}+(-1)^{n-2}c_{1}=c_{n}$ . On the other hand, by the above recurrence, n it is equal to $m\sum_{j=2}^{n}(-1)^{n-j}(m-1)^{j-1}$ . This sum is a geometric series, which we can sum to get

$$
c_{n}=m\cdot{\frac{(m-1)^{n}+(-1)^{n}(m-1)}{m-1+1}}=(m-1)^{n}+(-1)^{n}(m-1).
$$

Example 74. Find the number of functions $f:\{1,2,\ldots,n\}\to\{1,2,3,4,5\}$ such that $|f(k+1)-f(k)|\geq3$ for all $k=1,2,\ldots,n-1$

(Romania 2000)

Solution. The idea is pretty straightforward: we have to split up the problem according to the value of $f(n)$ and obtain recursions. There is one slight catch about which we must be careful. If $n=1$ , then it is easy to see that there are 5 such functions since $f(1)$ can have any value. However, if $n\geq2$ , then the function f can never take on the value 3, since it would contradict the inequality. This will make us start our recursion later than you might expect.

So, let $a_{n},\;b_{n},\;c_{n}$ and $d_{n}$ be the number of such functions with $f(n)=1$ $f(n)=2,f(n)=4,$ and $f(n)=5$ , respectively. We are interested in the total number of functions $S_{n}=a_{n}+b_{n}+c+n+d_{n}$ , for $n\geq2$ . (Again, for $n=1$ the total number of functions is $S_{1}=5$ , but $a_{1}+b_{1}+c_{1}+d_{1}=4.)$

For $f(n)=1$ , we have that the possibilities for $f(n-1)$ are 4 and 5, so $a_{n}=c_{n-1}+d_{n-1}$

For $f(n)\rightleftharpoons2.$ , we have that the only possibility is $f(n-1)=5,\mathrm{so}b_n=d_{n-1}$ For $f(n)=4$ , again we are forced to have $f(n-1)=1$ , thus $c_{n}=a_{n-1}$

Finally, if $f(n)=5$ , we have two valid values for $f(n-1)$ , namely 1 and 2, and thus $d_{n}=a_{n-1}+b_{n-1}$

Now, let us note that adding the first and the last, we have

$$
a_{n}+d_{n}=a_{n-1}+b_{n-1}+c_{n-1}+d_{n-1}=S_{n-1}.
$$

Adding the middle two, we have

$$
b_{n}+c_{n}=a_{n-1}+d_{n-1}=S_{n-2}.
$$

Finally, summing these up, we see that $S_{n}=S_{n-1}+S_{n-2}$ for $n\geq4$ (to ensure that $n-2\geq2)$ . Note that $S_{2}=6$ and $S_{3}=10$ . Recognizing the Fibonacci recursion, we see that $S_{n}=2F_{n+2}$ for $n\geq2.$

Example 75. A subset X of $\{1,2,\ldots,n\}$ is selfish if $|X|\in X$ (for a set A, $|A|$ denotes the number of elements). Find the number of selfish sets with the property that they have no proper selfish subsets.

(Putnam 1996)

Solution. Again, it is a good idea, if we want to find a recurrence relation, to look at the last element n. It might be or not be in our minimal selfish set. Let $a_{n}$ be the number of minimal selfish subsets containing n and $b_{n}$ the number which do not contain n.

It is easy to see that those which do not contain n are minimal selfish subsets of $\{1,2,\ldots,n-1\}$ , so $b_{n}=a_{n-1}+b_{n-1}$

Now consider a minimal selfish set that contains n. If $n>1$ , then such a set cannot contain 1 (since if it did {1} would be a proper selfish subset). Thus the cardinality is not equal to n. Hence such a set must have at least two distinct elements, n and its cardinality.

Now we can do the following trick, remove n from the set and lower the rest of numbers in our selfish set by 1. Note that this cannot produce a 0, because 1 cannot be in our set. Also, this set has cardinality one less than the old cardinality. Hence, we obtain a selfish subset of $\{1,2,\ldots,n-2\}$ . W'e claim it is minimal.

This is true, since we can reverse the procedure. Namely, if Y is a proper selfish subset of the resulting set, then we add 1 to each element of Y and adjoin n. This would give rise to a proper selfish subset of our original set.

Thus we see that $a_{n}=a_{n-2}+b_{n-2}$ . We are interested in the total number of minimal selfish sets, $c_{n}=a_{n}+b_{n}$ . Putting together the relations we have, we get $c_{n}=c_{n-1}+c_{n-2}$

We recognize this as the Fibonacci recursion. Since $c_{1}=1$ and $c_{2}=1$ , we conclude that $c_{n}=F_{n}$ , the n-th Fibonacci number $\square$

Example 76. Find the number of strings of length n made up of the digits $\{0,1,2\}$ such that they contain none of the following strings 100, 101, 200 or 201.

Solution. Again, the idea is to look at what happens when when we try to extend a string of length $n-1$ . As usual, we call a string good if it does not contain any of the excluded substrings from the problem statement. Let $s_{n}$ be the number of good strings of length n, let $a_{n}$ be the number of good strings of length n that end in either a 1 or a 2, and let $b_{n}$ the number of good strings that end in either 10 or 20. (Here by convention we have $a_{0}=b_{0}=b_{1}=0.$

If a string of length at least 2 does not end in either a 1, 2, 10, or 20, then it must end in 00. Since the substrings 100 and 200 are excluded, this means it must end in 000 (or $n=2)$ . Iterating this we see the string must be all zeroes. It is also easy to see that for $n=0$ or 1 the only strings counted by ${s_{n}}$ , but not by $a_{n}$ or $b_{n}$ , are the strings with only zeroes. Hence we see that $s_{n}=a_{n}+b_{n}+1$ for all n.

We can always append a 2 to any good string of length $n-1$ to obtain a good string of length n that ends in a 2. However, to get a good string of length n that ends in a 1, we can only append a 1 to a good string of length $n-1$ that ends in either a 1 or a 2 or is the all zeroes string. Thus we see that $a_{n}=s_{n-1}+a_{n-1}+1$

Finally, a good string of length n that ends in 10 or 20 is clearly obtained from a good string of length $n-1$ ending in 1 or 2 by appending a 0. Thus $b_{n}=a_{n-1}$

It is easy to see that these three recursions (and the initial values above), would let us compute $a_{n},\;b_{n},$ and $s_{n}$ for all $n\geq0.$ To get a closed formula for ${S_{R}},$ we first eliminate $a_{n}$ and $b_{n}$ from the recursions. Eliminating $b_{n}$ easy. To eliminate $a_{n}.$ , add and subtract the first two recursions to get $s_{n}-$ $s_{n-1}=2a_{n-1}+2$ and $s_{n}+s_{n-1}=2a_{n}$ . Shifting the index on the second recursion and using it to eliminate $a_{n-1}$ gives $s_{n}-s_{n-1}=s_{n-1}+s_{n-2}+2$ or $s_{n}=2s_{n-1}+s_{n-2}+2.$

This type of recursion is called an inhomogeneous because of the extra term not depending on the sequence $s_{n}$ . To solve it, we note that $t_{n}=s_{n}+1$ satisfies the homogeneous recursion $t_{n}=2t_{n-1}+t_{n-2}$ . (One way to find this is to guess that for some constant $c,t_{n}=s_{n}$ + c should satisfy a homogeneous recursion. Plugging in $s_{n}=t_{n}-c$ gives after some algebra $t_{n}=2t_{n-1}+t_{n-2}+(2-2c)$ hence we conclude that this equation will be homogeneous if c = 1.)

To solve this recursion, we note that the characteristic polynomial

$$
r^{2}-2r-1=0
$$

has roots $r_{1}=1+{\sqrt{2}}$ and $r_{2}=1-\sqrt{2}$ Hence

$$
t_{n}=C_{1}(1+{\sqrt{2}})^{n}+C_{2}(1-{\sqrt{2}})^{n}.
$$

From the initial conditions $t_{0}=s_{0}+1=2$ and $t_{1}=s_{1}+1=4,$ we get $C_{1}+C_{2}=2$ and $(1+\sqrt{2})C_{1}+(1-\sqrt{2})C_{2}=4$ . Solving these linear equations gives $C_{1}=1+1/\sqrt{2}$ and $C_{2}=1-1/\sqrt{2}$ . So after a little rearranging we get

$$
s_{n}=\frac{1}{\sqrt{2}}((1+\sqrt{2})^{n+1}-(1-\sqrt{2})^{n+1})-1.
$$

$\square$

Example 77. Let A and $E$ be opposite vertices of a regular octagon. A frog starts at vertex A. From any vertex except E it jumps to one of the two adjacent vertices. When it reaches $E$ it stops. Let $a_{n}$ be the number of distinct paths of exactly n jumps ending at E. Prove that:

$$
a_{2n-1}=0,\quad a_{2n}=\frac{(2+\sqrt{2})^{n-1}-(2-\sqrt{2})^{n-1}}{\sqrt{2}}.
$$

![](images/09-Recurrence Relations/page_93_image_6.jpg)

(IMO 1979)

Solution. The idea is again to obtain recurrence. Let $a_{n},b_{n},c_{n},d_{n},e_{n},f_{n},$ gn and $h_{n}$ the number of distinct path of length n ending at $A,B,C,D,E,F,$ G and H respectively. We need to obtain $e_{n}$ .

We know by symmetry of the figure that $b_{n}=h_{n},c_{n}=g_{n}$ and $d_{n}=f_{n};$ pairing vertices that have the same distance to A, the starting point. Now it is also easy to see that

$$
\begin{array}{rl}&{e_{n}=d_{n-1}+f_{n-1}=2d_{n-1}}\\ &{d_{n}=c_{n-1}}\\ &{a_{n}=2b_{n-1}}\\ &{c_{n}=b_{n-1}+d_{n-1}}\\ &{b_{n}=a_{n-1}+c_{n-1}}\end{array}
$$

From the first two we obtain $d_{n}\;=\;\cfrac{e_{n+1}}{2},c_{n}\;=\;\cfrac{e_{n+2}}{2}.$ Now substitute into the fourth to get $b_{n-1}=\frac{e_{n+2}-e_{n}}{2}.$ From the third equation we have $a_{n}=e_{n+2}-e_{n}$

Putting it together in the fifth we obtain the recurrence relation

$$
e_{n+3}-4e_{n+1}+2e_{n-1}=0
$$

We thus obtain the characteristic equation $x^{4}-4x^{2}+2=0$ which has roots $\pm\sqrt{2\pm\sqrt{2}}$ . We thus have that

$$
e_{n}=\left(A+(-1)^{n}B\right)\left(\sqrt{2+\sqrt{2}}\right)^{n}+\left(C+(-1)^{n}D\right)\left(\sqrt{2-\sqrt{2}}\right)^{n}
$$

Finally note that $e_{1}=e_{2}=e_{3}=0$ and $e_{4}=2$ . From $e_{1}=0=e_{3}=0$ we note that $A=B$ and $C=D$

Thus we are left with

$$
A(2+{\sqrt{2}})+C(2-{\sqrt{2}})=0
$$

and

$$
A(2+{\sqrt{2}})^{2}+C(2-{\sqrt{2}})^{2}=1.
$$

Multiply the first with $2+\sqrt{2}$ and subtract to obtain

$$
C=-{\frac{2+{\sqrt{2}}}{4{\sqrt{2}}}}{\mathrm{ and }}A={\frac{2-{\sqrt{2}}}{4{\sqrt{2}}}}.
$$

Putting it together we obtain the desired result.

Example 78. Let $n\geq1$ be an integer. A set $S\subset\{0,1,\ldots,4n-1\}$ is called rare, if, for any $k\in\{0,1,\ldots,n-1\}$ the following two conditions hold :

(i) The set $S\cap\{4k-2,4k-1,4k,4k+1,4k+2\}$ has at most two elements; (ii) The set $S\cap\{4k+1,4k+2,4k+3\}$ has at most one element.

Prove that the set $\{0,1,\ldots,4n-1\}$ has exactly $8\cdot7^{n-1}$ rare subsets.

(American Mathematical Monthly E3328, Romania TST 2006)

Solution. Let $a_{n}$ the number of rare subsets of $\{0,1,\ldots,4n-1\}$ and $b_{n}$ the number of rare subsets of $\{0,1,\ldots,4n-1\}$ not containing $4n-1$ or $4n-2$ Let's try to obtain recursion relations.

We notice that the difference $a_{n}-b_{n}$ is the number of rare subsets that contain just one of $4n-1$ or $4n-2$ because of the second condition applied for $k=n-1$

Now if the set contains $4n-1$ then we must have from the first condition applied for $k=n-1$ that $S\cap\{4n-6,4n-5,4n-4\}$ has at most two elements, since the second condition also forces $4n-3$ to not be in our set. We can either include or not include $4n-4$ in our set, independently of our other choices, so we get $2a_{n-1}$ rare subsets of this type.

If the set contains $4n-2$ , then again from the first condition we know that $S\cap\{4n-6,4n-5,4n-4\}$ has at most one element. If $4n-4$ is in our set then it must not contain $4n-6=4(n-1)-2{\mathrm{ or }}4n-5=4(n-1)-1$ so we end up with $b_{n-1}$ such sets. If $4n-4$ does not belong to the set we just get a rare subset of $\{1,2,\ldots,4(n-1)-1\}$ , and so a total of $a_{n-1}$

This gives us $b_{n-1}+a_{n-1}$ sets.

Putting it altogether we obtain

$$
3a_{n-1}+b_{n-1}=a_{n}-b_{n}.\tag{1}
$$

Next we need to get a recursion for $b_{n}$ . These are rare subsets which do not contain $4n-1$ or $4n-2$ . The first condition then tells us that $S\cap\{4n-$ $6,4n-5,4n-4,4n-3\}$ has at most two elements. If just one of $4n-4$ or $4n-3$ is in our set or none of them then by just deleting again we end up with rare subsets of $\{1,2,\ldots,4(n-1)-1\}$ , and so there are $3a_{n-1}$ . If both of $4n-4$ and $4n-3$ then by deleting we obtain a rare subset of $\{1,2,\ldots,4(n-1)-1\}$ which cannot contain $4(n-1)-2{\mathrm{ or }}4(n-1)-1$ , thus we get $b_{n-1}$ such sets.

We obtain

$$
b_{n}=3a_{n-1}+b_{n-1}.\tag{2}
$$

Comparing relations (1) and (2), we see that $b_{n}=3a_{n-1}+b_{n-1}=a_{n}-b_{n}.$ Hence $a_{n}=2b_{n}$ . Plugging this back into relation (2), it becomes $a_{n}=7a_{n-1}$ Since $a_{1}=8,$ we see that $a_{n}=8\cdot7^{n-1}$

An alternative solution can be obtained by doing induction on the stronger statement $P(n)$ : The number of rare subsets of $\{1,2,\ldots,n\}$ is exactly $8\cdot7^{n-1}$ and exactly half of them do not contain either $4n-1$ or $4n-2.$ Using this the recurrence for $a_{n}$ just becomes ${\cfrac{1}{2}}a_{n-1}\cdot6+{\cfrac{1}{2}}a_{n-1}\cdot8$ , where the first term comes from sets where we have either both or one of $4n-6$ or $4n-5,$ and the second comes when we have neither of $4n-6$ and $4n-5$

Example 79. Prove that there are more than $8^{n}$ n-digit numbers not containing any sequence of digits (of any length) twice in a row.

(MOSP 2001, from Kvant)

Solution. Let us call numbers with this property good. Let $a_{n}$ be the number of good $n-\mathrm{ digit }$ numbers. We will show is that $a_{n}\geq8a_{n-1}$ and since $a_{1}=9$ we will obtain that $a_{n}\geq8^{n-1}a_{1}=9\cdot8^{n-1}>8^{n}$ and we will be done.

The key is, like in some of the previous problems, to see what happens when we try to complete a good string of $n-1$ digits. We can add any digit at the end, unless we create a repeated string.

Obviously, the repeated string can happen only at the end of the number, since we started with a good string of length $n-1$ . Now obviously, the length of repeating string can be any number between 1 and $\left\lfloor\frac{n}{2}\right\rfloor$ . Finally, we note that if we trim this repeating string at the end we obtaining a good string of length $n-r$ . Thus we obtain that the number of ways to complete the good -- f lona+h $n-1$ with a repeat at the end is equal to urith a reneat at the end is eaual to $\sum_{k=1}^{\left\lfloor\frac{n}{2}\right\rfloor}a_{n-k}.$

string of length

Thus $a_{n}=10a_{n-1}-\sum_{k=1}^{\left\lfloor\frac{n}{2}\right\rfloor}a_{n-k}.$ To finish we can use strong induction to show the desired inequality.

Since $a_{2}=81\geq8\cdot9=8a_{1}$ the first step is done.

Now, using the inductive hypothesis, we have that $a_{n-j}\leq{\frac{1}{8^{j-1}}}\cdot a_{n-1}.$ for each $j=1,\ldots,n-1$ . Thus, using the recurrence relation, we get

$$
\begin{align*}a_n&\geq a_{n-1}\left(10-\sum_{j=0}^{\left\lfloor\frac{n}{2}\right\rfloor-1}\frac{1}{8^j}\right)>a_{n-1}\left(10-\sum_{j=0}^{\infty}\frac{1}{8^j}\right)\\&=a_{n-1}\left(10-\frac{8}{7}\right)>8a_{n-1}\end{align*}
$$

and the inequality is shown, completing the induction.

Example 80. A self-avoiding rook walk on a chessboard (a rectangular grid of unit squares) is a path traced by a sequence of moves parallel to an edge of the board from one unit square to another, such that each begins where the previous move ended and such that no move ever crosses a square that has previously been crossed, i.e., the rook's path is non-self-intersecting.

Let $R(m,n)$ be the number of self-avoiding rook walks on an m × n ( m rows, n columns) chessboard which begin at the lower-left corner and end at the upper-left corner. For example, $R(m,1)=1$ for all natural numbers m; $R(2,2)=2;\;R(3,2)=4;\;R(3,3)=11$ . Find a formula for $R(3,n)$ for each natural number n.

(Canada 2008)

Solution. Denote by $r_{n}$ the sought number $R(3,n)$ . The initial values are $r_{1}=1$ and $r_{2}=4$ . Assume now that $n\geq3$ . We are looking for a recurrence relation.

We note that a self-avoiding rook walk on $3\times n$ chessboard falls into one of the following categories :

• One walk upwards $(1,1)\to(2,1)\to(3,1)$

• Walks that do not enter the cell $(2,1)$ ; any of these walks must start $(1,1)\rightarrow(1,2)$ and finish with $(3,2)\rightarrow(3,1)$ . Thus deleting the first column we have a bijection with self-avoiding rook walks on a $3\times(n-1)$ . We have $r_{n-1}$ such walks.

• Walks that start with $(1,1)\rightarrow(2,1)\rightarrow(2,2)$ and never come back to the first row. These have to enter the third row from some $(2,k)$ with $2\leq k\leq n$ and the move leftwards to $(3,1)$ ; there are $n-1$ such walks.

• Walks that begin $(1,1)\to(2,1)\to(2,2)\to\dots(2,k)\to(1,k)\to(1,k+1)$ and then they end $(3,k+1)\to(3,k-1)\to\ldots\to(3,1)$ for some $2\leq k\leq n{-}1$ After deleting the first k columns, we note that they correspond to walks on a $3\times(n-k)$ board. So summing up we get $r_{n-2}+r_{n-3}+\ldots+r_{1}$ such walks.

• Walks which are horizontal reflections of those of the third type; they begin $(1,1)\to(2,1)$ and never enter the third row until the final cell. Again arguing similarly we obtain $n-1$ such walks.

• Finally, walks that are horizontal reflections of the fourth type; we have again $r_{n-2}+r_{n-3}+\ldots+r_{1}$ such walks.

Summing up everything, we obtain

$$
r_{n}=1+r_{n-1}+2(n-1)+2(r_{n-2}+\ldots+r_{1}).
$$

This recurrence relation is tricky since the number of terms on the right side grows as n increases. The trick is to rewrite this equation for $n+1$ and then plug in the equation for n. We have

$$
\begin{aligned}r_{n+1}&=1+r_{n}+2n+2(r_{n-1}+\ldots+r_{1})\\&=r_{n}+2+r_{n-1}+1+r_{n-1}+2(n-1)+2(r_{n-2}+\ldots+r_{1})\\&=2r_{n}+r_{n-1}+2.\\ \end{aligned}
$$

This type of recurrence relations is not homogeneous, and we have to look for a constant c which would make it homogeneous; namely setting $x_{n}=r_{n}+c$ we want to have $x_{n+1}=2x_{n}+x_{n-1}$

Thus $-c=-2c-c+2,{\mathrm{ or }}c=1$ . Now, we have to solve the recurrence $x_{n+1}=2x_{n}+x_{n-1}$ with $x_{1}=2$ and $x_{2}=5$ . The characteristic polynomial is $r^{2}-2r-1=0,$ with roots $r_{1}=1+{\sqrt{2}}$ and $r_{2}=1-{\sqrt{2}}$ . Thus

$$
x_{n}=C_{1}(1+{\sqrt{2}})^{n}+C_{2}(1-{\sqrt{2}})^{n}.
$$

Solving for $C_{1}$ and $C_{2}$ with the initial conditions, we obtain:

$$
r_{n}=\frac{1}{2\sqrt{2}}(1+\sqrt{2})^{n+1}-\frac{1}{2\sqrt{2}}(1-\sqrt{2})^{n+1}-1.
$$