---
title: "Chapter 10 Graph Theory"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 99-106 页

## Chapter 10

## Graph Theory

Graph Theory, though linked with Combinatorics, is also a fascinating branch of mathematics unto itself. Entire textbooks and courses are dedicated to Graph Theory alone; needless to say, we will only be able to touch on a few select topics in this book. In particular, we introduce some basic terminology and facts about graphs, look at the class of graphs called "trees," and touch on the concept of graph coloring. In addition to building up new skills, throughout our discussion we will be able to apply techniques from earlier chapters such as basic counting principles, induction, and the Pigeonhole Principle.

## Basic Terminology

Formally, a graph $G=(V,E)$ is a pair such that V is a finite set of vertices (we represent these as points) and E is a set of edges (i.e., 2-element subsets of V). We denote an edge between vertices u and v in G by uv or vu. For our purposes, we focus on "simple graphs": graphs which do not contain loops (edges from a vertex to itself) or multiedges (multiple edges between two particular vertices) and whose edges do not have a direction (i.e., if u and v are vertices of $G,$ then uv and vu are the same edge).

Visually, we use points to represent vertices and represent edges by drawing a line connecting the corresponding two vertices. There are many different ways to draw a graph, but as long as the vertex and edge sets are the same, it is the same graph. For example, below are two different ways to draw the same graph.

Both graphs above are $\pi_{4}$ , the complete graph on 4 vertices. In general, the complete graph $K_{n}$ on n vertices is the graph on n vertices with all possible edges.

![](images/10-Graph Theory/page_99_image_2.jpg)

We say two vertices $u,v\in V$ are adjacent if there is an edge between them (i.e. uv $\in E)$ . The degree of a vertex $v\in V$ (denoted $d(v))$ is the number of edges of which v is an endpoint.

Example 81 (Handshaking Lemma). The sum of the degrees of all vertices in $G$ is equal to two times the number of edges in $G.$ That is

$$
\sum_{v\in V(G)}d(v)=2|E|.
$$

Proof. We prove this fact by counting pairs of the form $(v,e)$ where v is a vertex of G and e is an edge incident to v.

Answer 1. First, we count by focusing on each vertex. How many pairs will contain a particular vertex v? v will appear exactly once for each incident edges; thus v appears in exactly $d(v)$ pairs. Summing over all possible v gives us $\textstyle\sum_{v\in V(G)}d(v)$ pairs.

Answer 2. Now we count by focusing on each edge. A particular edge is incident upon exactly two vertices, so each edge e appears in exactly two pairs. Thus there are a total of $2|E|$ pairs.

Since these two expressions count the same thing, they must be equal. Thus we have $\sum\quad d(v)=2|E|$ as desired.

Example 82. How many edges are there in the complete graph $K_{n}?$ What is the degree of each vertex of $K_{n}?$

Solution. The complete graph $K_{n}$ is the graph on n vertices containing all possible edges. This means there exists exactly one edge for every pair of vertices, so a $K_{n}$ has precisely $(n)$ edges.

Alternatively, since every vertex in the graph will be adjacent to every other vertex in a $K_{n},$ the degree of each vertex is $n-1$ . Thus the Handshaking Lemma tells us that

$$
\left|E\right|=\frac{1}{2}\sum_{v\in K_n}d(v)=\frac{1}{2}\sum_{v\in K_n}(n-1)=\frac{n(n-1)}{2}=\binom{n}{2}
$$

which agrees with our previous solution.

A subgraph H of a graph $G$ is a graph such that $V(H)\subseteq V(G)$ and $E(H)\subseteq E(G)$

Example 83. Consider $K_{6},$ the complete graph on 6 vertices, with each of the $\binom{6}{2}=15$ edges colored either red or blue. Show that there exists a monochromatic $K_{3}$ as a subgraph regardless of how we color the edges. Show that this is not necessarily true for a $K_{5}$

