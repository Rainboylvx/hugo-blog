---
title: "Chapter 11 Invariants"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 107-116 页

## Chapter 11

## Invariants

Problems of this sort involve a process of some type. We can try to associate to the problem a number, quantity that remains invariant under the transformations involved in the process. Usually an invariant problem is pretty easy once you find the right invariant (or a monovariant), but finding it can be pretty tough! Actually, finding the right invariant is an art, and that is what makes these problems hard and only through practice you can get a better grip on imagining and constructing invariants. However there are a few categories of invariants we can always look out for:

Collorings: Color all the squares in a grid with two or more colors. Usually the chessboard pattern is a good choice, but other patterns are also sometimes useful. Consider squares of each color separately.

• Algebraic expressions: Given a set of values, look at their differences, their sum, the sum of their squares, or their product. If you are working with integers, try looking at these values modulo some number n, usually we pick a prime or a prime power.

• Corners and edges: For grid-based problems, consider any shapes formed. How many boundary edges do they have? How many corners?

• Inversions: If you are permuting a sequence of numbers, consider the number of inversions,that is, the number of pairs (i, j) such that i and j are listed in reverse order. Both the absolute number of inversions and its parity are useful.

• Integers and rationals: Can you cook up from the problem a positive integer that keeps decreasing? Or does the denominator of a rational number keep decreasing?

• Symmetries: Can you ensure that after each step, a figure is symmetrical in some way? Maybe you can divide the objects you have in categories according to similar properties. Perhaps the problem can be divided into two essentially identical subproblems? This is especially useful for game-theory type problems.

Let us get through some examples and as we go along the reader will get a better picture of what this type of problems involve.

Example 91. Several copies of 1 and –1 are written on a board. Alice chooses randomly two numbers written on the board, x and $y,$ deletes them and writes instead 1 if the numbers were equal and –1 otherwise. This process is repeated until only one number is left on the board. Prove that the outcome does not depend on the order in which Alice did the operations.

Solution. Let us do some experimenting. Take for example the sequence of number $(1,1,-1,-1)$ . Then a possible sequence of moves is $(1,1,-1,-1)\rightarrow$ $(1,-1,-1)\rightarrow(1,1)\rightarrow1$ . Another one is $(1,1,-1,-1)\rightarrow(1,1,1)\rightarrow(1,1)\rightarrow$ 1.

If we look carefully we see that at each stage the product of the number remains invariant. Let us prove indeed that this happens. If we have two equal numbers, either both are 1 or both are -1 so their product is 1, and indeed it stays the same. If we have two distinct numbers then their product is -1, and again replacing them with -1 preserves their product.

Thus indeed no matter what operations Alice does, at the end the number written on the board will be the product of the numbers initially written.

Example 92. An $8\times8$ chessboard has two opposite corners removed. Is it possible to tile it using $2\times1$ dominoes, without overlaps?

Solution. This is a classical example for coloring the chessboard in the standard way, namely alternatively black and white. Initially we have 32 white squares and 32 black squares. Removing two corners means removing two squares of the same color, say black. Thus $W-B=2.$

Now, we note that any domino we place covers a white and a black square. Thus, if we cover every square, we must have that the numbers of whites and blacks are the same, $W=B$

This gives a contradiction and we are done.

Example 93. The numbers $1,2,\ldots,2014$ are written on a sheet of paper in order. Bob randomly picks two numbers and swaps them. Is it possible to reach the initial order of the numbers after 2013 moves?

Solution. This is typical problem for counting inversions, that is we are looking at the quantity I of $x>y$ such that x is on a lower position than y. Now any swap at two numbers k positions apart can be obviously realized as a sequence of $2k-1$ swaps of adjacent numbers.

Anytime Bob makes swaps for adjacent number either I increases by 1, if the numbers were in order according to the positions or decreases by 1 if the swap is done for an inversion.

Now let us go back to our numbers k distances apart. If we denote by a the 1 increments in I and by b the —1 decrements in I, we have that I modifies by, Now since $a-b.$ $a+b$ is $2k-1$ , the number of consecutive swaps, it follows that the parity of I changes.

Thus after 2013 moves we have that I is an odd number. But there are no inversions if the numbers are in order, so this means we cannot reach the initial order.

Example 94. Is it possible to tile a 2014 × 2014 board with L shaped tetrominoes

![](images/11-Invariants/page_108_image_7.jpg)

where the pieces can be flipped or turned?

Solution. The key this time is to color the rows alternatively black and white. Notice that we have an equal number of black and white squares namely $2\cdot1007^{2}$

Now let us what happens when we place an L shaped tetromino on the board. If it not rotated by $90^{\circ}$ , it either covers two white rows and one black, thus it has 3 white squares and one black or it covers two black rows and one white, thus it has 3 black squares and one white. On the other hand if indeed it is rotated by $90^{\circ}$ , then it has three cells on the same row, and thus it covers three white cells and one black, or it covers three black cells and one white cell.

