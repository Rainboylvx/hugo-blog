---
title: "Chapter 12 Combinatorial Geometry"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 117-128 页

## Chapter 12

# Combinatorial Geometry

Problems in this area involve a blend of geometry and combinatorics. Useful ideas for arguments are:

• The extremal element method. Namely, pick the configuration which maximizes or minimizes a certain quantity. One must take care to show this extremum exists, but this is usually a consequence of the fact that there are only finitely many possible configurations

• Projections

• Convexity

• Pigenhole principle

Also as we go along, we will prove some classical results; these will have proof instead of solution and they can be as results in any problem or mathematical contest.

Example 102. (Sylvester-Gallai) Consider finitely many points in the plane such that any line passing through two of the given points contains one more of the given points. Prove that all points are on a line.

Proof. We will assume the contrary. Consider pairs of type (P, l) where l is a line which passes through two of the given points, and P is a point in our set with P ∉ l.

Such pairs exist since the points are not all on a line. There are finitely many such pairs, so we can choose a pair such that dist(P, l) is minimized. Let C be the foot of the perpendicular from P to l. Note that the line l must contain at least three points from our set, say A, B, and D. We can assume without loss of generality that D and A are on the same side of C with respect to l and that A is between C and D. Then it is easy to see that dist $(A,PD)<PC=\operatorname{ dist }(P,l)$ and this contradicts our initial choice of the pair $(P,l)$ $\square$

It is often convenient to rephrase the Sylvester-Gallai theorem in a more positive way: If there is a set of n points in the plane, not all collinear, then there is a line which passes through exactly two of them.

Example 103. Prove that $n\geq3$ points, not all of them collinear, determine at least n lines.

Proof. We will proceed by induction on n. For $n=3\mathrm{ it }$ is obvious. Assume the statement is true for n. By the consequence, for the points $\{P_{1},\ldots,P_{n+1}\}$ there is a line passing through only two of them, without loss of generality say the line connecting $P_{n+1}$ and $P_{n}$ . Note that if all of $P_{1},\ldots,P_{n}$ are collinear, we can easily get $n+1$ lines from connecting $P_{n+1}$ to each of them and are done.

Otherwise, removing $P_{n+1}$ we get a set of n points that are not all collinear Thus we can apply the induction step, and get at least n lines. When we add $P_{n+1}$ back in, we get at least one new line, namely, the line joining $P_{n}$ and $P_{n+1}$ . Hence we have at least $n+1$ lines. $\square$

Example 104. Consider finitely many lines on the plane with no two parallel such that for the intersection point of any 2 of them at least one more of the given lines passes through it as well. Then all the lines are concurrent.

Solution. Assume the contrary, that not all of the lines are concurrent. Consider pairs $(P,l)$ where P is an intersection point, l is one of the lines in our set, and $P\notin I.$

There are finitely many such pairs, so we can choose a pair which minimizes dist $(P,l)$ . Let $C$ be the foot of the perpendicular from $P$ to l. At least three lines from our set, say $l_{1},l_{2}$ , and $l_{3}$ , pass through P. Let them cut l at A, B and $D;$ ,respectively. Without loss of generality, we can assume A and D are on the same side of C with respect to l and that A is between C and D. Then we obtain a contradiction by noting the same inequality as in Example 103, dist $(A,PD)<PC=\mathrm{dist}(P,l)$ $\square$

Example 105. Prove that any convex polygon $\mathcal{P}$ with area 1 can be included in a rectangle with area 2.

Solution. Let A and B be vertices of $\mathcal{P}$ such that the distance between them is maximal. We will think of the line AB as being horizontal and use the corresponding terminology. Draw the vertical lines through A and B. We first claim that any vertex of the polygon has to be in the band between these two lines: if a vertex X is outside this band, then it is easy to see that either AX or BX is greater than $AB$ and this contradicts our choice of A and B.