Solution. Consider a specific vertex v. Since our graph is a $K_{6}$ , we know that every vertex has degree 5, so by the Pigeonhole Principle v is an endpoint of at least 3 edges that are the same color. Say without loss of generality that there are at least 3 red edges; call the vertices adjacent to v by these edges u1, u2, and $u_{3}$

If any edge between the $u_{i}$ is red, those $u_{i}$ and v are the vertices of a red $K_{3}$ Otherwise, $u_{1}u_{2},u_{1}u_{3}$ , and $\mathfrak{u}_{2}\mathfrak{u}_{3}$ are all blue, so $u_{1},u_{2},$ and $u_{3}$ are the vertices of a blue $K_{3}$ . Thus, no matter how we color the edges, $K_{6}$ must contain either a red $K_{3}$ or blue $K_{3}$ . This concludes our proof.

As a final step we show that there exists a coloring of a $K_{5}$ with no red $K_{3}$ or blue $K_{3}$ . If we draw $K_{5}$ in the "usual" way (with the vertices forming the vertices of a regular pentagon), we can color the outer pentagon one color and the inner star the other color.

![](images/10-Graph Theory/page_100_image_7.jpg)

A walk in a graph is a sequence of adjacent vertices. A path is a walk such that all vertices are distinct; a cycle is a walk such that all vertices are distinct except that the last vertex is the same as the first vertex. We say a graph $G$ is connected if for all pairs of vertices $(u,v)\in V(G)$ , there exists a path from u to v. A component of $G$ is a maximal (i.e., we cannot add anything to it) connected subgraph of $G,$

Trees

A graph is called a tree if it is connected and acyclic (i.e. it contains no cycles). A degree 1 vertex in a tree is called a leaf. Trees are a particularly useful type of graph; they are applied commonly in computer science (both as data structures and as the subject of algortihms). Let's examine some interesting properties of trees.

Example 84. Let $T$ be a tree with at least 2 vertices. Prove that $T$ must have at least 2 leaves.

Solution. In this proof, we focus on extremes and derive a contradiction. Let $P=(v_{1},v_{2},\ldots,v_{k-1},v_{k})$ be a longest path in $T$ We claim ${v_{1}}$ and $v_{k}$ are leaves.

Suppose by way of contradiction that ${v_{1}}$ is not a leaf. Then ${v_{1}}$ has a neighbor in $T$ other than $v_{2}$ (call it w). Since $T$ is acyclic, w $\notin P$ . But this means $(w,v_{1},\ldots,v_{k})$ is a longer path than $P,$ contradicting the fact that P was a longest path in $T.$ Thus it must be the case that our assumption was flawed, and $v_{l}$ is in fact a leaf. By similar logic, we conclude that $v_{k}$ must be a leaf. 0

Example 85. Show that if $T$ is a tree with a leaf $\ell$ then the graph $T-\ell$ (the graph formed by removing l and the edge it is an endpoint of from T) is also a tree.

Solution. In order to prove $T-\ell$ is a tree, we must show that it is connected and acyclic. Note that if there were a cycle in $T-\ell,$ this cycle would also exist in $T$ when we added back $\ell$ and its incident edge. Thus $T-\ell$ is acyclic. Now consider any two vertices $u,v\in V(T-\ell)$ We know there exists some $(u,v)$ -path in $T;$ this path will still exist in $T-\ell$ unless one of the vertices in the path is $\ell.$

Since l is a leaf, we know it has exactly one neighbor in $T,$ , say w. Then any $(u,v)$ -walk passing through $\ell$ must have the form $(u,\ldots,w,\ell,w,\ldots,v)$ However, since the vertex w appears twice in our sequence, this is not a path at all! Thus we conclude that there must exist some $\{u,v\}$ -path that does not pass through $\ell,$ and thus this path exists in $T-\ell.$ Since this holds for any $u,v\in V(T-\ell)$ , we can conclude $T-\ell$ is connected.