We shall call a tetromino black or white, according to the dominating color of the squares in it. Because we have the same number of black and white squares in our board, if we were able to tile it with tetrominoes then we should have also the same number of white and black tetrominoes, thus an even number of tetrominoes.

But this implies that the area of our board should be divisible by 8, which is not the case since it is equal to $4\cdot1007^{2}$ $\square$

Example 95. Two distinct positive integers a and b are written on a board. The smaller of them is erased and instead we write ${\frac{ab}{|a-b|}}.$ The process is repeated as long as the numbers written on the board are distinct. Prove that eventually the process terminates.

(Russia 1998)

Solution. We first do some experimenting.

$$
\begin{array}{rl}&{\mathrm{ For }(3,5)\to\left(5,\frac{15}{2}\right)\to\left(\frac{15}{2},15\right)\to(15,15).\mathrm{ For }(4,5)\to(5,20)\to(20,20).}\\ &{\mathrm{ For }(3,6)\to(6,6).\mathrm{ For }(2,8)\to\left(\frac{8}{3},8\right)\to(4,8)\to(8,8).}\end{array}
$$

After some computations we can see that the pattern seems to end up always in the least common multiple of the two numbers we've chosen. Let us prove that.

First, note that we can write the numbers on the board as $\left({\frac{ab}{x}},{\frac{ab}{y}}\right)$ and let us on a second board to keep track of the operations on the numbers $x,y$ and we always consider $x>y$ (otherwise swap the order). We claim that after any erasure the effect on the second board is that we replace $(x,y)by(x-y,y)$ or $(y,x-y)$ , depending on the order.

To see this note that

$$
\frac{\displaystyle\frac{ab}{x}\cdot\frac{ab}{y}}{\left|\frac{ab}{x}-\frac{ab}{y}\right|}=\frac{ab}{\left|x-y\right|}
$$

so the claim is proved.

The familiar reader will now recognize that the process for $(x,y)$ is the Euclidean algorithm. Let us prove that this actually returns the greatest common divisor of $(x,y)$ . Since we've started with $(a,b)$ this will end the problem.

So let $a<b.$ By the remainder theorem $b=ac_{1}+b_{1}$ with $0\leq b_{1}<a$ If $b_{1}=0,$ after $c_{1}-1$ steps we end up with $(a,a)$ and we are done. Otherwise after ${c_{1}}$ steps we will have the tuplet $(b_{1},a)$ with $b_{1}<a.$ Now we repeat $a=b_{1}c_{2}+a_{1}$ and we obtain the tuplet $(a_{1},b_{1})$ . Now obviously at any step the bigger number in the tuple decreases so this process has to terminate. It is also clear that we will end up with $(m,0)$ so in the step before the two numbers had to be equal.

Finally, note that the operation leaves the greatest common divisor of the two numbers invariant, so the two numbers we obtain are actually equal to $\operatorname*{gcd}(a,b)$ and we are done. $\square$

Example 96. Several candies are placed on an infinite (in both directions) strip of squares. As long there at least four candies on a square, you can pick up four of them and distribute two to the preceding square and two to the following square. Is it possible to return to the original configuration after a finite sequence of moves?

Solution. If you start experimenting with the problem you note at first glance, that either a phenomenon like a huge pile candies appears in one of the squares or either some of candies keep being pushed farther apart from the initial square where they were at the beginning. To prove that we cannot return to the initial configuration, the natural thing is to look for some quantity that increases with every move. Then this quantity cannot return to its initial value, and hence we cannot return to the starting position. Notice that the basic move tends to force candies apart. Thus we need to find a quantity that detects this.

Label the strip with consecutive integers and let $c_{i}$ the label of the square containing candy number i. Let us consider the quantity $C=\sum c_{i}^{2}$ . When we are doing a move and remove four candies from the square with label $a_{y}$ we note that $C$ drops by $4a^{2}$ . When we place the candies, we observe that the new $c$ increases by $2(a-1)^{2}+2(a+1)^{2}=4a^{2}+4$ since we are placing two candies to the left and right of our square a.

Thus for a move we have that the quantity C increases by 4 so we can never return to the initial configuration, after a finite sequence of moves.

Example 97. We have 2014 teddy bears distributed randomly in 127 boxes. Each minute, as long as not all teddy bears are in the same box, we move a teddy bear from a box to a different box with at least as many teddy bears as the box $we^{\dagger}ve$ picked. Prove that eventually all the teddy bears will be gathered in one box.

Solution. First, let us note that the result of the problem is plausible. The boxes with a lot of teddy bears will tend to get more bears, while the boxes with a few will tend to lose teddy bears. So the outcome should be that all teddy bears end up in one box. The point is how to make this reasoning rigorous.

