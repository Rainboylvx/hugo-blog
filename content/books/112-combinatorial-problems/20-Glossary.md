---
title: "Glossary"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 249-252 页

## Glossary

Addition Rule. see Rule of Sum.

Adjacent. We say two vertices $u,v$ of a graph are adjacent if there is an edge between them.

Binomial Coefficient. The binomial coefficients are the numbers

$$
{\binom{n}{k}}={\frac{n!}{k!(n-k)!}}.
$$

Cardinality. The cardinality or size of a set A (denoted $|A|)$ is the number of elements in that set.

Chromatic Number. The chromatic number of a graph $G,$ denoted $\chi(G)$ is the minimum k such that $G$ has a proper k-coloring.

Chromatic Polynomial. For all positive integers $k,$ the chromatic polynomial of a graph $G$ (denoted $\chi(G;k)$ is the function of k that counts the number of distinct colorings of G using k or fewer colors.

Combination. A combination is a subset of a group of objects. The number of combinations of k items from a set with a total of n distinct items is

$$
{\binom{n}{k}}={\frac{n!}{k!(n-k)!}}.
$$

Complement of a set. If we have a universal set U which contains all of the objects we are interested in, we can define the complement of a set A (denoted $A^{C})$ as the collection of elements not in A $(\mathrm{ i. e., }A^{c}=U\backslash A)$ . For example, if we are working with the natural numbers, the complement of the set of even numbers would be the set of odd numbers. (Note: we have to have some universal set in order for the idea of a complement to make sense!)

Complete Graph. The complete graph on n vertices, denoted $K_{n},$ is the graph on n vertices containing all $(n)$ possible edges.

Convex. A polygon is said to be convex if all of its interior angles measure less than 180 degrees.

Degree. The degree of a vertex v in a graph is the number of edges of which v is an endpoint.

Derangement. A derangement of a set of objects is a permutation of those objects such that no object ends up in its orignal spot.

Disjoint. We say two sets A and B are disjoint if they have no elements in common (i.e. $A\cap B=\varnothing)$

Element. The notation $x\in A$ (read "$x$ is in $A$" or "$x$ is an element of $A$") says that the element x is included in the set A. On the other hand, we use the notation $y\notin A$ (read "$y$ is not in $A$" or "$y$ is not an element of $A$") to indicate that y is not included in the set $A.$

Empty Set. The empty set is the set which contains no elements. We denote it as { } or ∅.

Expected Value. The expected value of a random variable X is given by

$$
E[X]=\sum_{s\in S}X(s)\cdot P(s)=\sum_{x}xP(X=x),
$$

where in the second sum x ranges over all possible values of $x$

Generating Function. The generating function associated with a sequence $\{a_{n}\}_{i=1}^{\infty}$ is a formal power series of one variable. In particular, we have

$$
f(x)=\sum_{n}a_{n}x^{n}.
$$

Graph. A graph $G=(V,E)$ is a pair such that V is a finite set of vertices and E is a set of edges (i.e. 2-element subsets of V).

Intersection. The intersection of A and B (denoted $A\cap B)$ is the set of all elements in both A and B: $\{x\mid x\in A$ and $x\in B\}$

Invariant. An invariant is a property of an object or set of objects that does not change when certain transformations are applied to the object(s).

k-colorable. We say a graph is k-colorable if it has a proper k-coloring.

Leaf. A vertex of a tree that has degree 1 is called a leaf.

Multinomial Coefficient. A multinomial coefficient is of the form

$$
\binom{n}{k_{1},k_{2},\ldots,k_{m}}=\frac{n!}{k_{1}!k_{2}!\cdots k_{m}!}
$$

where $n=k_{1}+k_{2}+\cdots+k_{m}$

Multiplication Rule. see Rule of Product.

Permutation. A permutation of an ordered list of distinct objects is an ordered list with the same objects, but possibly in a different order. The number of permutations of k distinct items chosen from a set with a total of n distinct items is $\frac{n!}{(n-k)!}.$

Probability. Given a set S, a probability is a function $P:S\to[0,1]$ such that

$$
\sum_{s\in S}P(s)=1.
$$

For $A\subseteq S$ , the probability of the event A is given by $\sum_{s\in A}P(s).$

Proper k-Coloring. For $k\geq1$ we say a graph $G=(V,E)$ has a proper k-coloring if there exists a mapping $f:V\to\{1,2,\ldots,k\}$ such that $uv\in E$ implies $f(u)\neq f(v)$

Random Variable. A random variable is a function defined on the sample space of a probability.

Recurrence Relation. A recurrence relation is an equation that defines elements of a sequence as a function of earlier elements in that sequence.

Rule of Product. If we have a sequence of n choices to make with $X_{1}$ possibilities for the first choice, $X_{2}$ possibilities for the second choice, and so on up to $X_{n}$ choices for the nth choice, there are a total of $X_{1}\cdot X_{2}\cdots X_{n}$ ways to make our choices.

Rule of Sum. If $A_{1},A_{2},\ldots,A_{n}$ are pairwise disjoint sets (i.e., if no pair of sets have any elements in common), then

$$
|A_{1}\cup A_{2}\cup\cdots\cup A_{n}|=|A_{1}|+|A_{2}|+\cdots+|A_{n}|.
$$

Sequence. A sequence is an ordered list of elements. There may be infinitely many terms in a sequence.

Set. A set is a collection of different elements whose order is not important. We can specify a set by listing its elements such as {1,2,4,8,16} or $\{3,5,7,\ldots,19\}$ . We can also use set builder notation where we specify a condition used to determine which elements belong to the set such as $\{x\mid1<x<17\}{\mathrm{ or }}\{(x,y)\mid y=3x+4\}$

Set Difference. The set difference of the set A and the set B (denoted A\B) is the set of elements that are in A but not in B.

Set Equality. Two sets A and B are equal (denoted $A=B)$ if they contain the exact same elements. (Note: One common way to prove $A=B$ is to show that $A\subseteq B$ and $B\subseteq{A}$ . Keep this in mind!)

Subgraph. A subgraph H of a graph G is a graph such that $V(H)\subseteq V(G)$ and $E(H)\subseteq E(G)$

Subset. We say that a set A is a subset of a set B (denoted $A\subseteq B)$ if every element of A is an element of B (i.e. $x\in A$ implies $x\in B)$ •

Tree. A tree is a graph that is connected and acyclic.

Union. The union of two sets A and B (denoted $A\cup B)$ is the set of all elements in either A or B: $\{x\mid x\in A{~or~x~\in~B}\}$