Since $T-\ell$ is connected and acyclic, it must be a tree as desired.

Example 86. Prove that a tree on n vertices has exactly $n-1$ edges.

Solution. We proceed by induction on n.

Base Case: $(n=1)$ The single vertex tree has no edges, so our base case holds. Induction Hypothesis: Suppose that for some $k\geq1$ , all trees on $n=k$ vertices have exactly $\overline{{k-1}}$ edges.

Inductive Step: Consider a tree on $T$ $n=k+1$ vertices. Since $k+1\geq2,$ we know by Example 83 that $T$ has a leaf l. By Example 84 we know $T-\ell$ is a tree on $k$ vertices, so by our induction hypothesis, $T-\ell$ has exactly $k-1$ edges. $T$ has exactly one more edge than $T-\ell,$ namely the edge which has one endpoint that is $\ell.$ Thus $T$ must have k edges, as desired.

By the principle of mathematical induction, this concludes our proof.

## Graph Coloring

For $k\geq1$ we say a graph $G=(V,E)$ has a proper k-coloring if there exists a mapping $f:V\to\{1,2,\ldots,k\}$ such that $uv\in E$ implies $f(u)\neq f(v)$ $(i.e.$ , we can assign each vertex one of k colors such that adjacent vertices are different colors). We say $G$ is k-colorable if $G$ has a proper k-coloring. The chromatic number of $G$ (denoted $\chi(G))$ is the minimum $k$ such that $G$ has a proper k-coloring.

Example 87. Determine $\chi(K_{n})$ and $\chi(\overline{{K_{n}}})$ where $\overline{{K_{n}}}$ is the graph on n vertices with no edges.

Solution. Since $\overline{{K_{n}}}$ contains no edges, we can simply color all vertices the same color and no two adjacent vertices will be the same color. Thus $\chi(\overline{{K_{n}}})=1$

Clearly $K_{n}$ is n-colorable, since with n colors we could simply assign each vertex a different color. Thus $\chi(K_{n})\leq n$ . Suppose we attempt to color $K_{n}$ with fewer than $n$ colors. By the Pigeonhole Principle, we would have to have two vertices of the same color. However, since every pair of vertices in $K_{n}$ are adjacent, this would not be a proper coloring. Thus $n$ is the minimum number of colors we can use to get a proper coloring, so $\chi(K_{n})=n.$ □

For all positive integers $k.$ , the chromatic polynomial of a graph $G=(V,E)$ (denoted $\chi(G;k))$ is the function that counts the number of distinct colorings of $G$ using k or fewer colors. For all $k<\chi(G)$ , we know $\chi(G;k)=0$

Example 88. Find a formula for $\chi(P_{n};k)$ where $P_{n}$ is the path on n vertices.

Solution. Suppose the vertices of $P_{n}$ are $v_{1},v_{2},\ldots,v_{n}$ such that $v_{i}$ and $v_{i+1}$ are adjacent for $1\leq i\leq n-1$ . We color these vertices in order. There are k options for the color assigned to ${v_{1}}$ . v2 only has $k-1$ options since it may not be the same color as ${v_{l}}$ . Similarly, for each $v_{i}$ with $i>2$ we have $k-1$ options since the only restriction is that $v_{i}$ may not be the same color as $v_{i-1}$ By the Product Rule, we have $\chi(P_{n};k)=k(k-1)^{n-1}$ $\square$

If $G=(V,E)$ is a graph with edge $e=uv\in E.$ then $G\cdot e$ (pronounced $^{a}G$ contract $e^{ij})$ is the graph obtained from $G$ by replacing u and $v$ with a single vertex w. w is adjacent to all vertices that are adjacent to either u or $v$ (or both) in $G,$ We delete any multiedges or loops.

Example 89. Let e be an edge of graph G. Prove that

$$
\chi(G;k)=\chi(G-e;k)-\chi(G\cdot e;k).
$$

