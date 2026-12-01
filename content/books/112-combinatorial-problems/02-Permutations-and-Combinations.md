---
title: "Chapter 2 Permutations and Combinations"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 17-26 页

# Permutations and Combinations

Many counting problems involve arranging objects in certain places. Though the general idea is simple, these problems can vary greatly depending on the rules for what types of arrangements are allowed. In this chapter and the next we will look in depth at some general subtypes of these problems. We will see various things filling the roles of “objects" and “places." Throughout our discussion, the only rule that remains constant is that our "places" are distinguishable.

Distinguishable or Indistinguishable? Though our places will always be distinguishable, our objects may or may not be. For example, suppose we have two balls and two bins. How many ways are there to place our balls in our bins?

The answer here depends on whether or not our balls are distinguishable If our balls are identical (indistinguishable), there are three ways to place them in the bins that look different to us: both balls in the left bin, both balls in the right bin, or one ball in each bin. However, if one of our balls is blue and the other is red, there are four possibilities for how we could see the balls distributed: we still have the case where both balls are in the left bin and both balls are in the right bin, but now we also have the case where the red ball is in the left bin and the blue ball is in the right bin and the case where the blue ball is in the left bin and the red ball is in the right bin.

Is repetition allowed? Another possibility we must consider is whether we can assign multiple objects to the same place. Above, we assumed that our bins were large enough to contain multiple balls each. Suppose we add the restriction that each bin must either be empty or contain exactly one ball. In this case, there is only one way to place two indistinguishable balls in our bins (one in each) and two ways to assign two distinguishable balls (red in the left bin and blue in the right or vice versa).

How can we tell which case applies? This is where counting problems can get tricky. Through the examples in these chapters and your own practice, you will learn to recognize hints that problem-writers give and become more comfortable identifying your objects and places (or balls and bins). If you are unable to figure out which case to use, all you can do is clearly state your assumptions and solve the problem as best you can.

We will now look at problems of four basic types—three in this chapter and one in the next. Our cases end up giving us four important basic forms that will show up again and again. We can find these forms using the Product Rule and some careful thinking to ensure we don't overcount. You will use these formulae often enough that you will likely end up memorizing them. However, knowing how to derive these basic forms will help you remember them better, allow you to more effectively determine which to apply to a particular situation, and get you used to the style of thinking that will allow you to solve more complicated counting problems.

To help demonstrate the forms in question, suppose there is a new ice cream shop in town that offers n different flavors of ice cream. To start attracting customers, they decide to run a series of special promotions.

## • Opening Day: distinguishable scoops, flavor repetition allowed

On opening day, the shop decides to offer k scoops of ice cream on a cone for a discounted price. Since the scoops are on a cone, they have an order, and thus are distinguishable. For example, having a scoop of vanilla on top of a scoop of chocolate is different from chocolate on top of vanilla. There are no restrictions, however, on what flavors you can get; you could pick k different flavors or k of the same flavor or anywhere in between. How many different cones are possible with these criteria?

Solution. Let's just start with a cone and build up our scoops! How many choices do we have for the flavor of the first scoop? There are n flavors, so we have n choices. What about the next scoop? Since there are no restrictions on flavor choice, we still have n choices. In fact, for every scoop we add, we have exactly n possibilities for what flavor it will be. This means in total, by the Product Rule there are

$$
{\underbrace{n\cdot n\cdot\cdots\cdot n\cdot n}_{k{\mathrm{ factors }}}}=n^{k}
$$

possible cones we could make.

The same method applies to a version of the classic “balls and bins" problem we alluded to before:

Example 12. How many ways are there to place k distinguishable balls into n distinguishable bins? (Distinguishable might mean that the balls are numbered from 1 to k and the bins are numbered from 1 to n.)

Solution. For our first ball, there are n choices for which bin to assign it to. Similarly, there are n choices for the second ball, and so on for every one of our k balls. By the Product Rule, this gives us a total of $n^{k}$ ways to place balls in bins. $\square$

We can relate this exercise to our ice cream count by imagining the balls are scoops of ice cream and the bins represent different flavors. When our objects are distinguishable and more than one object can appear in a particular place, the answer is always $n^{k}$

• Second Day: distinguishable scoops, no flavor repetition allowed

Going back to our ice cream shop, suppose the owners realize that they ended up running out of the popular flavors way too early on opening day. To avoid this problem, the shop changes the conditions of the promotion for the next day. While customers can still get cones with k scoops, they can only have one scoop of any particular flavor.