We need to construct a monovariant like in the previous problem. Since

11 the number of teddy bears remains invariant, we consider the sum $T=\sum_{i=1}^{n}t_{i}^{2},$ where $t_{i}$ is the number of teddy bears in box i. The claim is that $T$ increases with each move.

For this, suppose we remove one teddy bear from a box with n bears and add it to a box with $m\geq n$ teddy bears. The net effect on $T$ is that we add the difference between $(m+1)^{2}+(n-1)^{2}$ and $m^{2}+n^{2}$ . Note that $(m+1)^{2}+(n-1)^{2}-m^{2}-n^{2}=2m-2n+2\ge2.$ so $T$ increases by at least 2.

Now, the number of distributions of 2014 teddy bears into 127 boxes is finite, so there are only finitely many possibilities for T. This means that T cannot increase forever. But as long as we have two boxes with teddy bears, we can repeat the process and increase $T,$ , thus the process has to terminate with all teddy bears in the same box. 0

The next problem also introduces a useful idea similar to coloring, namely assigning weights.

Example 98. There are n markers, each with one side white and the other side black, aligned in a row with their white sides up. At each step, if possible, we choose a marker with the white side up (but not one of the outermost markers), remove it, and reverse the two neighboring markers. Prove that one can reach a configuration with only two markers if and only if $3\nmid n-1$

(IMO Shortlist 2005)

Solution. Denote a state of the markers by a string of the characters $W,B,$ and $x_{z}$ where a W denotes a white side up, a B a black side up, and an x a deleted marker. We include the x label to help us keep track of the number markers removed. Missing markers are ignored, so these $x^{3}s$ are not really necessary.

We first experiment with what we can achieve by a sequence of moves. The sequence

$$
WWWWWWW\cdots\Rightarrow BxBWWW\cdots\Rightarrow BxWxBW\cdots\Rightarrow WxxxWW\cdots
$$

shows that if we have $n\geq5$ white markers, then we can always reach a state with $n-3$ white markers. Thus if $n=3m$ , we can iterate this to reach a state with 3 white markers, and one additional move will leave us with 2 black markers. If $n=3m+2$ , we can iterate this to reach a state with 2 white markers.

To complete the problem, we need to show that if $n=3m+1$ , we cannot reach a state with just two markers. Iterating the construction above will not get us to two markers, but this doesn't prove anything since there are many other sequences of moves we could apply. For this part of the problem we will need an invariant.

The first invariant one probably notices is that the number of black markers is always even. This is easy to prove. A move deletes a white marker (which does not change the parity of the number of blacks) and fips two markers. Any flip of a marker changes the parity of the number of blacks, so two flips combine to give no net change to the parity. This proves that (as we saw above) if we end up with two markers, then they are the same color.

Unfortunately, this invariant alone does not solve the problem. We need a more refined invariant. Assign a weight to every marker as follows. All black markers get assigned weight 0. A white marker gets a weight of +1 if there are an even number of black markers to its left and weight -1 if there are an odd number of black markers to its left. Let S be the sum of the weights of all the markers.

