---
title: "Chapter 3 Stars and Bars and Multinomials"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 27-38 页

## Chapter 3

# Stars and Bars and Multinomials

In Chapter 2 we covered three key counting situations. Here we will cover the case we missed, namely selecting a set of items (order does not matter) with repetition allowed. This case turns out to be trickier than the other three. In addition to this case, we also introduce multinomial coefficients in this chapter.

Let's go back to our ice cream metaphor.

• Fourth Day: indistinguishable scoops, flavor repetition allowed

On the final day of the promotion, the store opts to remove the flavor restriction and allow customers to select bowls with as many scoops of a given flavor as they want. There are still n flavors to choose from. How many k-scoop bowls meet these criteria?

Solution. It is tempting to try something similar to what we did in deriving our formula for (n); in particular, we could divide our earlier formula for cones with repeated flavors by k! to get $n^{k}/k!$ . However, we can quicky see that this formula is incorrect; in fact, for some values of n and k it isn't even an integer! The problem here is that k! is the number of ways to arrange k distinct objects. If our flavors are not distinct, there will not be k! different cones using that particular flavor combination. In the extreme case when all the scoops are the same flavor, there is only one possible cone, so dividing this case by k! makes no sense.

Instead we use a method known as “stars and bars” (also sometimes referred to as "balls and urns" or “sticks and stones"). Our goal is to make a bijection between the objects we are counting and arrangements of a given number of stars and bars. In the case of the ice creain shop, we do this as follows: We use k stars, each representing a single scoop of ice cream. We place bars as dividers between the stars to indicate the flavors of the scoops. For example, all stars appearing before the first bar would correspond to scoops of flavor 1, between the first and second bar would be scoops of flavor 2, and so on. This allows us to have multiple scoops of a single flavor (by having multiple stars between two bars) or no scoops of a flavor (when we have two bars next to each other).

As an example, suppose we have 3 flavors: coffee, mint chip, and chocolate. If we are interested in a bowl with 5 scoops of ice cream, we could denote the bowl with 2 scoops of coffee, 2 scoops of mint chip, and 1 scoop of chocolate by

![](images/03-Stars-and-Bars-and-Multinomials/page_27_image_4.jpg)

Note that 2 bars are enough for 3 flavors. We can similarly translate any stars and bars diagram into a corresponding bowl of ice cream with some number of scoops. Consider the following two examples:

$\star\star\star\star\star\star\star\star\star\star\star\star\star\star\star\star\star.$

Labeling these with the appropriate flavors gives us

![](images/03-Stars-and-Bars-and-Multinomials/page_27_image_8.jpg)

From this we can see that the first diagram represents 4 scoops of coffee, 2 scoops of mint chip, and 3 scoops of chocolate. The second diagram represents 1 scoop of coffee, 0 scoops of mint chip, and 2 scoops of chocolate.

Now let's generalize. To separate our diagram into n regions (flavors), we will need n – 1 bars. For k scoops we need k stars. We can imagine having $n+k-1$ spaces to fill with our k stars and n — 1 bars. We want to pick k slots where we will place stars. Note that choosing where the stars are completely determines the order, as every slot that does not have a star has a bar.

How many ways are there to choose the slots for our stars? We put exactly one object in each slot, so we cannot choose a single slot multiple times. Also, every slot we pick is filled with an identical star, so the order in which we choose the slots does not matter. Thus, we want to know the number of ways to choose k items from n + k - 1 distinct objects without order or repetition, so we know that we have

$$
{\binom{n+k-1}{k}}
$$

possible stars and bars arrangements. Since each arrangement uniquely determines an ice cream bowl, this is exactly the number of possible k-scoop bowls from n total favors where flavor repetition is allowed. □

Let's look at an explicit example here. If we have a bowl with 5 scoops and 3 allowed flavors, then our formula gives ${\binom{7}{2}}=21$ possibilities. Is this right? Let's check. We are counting arrangements of 5 stars and 2 bars. The possibilities are as follows:

```text
*****||   ****|*|   ***|**|   **|***|   *|****|   |*****|   ****||*
***|*|*   **|**|*   *|***|*   |****|*   ***||**   **|*|**   *|**|**
|***|**   **||***   *|*|***   |**|***   *||****   |*|****   ||*****
```

so we confirm there are indeed 21 of them.

Once again we note a balls-and-bins parallel for this scenario. We can use stars and bars to count the number of ways to distribute k indistinguishable balls among n distinguishable bins. Each ball goes in exactly one bin, but a bin may contain any number of balls including zero.

Multinomial Coefficients. One last (for now) important combinatorial concept to talk about! We've discussed how many ways there are to create ice cream cones from a selection of n flavors where we can repeat flavors however we wish. But what if we have an added restriction: that someone has told us how many scoops of each flavor we must have? In how many ways can we arrange these scoops on a cone?

Example 18. Suppose we have 3 flavors (vanilla, chocolate, and strawberry). We are told we must use v scoops of vanilla, c scoops of chocolate, and s scoops of strawberry. We'll call the total number of scoops k (so v + c + s = k). How many possible cones are there with these restrictions?

Solution. One way to think about this is to deal with the flavors one at a time There are k scoops, of which v are vanilla. We can choose which v scoops will be vanilla in (k) ways. We now have k - v scoops left to be either chocolate or strawberry. Of these, we choose c scoops to be chocolate, which can be done in ${\binom{k-v}{c}}$ ways. This leaves us with k — v — c = s scoops which will be strawberry. Taking the product of these gives us

$$
{\binom{k}{v}}\cdot{\binom{k-v}{c}}={\frac{k!}{v!(k-v)!}}\cdot{\frac{(k-v)!}{c!s!}}={\frac{k!}{v!c!s!}}
$$

Notice that the order in which we assigned flavors did not matter. That is, instead of choosing which scoops will be vanilla, then which scoops will be chocolate, and finally assigning the rest to be strawberry, we could have assigned strawberry then vanilla then chocolate. We would still get the same result. $\square$

Though we used 3 flavors here, this argument can be extended to any number of flavors! In general, the number of ways to arrange k objects from a total of n different kinds of objects where there are $k_{1}$ of object type 1, $k_{2}$ of object type $2,\ldots,$ and $k_{n}$ of object type n (where $k=k_{1}+k_{2}+\cdots+k_{n})$ is denoted

$$
\binom{k}{k_{1},k_{2},\dots,k_{n}}=\frac{k!}{k_{1}!k_{2}!\cdots k_{n}!}
$$

We call this a multinomial coefficient

When you have a multinomial coefficient with only two types of objects, you would get

$$
{\binom{n}{k,n-k}}={\frac{n!}{k!(n-k)!}}={\binom{n}{k}}
$$

so binomial coefficients are a special case of multinomial coefficients.

Now let's look back at our previous example and see if we can justify why this formula holds more directly (i.e., without using binomial coefficients). Both methods for deriving the formula are equally valid, and knowing both will help add to your mathematical toolbox for when you approach a new problem. The sort of argument we will see now is often helpful in adjusting to avoid overcounting.

Solution. [Alternate Solution for Example 17] Imagine we add food coloring to our ice cream so that we can differentiate between scoops of ice cream that are the same flavor. We will dye our scoops so that all our scoops of ice cream are "different" (i.e., every scoop of vanilla is dyed a different color, and a green scoop of vanilla is different from a blue scoop of vanilla). Then we have k distinct objects to order on our cone; we know from our previous discussions that the number of possible cones is k!.

However, in reality we aren't interested in crazy colored ice cream, we just care about the order of the flavors. This means we overcounted the possible cones, since having our blue vanilla scoop on the bottom with the green vanilla scoop on top is actually the same (taste-wise) as having the green scoop on bottom with the blue vanilla scoop on top. How many total possible color orderings are there for all of the vanilla scoops? Since we have v scoops of vanilla, there are v! such orderings. Similarly there are c! orderings of the colored chocolate scoops and s! orderings of the colored strawberry. By the Product Rule, this means that for a specific favor ordering, there are v!c!s! colored orderings. Since we wish to count each flavor ordering exactly once, we need to divide by v!c!s!, yielding

$$
\frac{k!}{v!c!s!}=\binom{k}{v,c,s}
$$

as we found before.

In the last couple sections we've covered a lot of important combinatorial formulae. Let's take a moment to summarize what we’ve seen so far in a table, focusing on the balls-and-bins example.

|  | No repetition | Repetition allowed |
| --- | --- | --- |
| Distinguishableballs | $\frac{n!}{(n-k)!}$ | $n^{k}$ |
| Indistinguishableballs | n(k) | ${\binom{n+k-1}{k}}$ |

By repetition, we refer to whether a bin is allowed to contain multiple balls.

Lastly, not represented in the table we have multinomial coefficients, which are used when we are given a fxed group of objects, some of which are identical, and must order these objects. Multinomial coefficients are also used when we are given a fixed set of labels, some of which are identical, and must assign these labels to a set of distinct objects.

Part of the challenge of solving a counting exercise if determining which of the above quantities (if any) are applicable to your problem. It can often be helpful to start by describing in English the process you will use to count what you are interested in. In the solutions to the example problems, this is generally our first step before we try to find mathematical expressions.

Once you have a plan, you will need to identify what is playing the roles of balls and bins in your problem, then work from there. For example, in our ice cream examples the scoops are the balls and the flavors are the bins. In the previous chapter, we considered an example with poker hands. In that case the balls would be the five slots in our hand and the bins would be a particular card in the deck.

We now explore some examples involving multinomial coefficients and stars and bars.

## Example 19.

(a) How many “words" can be formed using all of the letters from the word AWESOMEMATH? (Note: In the context of a combinatorial problem, a word is just a collection of letters; it does not have to be an actual word you could find in the dictionary.)

(b) How many "words" can be formed using 5 of the letters from the word AWESOMEMATH?

Solution.

(a) One way of approaching this problem is to think of it in terms of multi-nomials. We have 11 total slots for our letters, and we need to fill these slots with a total of 2 A's, 2 E's, 2 M's, and 1 each of W, S, O, T, H. The number of ways to accomplish this will be

$$
\binom{11}{2,2,2,1,1,1,1,1}=\frac{11!}{2!2!2!}=4,989,600.
$$

(b) We will look at three different cases here: the case where no letter is repeated, the case where one letter (either A, E, or M) is used twice, and the case where two letters (again from A, E, or M) are used twice. You can check that no other cases are possible.

• Case 1: Suppose we have no repeated letters. Then we are asking how many ways there are to order five out of eight total distinct objects, which we know to be $8!/3!$

Case 2: Suppose we have one pair of repeated letters. There are three ways to choose which letter is repeated from A, E, and M. There are then seven types of letters to choose our remaining three characters from; there are $(\frac{7}{3}j$ ways to do this. We then must arrange our five characters, one of which is a repeat. There are $\binom{5}{2,1,1,1}$ ways to do this, so overall there are ${\binom{7}{3}}{\binom{5}{2,1,1,1}}$ arrangements in this case.

Case 3: Suppose we have two pairs of repeated letters. There are $\binom{3}{2}$ ways to choose which two letters from A, E, and M are repeated. We then must choose one of the remaining six character types to be our final letter. There are then $\binom{5}{2,2,1}$ ways to arrange our letters, so overall there are ${3\choose2}\cdot6\cdot{5\choose2,2,1}$ arrangements of this type.

Adding these all together, find

$$
{\frac{8!}{3!}}+3{\binom{7}{3}}{\binom{5}{2,1,1,1}}+3\cdot6{\binom{5}{2,2,1}}=13560{\mathrm{ words }}.
$$

Example 20. We arrange three blue plates, three red plates, and two green plates in a row.

(a) How many distinguishable arrangements are there?

(b) How many of the arrangements have red plates at both ends of the row?

(c) How many of the arrangements have all of the blue plates next to each other?

(d) How many of the arrangements have no two blue plates next to each other?

Solution.

(a) We use a multinomial coefficient. We have 8 total plates with distinguishable groups of size 3, 3, and 2 yielding

$$
{8\choose3,3,2}=\frac{8!}{3!3!2!}=560.
$$

(b) We can satisfy this condition by forcing two red plates to be on either end of the row and creating an arrangement of the remaining plates between them. We are then essentially asking for the number of distinguishable ways to arrange three blue plates, one red plate, and two green plates in a row. Again using the multinomial coefficients, we find the number of arrangements to be

$$
{6\choose3,2,1}=\frac{6!}{3!2!1!}=60.
$$

(c) To satisfy this condition, we can treat all three of these blue plates as a single super-plate unit. Under this logic, we are essentially arranging 1 blue super-plate, 3 red plates, and 2 green plates. Once again using multinomial coefficients, we have the number of arrangements as

$$
\binom{6}{3,2,1}=\frac{6!}{3!2!1!}=60.
$$

(d) We begin by arranging only the red and green plates. This can be done in $(\frac{5}{3})$ ways (we simply choose which spots will contain red plates and place the green plates in the remaining two spots). We have now defined 6 spots between the red and green plates and on the ends of the row. Each of these spots may contain at most one blue plate in order to satisfy the given condition, so we will choose 3 of them to each contain a blue plate. This can be done in $(\frac{6}{3})$ ways, giving us a total of

$$
{\binom{5}{3}}{\binom{6}{3}}=10\cdot20=200
$$

arrangements meeting the given criteria.

Though the first three parts of the problem could be solved using multi-nomial coefficients, the constraints in part (d) are such that we cannot simply jump right in with our usual multinomial approach. Instead, we must pause and consider what is applicable in these circumstances.

Though we can attempt to make general statements about when certain formulae are applicable, this is an example of why we still must think very carefully and critically before applying the forms we have learned. It also gives a good example of how describing the procedure for building an arrangement of the desired type can help in figuring out the count. ("First, we arrange the red and green plates. Then, we place the blue plates among them so that they are not next to each other." This was probably not the first approach that occurred to you! This shows the importance of considering different approaches.)

Example 21. Find the number of ordered triples $(a,b,c)$ of integers such that $0\leq a\leq b\leq c\leq11$

Solution. Notice that given 4 (not necessarily distinct) integers between 0 and 11 inclusive, there is exactly one assignment of these numbers to $a,b,c$ that is valid under our constraints (i.e., the assignment that satisfies $0\leq a\leq b\leq$ $c\leq11)$ . As such, our goal is to determine the number of multisets of three integers selected from 0 to 11 inclusive with repetition allowed (A multiset is simply a collection of elements where some elements may appear multiple times. As with sets, order does not matter in a multiset). We can think of this as a stars and bars problem. Our stars will represent the three numbers we are choosing. We will have 11 bars, dividing the space into 12 regions, one for each integer from 0 up to 11. This is 14 total objects, so the number of arrangements (and thus the number of ordered triples) is ${\textstyle{\binom{14}{3}}=364.}$ □

Example 22. How many nonnegative integral solutions does the equation

$$
w+x+y+z=11
$$

have?

Solution. We can think of this as a stars and bars problem where each star represents a “unit” and the bars divide the stars up into the variables $w,x,y,z.$ In particular, the value of w will be the number of stars before the first bar, the value of x will be the number of stars between the first and second bars, the value of y will be the number of stars between the second and third bars, and the value of z will be the number of stars after the third bar. Note that this forces each variable to be a nonnegative integer. Since we need 11 total units, we have 11 stars and since we have 4 variables we have 3 bars. Overall there are ${\binom{14}{3}}=364$ ways to arrange 11 stars and 3 bars, so this is the number of nonnegative integral solutions to our equation. $\square$

But wait... our solution to Example 21 is exactly the same as our solution to Example 20. It turns out these two examples are really the same problem! We view $a,b,$ and c as partial sums; that is, a is $x,b$ is $x+y.$ , and c is $x+y+z$ w does not come into play, but it is fully defined by $x,y,$ and z anyways.

It is very useful to look for connections between new problems and problems we already know how to solve. In the following examples, we will use bijections to relate what we want to count to problems of the same general form as Example 21.

Example 23. How many positive integral solutions does the equation

$$
w+x+y+z=15
$$

have?

Solution. We will use a clever change of variables to relate to our previous example. In particular, let $W=w-1,X=x-1,Y=y-1$ , and $Z=z-1$ We choose this assignment since $w,x,y,z{\mathrm{ are }}$ positive integers exactly when $W,X,Y,Z$ are nonnegative integers. Rearranging and substituting into our equation, we have

$$
w+x+y+z=W+1+X+1+Y+1+Z+1=W+X+Y+Z+4=15.
$$

Subtracting from both sides we have

$$
W+X+Y+Z=11
$$

where $W,X,Y,Z$ are nonnegative integers. Then from what we learned in Example 21, we know there are $\textstyle{\binom{14}{3}}={\overset{\sim}{364}}$ solutions. $\square$

Without directly using our result from Example 21, here is an alternative way to solve Example 22:

Solution. [Alternate Solution for Example 22] We go back to stars and bars. We have 15 stars, one for each unit. We need to divide these units among our four variables, so we need three bars. However, unlike before, we have restrictions on where our bars may appear. In particular, we cannot have a bar on either end (as this would imply w or z was 0). Additionally, no two bars can be next to each other. Then there are 14 possible places to insert bars, and we may place at most one bar in each spot. Thus our answer is again ${\binom{14}{3}}=364$ $\square$

Example 24. The expression $(x+y+z)^{10}$ is expanded and simplified. How many terms are in the resulting expansion?

Solution. A term in the expansion $(x+y+z)^{10}$ is of the form $kx^{a}y^{b}z^{c}$ where k is some constant, and $a+b+c=10$ (with $a,b,c$ all nonnegative integers). We know from Example 21 that this is a stars and bars problem with 10 stars and 2 bars, so there are $\binom{12}{2}$ terms. D

Example 25. Eli, Joy, Paul, and Sam want to form a company; the company will have 16 shares to split among the 4 people. The following constraints are imposed:

• Every person must get a positive integer number of shares, and all 16 shares must be given out.

• No one person can have more shares than the other three people combined.

Assuming that shares are indistinguishable, but people are distinguishable, in how many ways can the shares be given out?

(2014 HMMT)

Solution. We use a similar approach to our alternate solutions from Example 22 along with complementary counting. First, we write 16 stars to represent the 16 shares. We insert 3 bars to partition the shares into Eli's part, Joy's part, Paul's part, and Sam's part. As in Example 22, we can't put bars on the end or multiple bars next to each other so that every person gets at least one share. This leaves us to choose 3 from 15 available places to insert the bars, which can be done in ${\binom{15}{3}}=455$ ways.

In how many of the arrangements does Eli get 9 or more shares? This happens if there are 8 or more stars before the first bar. This leaves 7 possible slots for our bars, so there are $(\frac{7}{3})$ ways this could happen. The same result occurs for Joy, Paul, and Sam, so the answer is ${\binom{15}{3}}-4{\binom{7}{3}}=315$ ways to split up the shares. $\square$

Example 26. We have 20 marbles, each of which is either yellow, blue, green, or red. Assuming marbles of the same color are indistinguishable, at most how many marbles can be blue, if the number of ways in which we can arrange the marbles into a straight line is 1140?

Solution. Let the number of yellow, blue, green, and red marbles be $y,b,g,$ and r respectively. We know $y+b+g+r=20$ We also know that the number of ways to arrange the marbles in a line is 1140. Since we have several objects of 4 types that we need to arrange, this is a multinomial problem. We know there are

$$
{\binom{20}{y,b,g,r}}={\frac{20!}{y!b!g!r!}}=1140=2^{2}\cdot3\cdot5\cdot19
$$

ways to arrange our marbles. Note that since 19 is a prime factor of 1140, we know none of $y!,b!,g!,$ , or r! can contain a factor of 19, since our numerator 20! has only one factor of 19 to begin with. This implies $b<19$ . Similarly, since 1140 has no factor of 17, one of y!, b!, g!, r! has a factor of 17. Since we want b to be as large as possible, we can say $b\geq17$ . This leaves us with two possible values to check: $b=18$ or $b=17$

If we let $b=18,$ we know that

$$
\frac{20!}{y!b!g!r!}\leq\frac{20!}{18!}=20\cdot19=380<1140
$$

so $b<18$ . Thus, $b=17.$ To confirm this, we note that

$$
\frac{20!}{17!3!0!0!}=1140,
$$

giving us a valid distribution of marbles (17 blue and 3 of some other color). Thus, the maximum number of marbles that could be blue is 17. $\square$