Let's start with a special case. Suppose we're going to get a cone with n scoops (the same as the number of flavors). Since we can't repeat flavors, this means each flavor is used exactly once, and all we have to do is put them in order. How many ways are there to do this?

A definition will help us to get started.

Definition 2. A permutation of an ordered list of distinct objects is an ordered list with the same objects, but possibly in a different order.

For example, each of the following is a permutation of the ordered list (1, 2, 3):

$$
(1,2,3)\quad(1,3,2)\quad(2,1,3)\quad(2,3,1)\quad(3,1,2)\quad(3,2,1).
$$

Solution. As before, we start from the bottom and build our cone up scoop by scoop. How many flavor choices do we have for the bottom-most scoop? We could pick any of the n available flavors, so there are n possibilities. What about the next scoop up? Now that we have our bottom scoop, we know that we can't pick that flavor, leaving us with only n - 1 flavors to choose from. Likewise, at the third scoop we have only n – 2 options since 2 flavors have been used up. This pattern continues till we reach the top scoop; since this is scoop n, we have used all but the last flavor and thus have only 1 option for which flavor to select. Applying the Product Rule, this gives us

$$
n\cdot(n-1)\cdot(n-2)\cdot\ldots\cdot3\cdot2\cdot1{\mathrm{ possible cones }}.
$$

The product above is so common in combinatorics that we give it its own name and notation. In particular, we call the product of the integers from 1 to $n^{a_{n}}$ factorial" and denote it as n!. We can think of n! as the number of ways to order n distinct objects. We say that $0!=1$ . This makes sense as there is only one way to arrange 0 objects (or create a 0 scoop ice cream cone), namely by doing nothing. (Note: you could also think of this in the sense that 0! is the $\mathrm{{`empty^{\prime\prime}}}$ product, and thus equals 1. Alternatively, note that $(n-1)!=n!/n{\mathrm{ giving }}0!=1!/1=1)$

Now we focus on the general case where $k\leq n$ . That is, how many ice cream cones can be made with k scoops from n total flavors, where no flavor may be used more than once?

Solution. Just as when we had exactly n scoops, there are n possibilities for the flavor of the bottom-most scoop. The next scoop up we have $n-1$ choices as ${we^{\dagger}re}$ not allowed to use the same flavor as the bottom scoop. This pattern continues. Wha $tt,$ then, is the lowest number in our product? Since our first term is $n_{r}$ our second term is $n-1$ , our third term is $n-2$ and so on. Thus our kth term will be $n-(k-1)=n-k+1$ . This gives us, in general,

$$
\underbrace{n\cdot(n-1)\cdot(n-2)\cdot\cdots\cdot(n-k+2)\cdot(n-k+1)}_{k{\mathrm{ factors }}}={\frac{n!}{(n-k)!}}
$$

possible cones that suit our criteria.

$\square$

Some authors refer to this construction as a “falling power" or "falling factorial" and give it a notation such as $n^{\frac{k}{}}$ or $(n)_{k}$ . We are not using these notations in this book, but it helps to remember that the expression $n!/(n-k)!$ is not something overly complicated—it is just a product of k factors, not much different from an ordinary power.

There is also an analogous balls and bins problem for permutations. We can see that $\frac{n!}{(n-k)!!}$ counts the number of ways to place k distinguishable balls in n distinguishable bins if each bin can contain at most one ball.

• Third Day: indistinguishable scoops, no flavor repetition allowed

After two days of perilously stacking scoops on cones, the workers at the shop need a break. For Day $3,$ they opt to keep the flavor restriction in place (no flavor may be used more than once), but replace the cones with large bowls. These bowls are large enough that the order of the ice cream scoops does not matter, as a customer can use a spoon to eat whichever scoop he or she wants at any time (as opposed to a cone where the ice cream will topple over if eaten in the wrong order). A cone with a scoop of chocolate below scoop of vanilla would be considered different from a cone with a scoop of vanilla below a scoop of chocolate on top, but there is only one bowl counted containing one scoop of chocolate and one scoop of vanilla. Given these new rules, how many different k-scoop bowls are there?

Solution. Denote the answer to this question by $(n)$ (pronounced $a_{n}$ choose $k^{13})$ ; that is, $(n)$ is the number of different bowls of ice cream we could make picking k scoops from n flavors, none of which may be used more than once. Our goal is to find a formula for (k)