Let us look at how the sum S changes if we do a move. Suppose we do a move on a white marker with weight w. The first thing to notice is that if a marker was unchanged by the move, then its weight is also unchanged. This follows from the same parity argument above and we will not repeat it. Thus we need only analyze the three markers involved in the move. The effect on the central marker is easy: it goes from contributing w to being gone and hence contributing 0. For the left marker, there are two cases. If the left marker was white before the move, then it also had weight w before the move and after the move it is black and hence has weight 0. If the left marker was black, then it had weight 0 before the move and after the move it has weight -w (since it has one fewer black marker to its left than the central marker had). In either case we see that the contribution of the left marker decreases by w. For the right marker the cases are similar and we also get a net decrease of w. If the right marker was originally white, its weight went from w to 0. If it was originally black, its weight went from 0 to $-w$ (since the flip of the left marker means that the parity of the right marker after the move will be opposite to the central marker's parity before the move). Thus overall we see that S decreases by 3w. Hence S remains unchanged modulo 3.

This is the invariant we needed. If $n=3m+1$ , then we started with all white markers of weight 1 and hence $S=3m+1\equiv1$ (mod 3). However, if we end with two markers, then we have either two white markers $S=2$ or two black markers $S=0$ . Thus we cannot reach a configuration with two markers. □

Example 99. A $n\times n$ grid is given, n1 squares of which contain a one, and the rest of the squares contain a zero. It is allowed to select a square, subtract 1 from the number in that square, and add 1 to all numbers in the same row and column as this square. Is it possible to get a grid where all numbers in the squares are equal?

(Russia 1998) (Russia 1998)

(Russia 1998)

Solution. No. We first note that there must be a $2\times2$ square in the original grid with three zeroes and one 1. This follows from the fact that there is a row containing only zeroes, hence there is a row containing only zeroes adjacent to a row containing a 1. Call this square special.

Now, consider any $2\times2$ square in the grid, call it K. Let $a,b,c,$ d be the numbers in it, starting from left top corner to lower right corner going along the rows. Consider $S=(a+d)-(b+c)$ . We shall prove that S stays invariant modulo 3.

Now, let's see what happens when an operation occurs. If the square we decrease is not a part of K, it is easy to see that $S=S^{\prime}$ , since it will either modify no entry in K or just modify two values by incrementing them with 1 and they will be on opposite sides in S.

When the square we decrement is a part of S, we can assume it's in the top left corner, since the situation it's symmetrical. Then $a^{\prime}=a-1,b^{\prime}=b+1,$ $c^{\prime}=c+1$ and $d=d^{\prime}$ . Thus we see that $S^{\prime}=S-3$ and the claim is proved.

Now we see that in the special square we can never make the numbers equal, since S should remain equal to 1 modulo 3 and we are done. $\square$

Example 100. A regular (5 × 5)-array of lights is defective, so that toggling the switch for one light causes each adjacent light in the same row and in the same column as well as the light itself to change state, from on to off, or from off to on. Initially all the lights are switched off. After a certain number of toggles, exactly one light is switched on. Find all the possible positions of this light.

(APMO 2007)

Solution. This is another typical invariant problem. This time we have to figure a labeling that will stay invariant and will restrict the possibilities for the light switched on.

Considering the following labeling

| 1 | 1 | 0 | 1 | 1 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 |
| 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 |

The invariant we are seeking is parity the sum of the labels of the lights that are turned on. The key of this observation is that every 1 has precisely one neighbor whose label is 1 and every zero has an even number of neighbors labeled 1.

Now we can define a new labeling by reflecting across the diagonal or rotating by 90°

| 1 | 0 | 1 | 0 | 1 |
| --- | --- | --- | --- | --- |
| 1 | 0 | 1 | 0 | 1 |
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |

A similar argument shows that the parity of the sum of the labels where the light are turned on is an invariant.

Since the initial sum was zero, we need to identify the common zeroes in both of the labelings and these are clearly in the cells (2, 2), (2, 4), (3, 3), (4, 2), (4,4).

The only thing left to do is to construct a sequence of toggles that will reach the desired state in these cells. It suffices to do it for the center and (2,4), the rest follow by symmetry.

For $(3,3)$ we should do the moves

|  |  |  | t | t |
| --- | --- | --- | --- | --- |
|  |  | t |  |  |
|  | t | t |  | t |
| t |  |  |  | t |
| t |  | t | t |  |

Finally, for $(2,4)$ , we should do the sequence of moves

|  | t |  | t |  |
| --- | --- | --- | --- | --- |
| t | t |  | t | t |
|  | t |  |  |  |
|  |  | t | t | t |
|  |  |  | t |  |

$\square$

Example 101. To each vertex of a regular pentagon an integer is assigned so that the sum of all five numbers is positive. If three consecutive vertices are assigned the numbers $x,y,z$ respectively, and $y<0$ , then the following operation is allowed: x, y, z are replaced by $x+y,-y,z+y$ respectively. Such an operation is performed repeatedly as long as at least one of the five numbers is negative. Determine whether this procedure necessarily comes to an end after a finite number of steps.

(IMO 1986)

Solution. Considering a few examples with small numbers, one should quickly guess that the procedure necessarily comes to an end after a finite number of steps. To prove this we look for a monovariant. There are many possible choices for this.

Since the sum stays the same, we would be tempted to try the sum of the squares of the numbers assigned to the vertices. A quick test on examples shows that this will not behave as we wanted. Another wrong guess would be to take the minimum of the numbers. If all x, $y,z$ are negative, the minimum decreases and thus is not a monovariant.

Thus we see that a monovariant should take into account the neighbors of each vertex. Thus we consider

$$
I(a_{1},a_{2},a_{3},a_{4},a_{5})=\sum_{i=1}^{5}a_{i}^{2}+\sum_{i=1}^{5}(a_{i}+a_{i+1})^{2}.
$$

Assume we have done the operation centered at $a_{2}<0$ . Then the new value of I is

$$
I(a_{1}+a_{2},-a_{2},a_{3}+a_{2},a_{4},a_{5})=I(a_{1},a_{2},a_{3},a_{4},a_{5})+2a_{2}(a_{1}+a_{2}+a_{3}+a_{4}+a_{5}).
$$

The value of I is obviously a positive integer, and it decreases with each move since $a_{2}<0$ and we know that the sum of the values at the vertices is positive. Thus there can be only finitely many steps. □