Next, let $C$ be a vertex of $\mathcal{P}$ that is farthest above the line $AB$ and D be a vertex of $p$ that is farthest below the line $AB$ (Either $C$ or $D$ may agree with $A$ or $B$ if $\mathcal{P}$ lies entirely on one side of the line $|AB.\rangle$ Drawing the horizontal lines through $C$ and $D$ gives a rectangle MNPQ containing $\mathcal{P}$ (see the figure).

![](images/12-Combinatorial Geometry/page_118_image_3.jpg)

Let [·] denote the area of a figure. The heights of the triangle $ABC$ and the rectangle $ABPQ$ are equal (thinking of $AB$ as the base in both cases). Hence $[ABPQ]=2[ABC]$ . Similarly, $[MNBA]=2[ADB]$ . Also note that $A$ $B,C,$ and D are among the vertices of P, so $\mathcal{P}$ contains quadrilateral $ADBC$ Hence $[MNPQ]=2[ADBC]\leq2[\mathcal{P}]=2$ $\square$

Example 106. Find all finite sets $S$ of points in the plane with the following property: for any three distinct points $A,B$ , and $C$ in $S,$ , there is a fourth point $D$ in S such that $\scriptstyle A,B,C,$ and $D$ are the vertices of a parallelogram (in some order).

(USA TST 2005)

Solution. We claim that for sets of 3 or more points, only the vertices of a parallelogram satisfy the condition. A set with fewer than 3 points satisfies the condition vacuously.

Assume there is a set S with 3 or more points that satisfies the condition. Note that no three points of $S$ can be collinear, since three collinear points could never be extended to a parallelogram. Take the triangle $ABC$ with vertices among the points of $S$ that has maximal area. For each vertex of ABC draw the parallel to the opposite side through it. These three lines form a triangle $DEF$ with $A$ the midpoint of side $EF$ $B$ the midpoint of side $DF$ and $C$ the midpoint of side $DE$

The first thing to notice is that the fact that ABC has maximal area implies that S is entirely contained in triangle DEF. To see this, suppose $X\in S$ were outside DEF. Then without loss off generality, X lies on the side of line DE opposite F. Since C is on line DE and AB is parallel to $DE,$ we see that X is farther from line AB than C is. Hence $[ABX]>[ABC]$ contradicting our choice of ABC.

The second thing to notice is that D, E, and $F$ are the three points which with A, B, and C can form the vertices of a parallelogram. Hence by the property of $S,$ one of these lies in $s.$ Assume without loss of generality that it is D. Since $[ABC]=[BCD]$ , triangle BCD also has maximal area. Thus we could repeat the argument of the last two paragraphs and find a second triangle containing S. Intersecting this triangle with $DEF$ , we conclude that S is entirely contained in the parallelogram ABDC.

Now if S is not just the vertices of a parallelogram, then it must contain a fifth point X. By symmetry, we may assume X lies inside triangle BCD. There must be a Y in S such that B, D, X, and Y (in some order) are vertices of a parallelogram. If the parallelogram is BX DY, then the midpoint of XY, which is also the midpoint of $BD,$ lies on line $DF$ . Hence Y lies on the opposite side of line $DF$ from X and hence is outside triangle DEF, contradicting our result above. If the parallelogram is either BDXY or BDYX, then XY is parallel to and congruent to BD and $AC.$ Hence Y cannot lie inside parallelogram ABDC, a contradiction. $\square$

Another important tool is the use of projections, as we can see from the following example.

Example 107. Inside a unit square several circles are placed, having the sum of their circumferences equal to 10. Prove that there exists a line which intersects at least four of the circles.

Solution. Let $O_{1},O_{2},\ldots,O_{n}$ be the centers of the circles. Consider the projections of each circle on the side AB of the square.

It is easy to see that each projection is given by a diameter of the circle parallel to the side AB. Let $P_{i}Q_{i}$ be the segments we have on the side AB. Then by the hypothesis we know that $\sum_{i=1}^{n}l(P_{i}Q_{i})={\frac{10}{\pi}}.$

If we assume that there do not exist four segments that intersect, this means that each point on the side AB is covered by at most three segments, thus $\sum_{i=1}^{n}l(P_{i}Q_{i})\leq3AB=3$ . This would mean that $\frac{10}{\pi}\leq3$ , and this gives us a contradiction.

![](images/12-Combinatorial Geometry/page_120_image_2.jpg)

Thus there must be four overlapping segments, and taking the perpendicular line to $AB$ at this intersection point would cut the four circles whose projections are the segments including it. $\square$

Next we move on to another fundamental concept in combinatorial geometry, namely the notion of convex hull for a set of points.

Example 108. If $A_{1},\ldots,A_{n},\:n\geq3$ , are points in the plane, with no three collinear, then there is a convex polygon $P$ whose vertices are some of the points $A_{i}$ and the rest of these points are inside $P,$ The polygon $P$ is called the convex hull of the points $A_{1},\ldots,A_{n}$

Proof. We will proceed by induction on n. For $n=3$ , it is obvious since the three points form the vertices of a triangle. Assume the statement is true for sets of n points and consider adding an $(n+1)-st$ point $A_{n+1}$ . Let $P$ be the convex hull of the $n$ points. If the $(n+1)-st$ point is inside $P,$ we are done, so assume it is outside $P.$ There is some closest point $X$ to $A_{n+1}$ on the boundary of $P.$ . (This is not completely obvious, but $x$ must be either a vertex of $P$ or the foot of the perpendicular from $A_{n+1}$ to a side of $P$ . This is only finitely many possibilities, hence one must be closest.) Consider the line é perpendicular to $XA_{n+1}$ at $A_{n+1}$ . The convex polygon $P$ cannot intersect l. If P met $\ell$ at $Y$ , then the segment $XY$ would be inside $P$ , and somewhere on the perpendicular from $A_{n+1}$ to XY would be a boundary point of $P$ closer to $A_{n+1}$ than $X_{i}$ a contradiction. Hence $P$ lies entirely in one of the half-planes determined by $\boldsymbol{l}.$

Look at the signed angles that the rays from $A_{n+1}$ through the vertices of $P$ make with the ray $A_{n+1}X$ . There will be some vertex B of that makes the $P$ smallest signed angle and some vertex $C$ of $P$ that makes the largest signed angle. Then $P$ lies entirely in the angle $\angle BA_{n+1}C.$ The line BC cuts $P$ into two convex polygons (since the cut only decreases interior angles). Let $B_{1}=B,B_{2},\ldots,B_{k}=C$ be the vertices of the one that lies on the opposite side of line BC from $A_{n+1}$ Then the polygon $\overline{{Q}}=A_{n+1}B_{1}B_{2}\cdots B_{k}$ is the desired convex hull. The interior angle at $A_{n+1}$ is less than 180 degrees since $B$ and $C$ are on the same side of $l.$ The angles at B and C are less than 180 degrees, because $B_{2}$ and $B_{k-1}$ are inside $\angle BA_{n+1}C$ At all the other vertices the interior angles are unchanged, so they are less than 180 degrees by the induction hypothesis. The interior of $Q$ contains the interior of triangle $A_{n+1}BC,$ which in turn contains the part of $P$ on the same side of $BC$ as $A_{n+1}$ . Hence $\boldsymbol{Q}$ contains $P$ and all the points $A_{1},\ldots,A_{n}$ which are not on the boundary of $\boldsymbol{Q}$ are in its interior.

One can also argue fairly easily that the convex hull is unique. A point $A_{k}$ is a vertex of the convex hull P if and only if there is a line through $A_{k}$ such that all the other vertices $A_{1},\ldots,A_{k-1},A_{k+1},\ldots,A_{n}$ lie on the same side of this line. 0

Example 109. There are 5 points in the plane with no three collinear. Prove that you can pick 4 points which are vertices of a convex quadrilateral

Solution. Consider the convex hull of the 5 points. We have two cases. If the convex hull is a pentagon or convex quadrilateral, then we are done. Thus we may assume the convex hull is a triangle. Let this triangle be ABC and let D and E be the points in its interior. Two of the vertices of $ABC$ are on the same side of the line $DE,$ without loss B and $c.$ Since segment DE lies inside $ABC,$ it cannot be crossed by line $BC,$ , hence $D$ and $E$ are on the same side of BC. Further assume without loss that $D$ is closer to side $AC$ than $E$ is. Then BCDE is of a convex quadrilateral. $\square$

Example 110. Find all integers $n>3$ for which there exist n distinct points $A_{1},...,A_{n}$ in the plane, no three collinear, and real numbers $r_{1},...,r_{n}$ such that for distinct $i,j,$ k the area of the triangle $A_{i}A_{j}A_{k}$ is $r_{i}+r_{j}+r_{k}$

(IMO 1995)

Solution. Note that if the statement is false for some k points, then it is false any number of points greater than k. It is easy to show that $n=3$ and $n=4$ work. For $n=4.$ , we have two pictures. If $A_{1}A_{2}A_{3}A_{4}$ is a convex quadrilateral then expressing the area by splitting along the diagonals we have

$$
r_{1}+r_{2}+r_{3}+r_{1}+r_{4}+r_{3}=r_{2}+r_{1}+r_{4}+r_{2}+r_{3}+r_{4}
$$

or

$$
r_{1}+r_{3}=r_{2}+r_{4}.
$$

Otherwise suppose $A_{4}$ is inside the triangle $A_{1}A_{2}A_{3}$ . Then expressing the area of $A_{1}A_{2}A_{3}$ in two ways, either dividing using $A_{4}$ or use the hypothesis we get

$$
r_{4}=-\cfrac{r_{1}+r_{2}+r_{3}}{3}.
$$

Now consider $n=5$ . We analyze the possibilities for the convex hull

• If it is a triangle, without loss of generality say $A_{1}A_{2}A_{3}$ , then the two points $A_{4}$ and $A_{S}$ are inside and by the above

$$
r_{4}=r_{5}=-\cfrac{r_{1}+r_{2}+r_{3}}{3}.
$$

But now $A_{5}$ is going to lie in one of the triangles $A_{1}A_{2}A_{4},\ A_{1}A_{3}A_{4}$ or $A_{2}A_{3}A_{4}$ . Using the side of the triangle and these two points we see that $\tau_{5}<\tau_{4}$ , unless the points coincide, which is a contradiction either way.

• If it is a quadrilateral say $A_{1}A_{2}A_{3}A_{4}$ , then looking at the 4 triangles formed by the intersection of the diagonals, we know $A_{5}$ has to lie in two of them. Thus $A_{5}$ must be in two triangles subtended by the same side of the quadrilateral and assume they are $A_{1}A_{2}A_{3}$ and $A_{1}A_{2}A_{4}$ . Then again using the partition of these triangles we have

$$
r_{5}=-\frac{r_{1}+r_{2}+r_{3}}{3}=-\frac{r_{1}+r_{2}+r_{4}}{3}
$$

so $r_{3}=r_{4}$ a

Using $r_{1}+r_{3}=r_{2}+r_{4}$ we obtain $r_{2}=r_{1}$ . Finally we can partition the quadrilateral using $A_{5}$ so

$$
4r_{5}+2(r_{1}+r_{2}+r_{3}+r_{4})=r_{1}+r_{3}+2(r_{2}+r_{4}).
$$

Thus $4r_{5}+r_{1}+r_{3}=0$ and looking at $3r_{5}+2r_{1}+r_{3}=0$ , we see that $r_{5}=r_{1}$

Then we see that $\left(A_{3}A_{4}A_{1}\right)=\left(A_{3}A_{4}A_{2}\right)=\left(A_{3}A_{4}A_{5}\right)$ , where (X) de notes the area of figure $x$ . It is an elementary fact that if they are on the same side of $A_{3}A_{4}$ it follows that $A_{1}A_{5}||A_{3}A_{4}$ and $A_{3}A_{4}||A_{2}A_{5}$ and we get the sought contradiction, we cannot draw two parallels from $A_{5}$ to $A_{3}A_{4}$ unless the point are collinear, but this is forbidden by the hypothesis.

• If we have a convex pentagon, $A_{1}A_{2}A_{3}A_{4}A_{5}$ , then using a vertex and the diagonals emerging from that vertex we can express the area of the pentagon in five different ways; namely

$$
3r_{1}+2(r_{3}+r_{4})+r_{2}+r_{5},3r_{2}+2(r_{4}+r_{5})+r_{1}+r_{3},
$$

$$
3r_{3}+2(r_{1}+r_{5})+r_{2}+r_{4},3r_{4}+2(r_{1}+r_{2})+r_{3}+r_{5}
$$

and

$$
3r_{5}+2(r_{2}+r_{3})+r_{1}+r_{4}.
$$

All of these have to be equal to each other and doing the algebra, we see that this forces $r_{1}=r_{2}=r_{3}=r_{4}=r_{5}$

Then again as above we get a contradiction,

$$
(A_{1}A_{2}A_{3})=(A_{1}A_{2}A_{4})=(A_{1}A_{2}A_{5}).
$$

Another useful result on convex sets is Helly's theorem.

Definition. A figure F is convex if for any two points A, B in $F,$ the segment AB is also contained in $F.$

Example 111. (Helly's theorem) Suppose we have n convex figures with $n>4$ in the plane, call them $F_{1},...,F_{n}$ such that $F_{i}\cap F_{j}\cap F_{k}\neq\emptyset$ for any $1\leq i<j<k\leq n$ . Then

$$
\bigcap_{i=1}^{n}F_{i}\neq\emptyset
$$

Proof. We proceed by induction on n. The base case is when $n=4.$ Let $A_{4}\in F_{1}\cap F_{2}\cap F_{3},A_{3}\in F_{1}\cap F_{2}\cap F_{4},A_{2}\in F_{1}\cap F_{3}\cap F_{4}$ and $A_{1}\in F_{2}\cap F_{3}\cap F_{4}$ be four points in the intersections. We have a few cases to analyze:

• If the four points are collinear. Then we can assume without loss of generality that the order on the line is $A_{1},A_{2},A_{3},A_{4}$ . Then note that $A_{1}$ and $A_{3}$ are points in $F_{2}$ and $F_{2}$ is convex so $A_{1}A_{3}\in F_{2}$ . Now $A_{2}$ is in the segment $A_{1}A_{3}$ so $A_{2}\in F_{2}$ . Thus $A_{2}$ is in the intersection of all the figures.

• If their convex hull is a triangle: Assume that $A_{4}$ lies inside the triangle $A_{1}A_{2}A_{3}$ . Because the three vertices $A_{1},A_{2},A_{3}$ belong in $F_{4}$ , it is an easy argument to see that whole triangle, with border and interior is contained in $F_{4}$ . Thus $A_{4}$ is this time in the intersection of all the figures.

• Finally if the convex hull is a convex quadrilateral, without loss of generality $A_{1}A_{2}A_{3}A_{4}$ . Consider the diagonal $A_{1}A_{3}$ and diagonal $A_{2}A_{4}$ . Their intersection point P is going to be in the intersection of all the convex figures.

This proves the $n=4$ case. Assume the statement true for $n>4.$ Then consider $n+1$ sets such that the intersection of any three is nonempty. Let $J_{i}=F_{i}\cap F_{n+1}$ for $1\leq i\leq n$ . The intersection of any three $J_{i}$ is nonempty because of the $n=4$ case. Therefore, the intersection of all the $J_{i}$ is nonempty but this is equal to the intersection of all the $F_{i}^{\prime}s$ with $1\leq i\leq n+1$ $\square$

Let us show an application of this theorem.

Example 112. Given n points in plane such that any three of them can be covered by a unit disk, prove that all n points can be covered by a unit disk.

Solution. Let us denote the points with $P_{1},P_{2},\ldots,P_{n}$ and let us construct for each $P_{i}$ the circle of radius 1 centered at it, call it $c_{i}$ . Our goal is to prove n

that $\bigcap C_{i}\neq\emptyset$ ; if we consider O in the intersection, then drawing the circle i=1

of radius 1 centered at it will cover all the points.

Thus since discs are convex figures, by the previous theorem it suffices to prove that any three discs intersect. Assume without loss of generality we are looking at the first three points, since the argument is the same for all pairs of points. We know that there is a circle of radius 1 covering them and call its center S. Then since $P_{1}S,P_{2}S,P_{3}S\leq1$ it follows that $S\in\mathcal{C}_{1}\cap\mathcal{C}_{2}\cap\mathcal{C}_{3}$ and we are done.

Finally we end with some diverse problems, which contain in their solutions useful and nice ideas.

Example 113. Let $n\geq3$ be a fixed natural number. Find all functions $f\colon\mathbb{R}^{2}\to\mathbb{R}$ such that for any $A_{1},...,A_{n}$ which are vertices of a regular $n-\sin$ we have

$$
f(A_{1})+f(A_{2})+...+f(A_{n})=0
$$

(Romania TST 1996)

Solution. We will show that the only possibility is that $f=0.$ Let $A$ be an arbitrary point. Consider a regular n-gon $AA_{1}A_{2}\ldots A_{n-1}.$ Let k be an integer, $0\leq k\leq n-1$ . A rotation with center A of angle $\frac{2k\pi}{n}$ sends the polygon $AA_{1}A_{2}\ldots A_{n-1}$ to $A_{k0}A_{k1}\ldots A_{k,n-1}$ , where $A_{k0}=A$ and $A_{ki}$ is the image of $A_{ij}$ for all $i=1,2,\ldots,n-1$

From the condition of the statement, we have

$$
\sum_{k=0}^{n-1}\sum_{i=0}^{n-1}f(A_{ki})=0.
$$

Observe that in the sum the number $f(A)$ appears n times, therefore

$$
nf(A)+\sum_{k=0}^{n-1}\sum_{i=1}^{n-1}f(A_{ki})=0.
$$

On the other hand, we have

$$
\sum_{k=0}^{n-1}\sum_{i=1}^{n-1}f(A_{ki})=\sum_{i=1}^{n-1}\sum_{k=0}^{n-1}f(A_{ki})=0,
$$

since the polygons $A_{0i}A_{1i}\ldots A_{n-1,i}$ are all regular n-gons (they are all centered at A and obtained by rotating around A the point $A_{0,i})$ . From the two equalities above we deduce $f(A)=0$ , hence f is the zero function. □

Example 114. (Erdos-Anning) For any natural number n there exists a set of n points not all of them collinear, such that the distance between any two is an integer. Prove also there is no infinite set with this property.

Solution. To construct such a set of n points, we will take equally spaced points around a circle. This has the advantage of giving fewer distinct distances. We will actually find points on the unit circle with center at the origin with the distances between them all rational numbers. We can then find the desired points by doing a high enough power homothety to clear the denominators.

We know that there exists an angle θ such that sin $(\theta)={\frac{3}{5}}$ and $\cos(\theta)={\frac{4}{5}}\cdot$ Now starting from the positive x-axis, we construct the point $P_{k}$ to have a center angle congruent to 2kθ modulo $2\pi$ (for big k this means we have to go around the circle). Now the distance between $P_{i}$ and $P_{j}$ is

$$
P_{i}P_{j}=2|\sin((i-j)\theta)|.
$$

It is easy to see that sin(kθ) is rational for any integer k. One way is from de Moivre's formula

$$
\cos(k\theta)+i\sin(k\theta)=\left({\frac{4+3i}{5}}\right)^{k}.
$$

Another way is to induct using the formula

$$
\sin((k+1)\theta)=2\cos(\theta)\sin(k\theta)-\sin((k-1)\theta).
$$

The only subtle point is that in our construction, since we go around the circle, points might overlap. This would make some of our distances equal to zero, so it can only happen if sin $(k\theta)=0$ for some k. However, if you take a little more care when proving sin $(k\theta)$ is rational, you can show more, namely that sin $\mathfrak{i}(k\theta)=\cfrac{m_{k}}{5^{k}},$ where $m_{k}$ is an integer not divisible by 5. Hence in particular, sin $(k\theta)\neq\tilde{0}.$

For the second statement, assume that such an infinite set exists, and pick two points A and B. By the triangle inequality for another point $P,$ we have that $|PA-PB|\leq AB$ . By the Pigeonhole Principle, there is a fixed integer k for which there exist infinite many with $P$ $PA-PB=k.$ . Consider the geometric locus of all such points $P,$ which forms a hyperbola, call it $\pi_{1}$ . Now restrict your attention to only the points on $\pi_{1}$ . This is again an infinite set. Thus, picking $C$ and $D$ on $\pi_{1}$ and using the same argument, we find a different hyperbola $\pi_{2}$ which contains infinitely many points from $\pi_{1}$ . But it is a well-known geometry fact, that distinct hyperbolas intersect in at most four points, and the set of intersections we found was infinite, and this gives us the desired contradiction. $\square$

Example 115. Prove that n points in the plane determine at most $cn^{2}{\sqrt{n}}$ right triangles, for some constant $c>0$

(Miklos-Schweitzer)

Solution. We shall denote by $f(n)$ the maximal number of right triangles for any configuration of n points in the plane. Our goal is to prove $f(n)\leq$ $\vec{n^{2}\sqrt{n}}$ , We have that the statement is trivial for $n=1,2,3,4,5.$ . Assuming the contrary and there would be a smallest n such that $f(n)>n^{2}{\sqrt{n}}.$

Let us take the points $P_{1},P_{2},\ldots,P_{n}$ on the plane that give the number $f(n)$ . We claim that there must be a straight line containing $2\sqrt{n}$ of the n points.

Consider all the possible ordered tuples $(P_{i},P_{j})$ and assign to each the the number of right triangles $P_{i}P_{j}P_{k}$ such that the right angles is in $P_{i}$ .This number is the number of points on the perpendicular line through $P_{i}$ to $P_{i}P_{j}$ The sum of these is twice the number of right triangles, namely bigger than $2n^{2}{\sqrt{n}}.$

On the other hand since the number of terms in the sum is at most the number $n(n-1)$ , one of the sumands has to contain at least $2{\sqrt{n}}$ terms and we are done.

Now let's eliminate the points on this straight line and analyze how many right triangles disappear. We have two groups:

• Triangles for which the right angled vertex is omitted. We have $\frac{n(n-1)}{2}$ choices for a hypotenuse of such a triangle and a segment can serve as a hypotenuse for for at most two right triangles of this type so the number of triangles we cut off is at most $n(n-1)<n^{2}$

• Triangles with right angled vertex lying off the line and one of the vertices lving on the line. In this case we have $\frac{n(n-1)}{2}$ choices for those vertices that are not required to lie on the $\overset{\cdot}{\underset{straight}{\operatorname{ straight }}}$ line, and we can choose at most two points on the critical line such that it forms a triangle of this type together with a fixed couple $P_{i}P_{j}$ so that the right angle is at or $P_{i}$ $P_{j}$ . Thus also for this subcase we have at most $n(n-1)<n^{2}$ triangles.

Thus the removal of the points on the straight line destroys at most $2n^{2}$ right triangles thus the remaining $n-2{\sqrt{n}}$ points span at least $n^{2}{\sqrt{n}}-2n^{2}$ right triangles. But now by the choice of n we must have that

$$
n^{2}{\sqrt{n}}-2n^{2}\leq(n-2{\sqrt{n}})^{2}{\sqrt{n-2{\sqrt{n}}}}
$$

and solving this inequality implies $n\leq4$ which is a contradiction