Let's think back to Day 2. We still had the rule of no more than one scoop of any flavor, but we cared about order then. The result was a total of $\frac{n!}{(n-k)!}$ different cones.

Suppose then that we are given some bowl of ice cream containing k scoops, each of which is a different flavor. How many different ways are there to place these scoops on a cone? This is simply a permutation of our k scoops, and we know from our special case above that there are k! ways to arrange k distinct objects. We see that the total number of k-scoop cones of ice cream from n flavors where each flavor is used at most once is exactly the number of ways to select k flavors, then arrange those k flavors in some order on the cone. Thus, by the Product Rule, we see

$$
{\binom{n}{k}}\cdot k!={\frac{n!}{(n-k)!}}.
$$

It follows that

$$
\Rightarrow\quad\binom{n}{k}=\frac{n!}{k!(n-k)!}
$$

giving us our formula for ${\binom{n}{k}}.{\binom{n}{k}}$ is called a binomial coefficient (we will see why later). $\square$

The value $(h)$ also counts the number of ways to place k indistinguishable balls into n distinguishable bins where each bin's capacity is at most one ball (again, imagine each bin corresponds to a particular flavor of ice cream and each ball represents a single scoop of ice cream). Another common application of ${n\choose k}$ is the following:

Example 13. Show that $(h)$ is the number of k element subsets of the set $\{1,\ldots,n\}$

Solution. Imagine that we give each of our n flavors of ice cream a number. Then a particular k-scoop cup of ice cream where no flavor is repeated corresponds to exactly one k-element subset of $\{1,\ldots,n\}$

See if you can come up with a direct argumnent to justify why this is true. Your argument will be very similar to the ice cream example. $\square$

In general, we note that $(n)$ counts what we call combinations:

Definition 3. A combination is a subset of a group of distinct objects. (Order does not matter; $\{1,2,4\}$ is the same combination as $\{4,2,1\})$

Now that we've established formulae for permutations and combinations, let's look at some examples where we can apply them.

Example 14. In how many ways can n people be seated in a circle? Two arrangements are considered the same if in both arrangements, each person's left neighbor is the same and each person's right neighbor is the same.

Solution. Since we consider two arrangements the same if we have rotational symmetry, we can use one person as a reference point and build our seating arrangement out from there. First we will choose who is sitting to the right of the reference person; there are $n-1$ choices for this seat since it cannot be our original reference person. Then we choose who is to the right of that person; we have $n-2$ choices since two people are already seated. We continue in this way around the table to get $(n-1)\cdot(n-2)\cdots1$ so the answer is $(n-1)!$

Notice that once we have our reference person, any seating corresponds to a unique permutation of the remaining $n-1$ people. We could also have used this observation to get the answer $(n-1)!$ directly. A third method would be to observe that there are n arrangements that are considered the same due to rotational symmetry. Thus we want to count one out of every n arrangements of n people, yielding $n!/n=(n-1)!$ $\square$

We now define the notion of a lattice path. North-East lattice paths in particular prove to be very useful in combinatorics.