Solution. We will prove that $\chi(G-e;k)=\chi(G;k)+\chi(G\cdot e;k)$ by counting the number of proper k-colorings of $G-e$ in two different ways.

Answer 1: There are $\chi(G-e;k)$ proper k-colorings of $G-e$ by the definition of the chromatic polynomial.

Answer 2: Suppose the endpoints of e are u and v. We look at two cases: the colorings where u and v are different colors and the colorings where u and v are assigned the same color. If u and v are assigned different colors, our coloring of $G-e$ must also be a proper coloring of $G,$ and we know the number of such colorings is $\chi(G;k)$

On the other hand, if u and v are assigned the same color, we can essentially treat u and v as a single vertex of that color, so our coloring must be a proper coloring of $G\cdot e$ . We know in total there are $\chi(G\cdot e;k)$ such colorings. Thus in total we have $\chi(G;k)+\chi(G\cdot e;k)$ proper k-colorings of $G-e$

Since these two answers count the same quantity, they must be equal. This proves our claim. $\square$

We can apply the identity from the previous example to help us derive the chromatic polynomial for cycle graphs. Note that this is in fact the same formula from Example 72, though we describe and prove the result differently here.

Example 90. Prove that $\chi(C_{n};k)=(k-1)^{n}+(-1)^{n}(k-1)$ where $C_{n}$ is the cycle on n vertices.

Solution. We prove this by induction on $n_{j}$ the number of vertices in the cycle. Base Case: $(n=3)$ We have k choices for the color of our first vertex in our $C_{3}$ . The next vertex is adjacent to the first so we have only $k-1$ color choices. The final vertex is adjacent to both the previous vertices leaving us with $k-2$ options. By the Rule of Product, this yields

$$
\chi(C_{3};k)=k(k-1)(k-2)=k^{3}-3k^{2}+2k=(k-1)^{3}+(-1)^{3}(k-1)
$$

so our base case holds.

Induction Hypothesis: Suppose that for some $\ell\geq3$ our result holds for $n=\ell,$ that is $\chi(C_{\ell};k)=(k-1)^{\ell}+(-1)^{\ell}(k-1)$

Inductive Step: Consider the graph $C_{\ell+1}$ . By Example 88 we know that for an edge e in a graph $G,$

$$
\chi(G;k)=\chi(G-e;k)-\chi(G\cdot e;k).
$$

Let G be $C_{\ell+1}$ with $V(C_{\ell+1})=\{v_{1},v_{2},\ldots,v_{\ell},v_{\ell+1}\}$ and

$$
E(C_{\ell+1})=\{v_{i}v_{i+1}{\mathrm{ for }}1\leq i\leq\ell\}\cup\{v_{\ell+1}v_{1}\}.
$$

Let $e=v_{\ell+1}v_{1}$ . We now apply the above formula.

First notice that $C_{\ell+1}-e$ is simply the path graph on $\ell+1$ vertices or $P_{t+1}$ . We know $\chi(P_{\ell+1};k)=k(k-1)^{\ell}$ . Also, $C_{\ell+1}\cdot e$ is simply the graph $c_{\ell}$ We know by our Induction Hypothesis that $\chi(C_{\ell};k)=(k-1)^{\ell}+(-1)^{\ell}(k-1)$ Substituting this in, we have

$$
\begin{aligned}\chi(C_{\ell+1};k)&=\chi(P_{\ell+1};k)-\chi(C_{\ell};k)\\&=k(k-1)^{\ell}-[(k-1)^{\ell}+(-1)^{\ell}(k-1)]\\&=(k-1)^{\ell+1}+(-1)^{\ell+1}(k-1)\\ \end{aligned}
$$

as desired. By the principle of mathematical induction, we conclude that $\chi(C_{n};k)=(k-1)^{n}+(-1)^{n}(k-1)$ for all $n\geq3$ and all k. $\square$