Definition 4. Suppose we are standing at the origin of a plane (i.e., at $(0,0))$ We proceed to move in the plane by taking horizontal or vertical unit steps. For example, after our first step we will end up at $(1,0),(0,1),(-1,0)$ , or $(0,-1)$ . A sequence of such steps is called a lattice path. If we restrict our possible directions to only right $({\mathrm{{`East}}})$ or up $(\mathrm{{`North`}})$ steps, we have a North-East lattice path.

We start here by finding a basic count for these paths.

Example 15. How many North-East lattice paths are there from $(0,0)$ to $(a,b)$ where a and b are positive integers?

Solution. In order to reach $(a,b)$ , we must take exactly a steps to the right and b steps up (and thus $a+b$ total steps). We can think of this as choosing a numbers from the set $\{1,\ldots,a+b\}$ , and for each i chosen, step i will be to the right. Once we have determined which steps are to the right, the remainder must be upward. We know the number of size a subsets from a set of size $a+b$ is ${\binom{a+b}{a}}$ , giving us the number of lattice paths from (0, 0) to $(a,b)$ □

The solution to Example 14 illustrates an important technique for counting problems which we also used informally in some earlier examples. We showed that to every North-East lattice path from (0, 0) to $(a,b)$ , we could associate a subset of $\{1,2,\ldots,a+b\}$ with a elements, and conversely every such subset comes from a lattice path. This is an example of a bijection. A bijection is a one-to-one and onto matching between any two sets. More formally:

Definition 5. A bijection between two sets X and Y is a function f : $X\to Y$ such that for every $y\in Y$ there is a unique $x\in X$ with $f(x)=y.$ In this case, we also say that f is a bijection from X to Y, and that X and Y are in bijection. Obviously, if two sets are in bijection, then they have the same number of elements. (This notion can even be used to talk about infinite sets having the same cardinality.)

We will often use bijections to relate the objects in a particular problem to some set that we have previously counted. This is a favored technique among mathematicians: taking a new problem and reducing it to one they already know how to solve!

Example 16. Let's play poker! In all of the following parts, we are talking about five card hands from a normal 52 card deck. "Suit" refers to whether a card is a spade, heart, diamond or club. “Rank" refers to the value of the card, ranging from ace, the numbers 2 through 10, jack, queen, and king. The order of cards in a poker hand does not matter.

(a) How many different poker hands are there?

(b) How many different hands contain the ace of spades?

(c) How many ways can you get a flush (i.e., all cards in your hand are the same suit)?

(d) How many ways can you get four of a kind (i.e., for a particular rank, you have that card in all four possible suits)?

(e) How many ways can you get a straight that is not a straight flush (a straight occurs when you have five consecutively ranked cards. There is no looping around - queen, king, ace, 2, 3 is not a straight - but an ace may count either as a “1" - below 2 - or as the highest rank - above king)?

(f) How many "junk" hands (i.e. hands with nothing better than a high card) are there in poker? Such a hand cannot be a flush, and all five cards must have different ranks (but not be a straight).

Solution.

(a) A poker hand is 5 cards chosen from the total 52 cards in the deck. Order of cards in a hand does not matter, so there are $\binom{52}{5}$ poker hands total.

(b) If we have the ace of spades in our hand, there are 4 other cards in our hand which must be chosen from the remaining 51 cards in the deck. Thus, there are $\binom{51}{4}$ hands containing the ace of spades.

(c) There are 4 ways to choose a suit for our flush. There are 13 cards in a given suit, so there are $\binom{13}{5}$ ways to pick the ranks of the five cards in our flush for a total of $\stackrel{\frown}{4\cdot({\hat{\gamma}_{5}})}$ hands that are a flush.

(d) There are 13 possibilities for which rank we have four of. Since we must have all four suits of this rank, we just need to determine the final card in our hand. There are 48 other cards in the deck so there are 48· 13 hands with four of a kind.

(e) We will count all straights, then subtract off the number of straight flushes. There are 10 possibilities for the lowest rank card in a straight (once we have chosen the lowest, the remaining ranks are determined). For each of the five cards in the hand, there are 4 choices for suit so we get $10\cdot4^{5}$ straights. However we need to subtract off straight flushes. There are still 10 possibilities for the lowest rank card in the straight, but now there are only 4 choices for suit since all cards in the hand must be of the same suit. Thus, the number of hands that are straights but not straight flushes is $10\cdot4^{5}-10\cdot4.$

(f) We can choose 5 different ranks in $\binom{13}{5}$ ways. However, we know there are 10 choices of ranks that will give us a straight. Thus there are ${\binom{13}{5}}-10$ ways to select our ranks. Next, note that there are $4^{5}$ ways to choose the suits of our 5 cards. There are 4 ways we could end up having all 5 cards the same suit, so there are overall $4^{5}-4$ possibilities for suits. Applying the Product Rule, we see that the number of junk hands is

$$
\left(\binom{13}{5}-10\right)\cdot(4^{5}-4).
$$

Example 17. The figure below contains a total of 120 triangles of al sizes (that $is,$ if we draw in all the lined and all n points along the horizontal base). What is the value of $n?$

(IdeaMath)

![](images/02-Permutations-and-Combinations/page_24_image_2.jpg)

Solution. Note that a triangle in the figure is defined by three vertices, one of which is $P,$ and the other two being different points on the horizontal base. Thus the number of triangles in the figure is exactly the number of pairs of vertices from the horizontal base. There are n such points; the number of ways to choose two of these (without worrying about order, since the order we choose the vertices does not change what triangle we get) is $(n)$ . We also know there are 120 triangles so

$$
{\binom{n}{2}}={\frac{n!}{2!(n-2)!}}={\frac{n(n-1)}{2}}=120
$$

which we can rearrange to obtain

$$
n^{2}-n-240=(n-16)(n+15)=0.
$$

Since n must be positive, we conclude that $n=16$