---
title: "Chapter 18 Solutions for Advanced Problems"
date: 2026-11-25
draft: true
toc: true
---

> 原书 PDF 第 203-244 页

Chapter 18

# Solutions for Advanced Problems

1. Determine the number of $8\times8$ matrices in which each entry is a 0 or a 1 and each row and each column contains an odd number of 1's.

Solution. We will build our matrix row by row. For a particular row of our matrix, we can choose either 0 or 1 for each of the first seven entries. The eigth entry, however, is determined by how many 1's appear amongst the first seven entries of the row: if there are already an odd number of 1's, the last element must be a $0;$ otherwise it will be a 1. Since there are 2 choices for each of the first 7 elements, there are $2^{7}$ ways to construct such a row. This process works for each of the first 7 rows, giving $(2^{7})^{7}=2^{49}$ ways. Now consider the final row. By similar logic to the final element of a row, this row is entirely predetermined since each element is the final element of a column. We can be assured that the final row will end up with an odd number of 1's by counting the parity of all $1^{\prime}s$ in the matrix. Explicitly, since we constructed the final row so that each column has an odd number of 1's, there must be an even number of $1^{3}g$ total in the matrix (the sum of eight odd numbers is even). There are an odd number of 1's in the first seven rows of the matrix (the sum of seven odd numbers is odd), thus there must be an odd number of 1's in the final row so that our overall count is even. Thus, there are $2^{19}$ matrices satisfying our given conditions. □

2. How many seven-digit integers have exactly three distinct digits?

Solution. First, let us count the number of strings of length 7 of the letters $\{X,Y,Z\}$ such that each letter is used at least once. This is an easy Inclusion-Exclusion count. There are ${{3}}^{7}$ strings of length $7,$ but this includes strings where one of the three letters is missing. For each letter, there are $2^{7}$ strings where that letter is missing, hence $3\cdot2^{7}$ total. If we just subtract this, then we will have subtracted off the 3 strings with just one letter twice. Hence the correct count is $3^{7}-3\cdot2^{7}+\overset{\sim}{3}$ Notice that this is closely related to the desired count. If we replace each of $X,Y,$ and $z$ with a distinct digit, then we will get a seven-digit string with exactly three distinct digits. There are two things we need to worry about. First, we do not want to allow leading zeroes so that we actually get a seven-digit integer, not just a string. Second, there is a symmetry in strings of the letters $X,Y,Z$ . For any such string, we can permute the letters to get another such string. For example, the number 1123132 is represented by XX ZYXYZ with $X=1,Y=3,Z=2$ and also by ZZYXZXY with $X=3,Y=2,Z=1$ We observe that since there are $3!=6$ permutations of the letters $X,Y,Z$ , we end up counting each string 6 times. Thus we divide our original string count by $f$ to fix our second problem. Now we assign numeric values to our letters. We can replace the first letter of our string with any digit other than $Zero_{\mathfrak{z}}$ giving us $9$ choices. The second letter to appear can be any digit except the first one (9 choices), and the third letter will be one of the remaining digits (8 choices). Overall, this gives us $9\cdot9\cdot8\cdot(3^{7}-3\cdot2^{7}+3)/6=19504\tilde{8}$ seven-digit integers with exactly three distinct digits. $\square$

3. An animal shelter has n cats and 3n dogs. Every cat hates exactly three dogs, and no two cats hate the same dog. Find a formula for the number of ways to assign each cat a dog kennel-mate that the cat doesn't hate.

Solution. This is a variation on derangements (seen in Example 34). Suppose for some k cats $(0\leq k\leq n)$ we know that those cats are assigned a dog that they hate. There are 3 ways for each of those $k$ cats to be assigned a dog they hate. For the remaining $n-k$ cats, there are $3n-k$ ways to assign a kennel-mate for the first cat, $3n-k-1$ ways to assign a kennel-mate to the next cat, down to $3n-k-(n-k)+1=2n+1$ ways to assign the final cat a kennel-mate. Note that the product of these terms gives $(3n-k)!/(2n)!$ . Then there are $3^{k}\cdot(3n-\bar{k})!/(2n)!$ ways to assign kennel-mates such that the chosen $k$ cats are unhappy with their partners. Since there are $(h)$ ways to choose a group of cats to annoy, by the Principle of Inclusion-Exclusion overall there are

$$
\sum_{k=0}^{n}(-1)^{k}\binom{n}{k}3^{k}\frac{(3n-k)!}{(2n)!}
$$

ways to assign kennel-mates such that no cat ends up disgruntled.

4. There are two distinguishable flagpoles, and there are 19 flags of which 10 are identical blue flags and 9 are identical green flags. Let N be the number of distinguishable arrangements using all of the flags in which each flagpole has at least one flag and no two green flags on either pole are adjacent. Find the remainder when N is divided by 1000.

(2008 AIME II)

Solution. We first line up our 10 blue flags. We add a red flag to symbolize the split in our two flagpoles; there are 11 spots between or to either side of the 10 blue flags, so there are 11 possibilities for where to place the red flag. Next we place our green flags such that there is at most one green flag in each gap between the red and blue flags. This ensures that each pair of green flags is separated by at least one blue flag or, in the case that the red flag separates a pair of green flags, that the green flags in question are on different poles. There are 12 spots to place the 9 green flags in, so there are $\binom{12}{9}=220$ ways to insert the green flags and thus a total of 11 · 220 = 2420 arrangements.

The result gives us a unique way to place the flags on the poles as follows: starting from the left we place flags from the bottom up onto the first pole. When we reach the red flag, we switch to loading the other pole. The only case we need to account for is the case where one pole has no flags on it; this occurs when the red flag is all the way to the left or all the way to the right of the other flags. There are 2 choices for which end the red flag is on, and ${\binom{11}{9}}=55$ arrangements of the remaining flags, so our final count of arrangements is N = 2420 – 2· 55 = 2310. Thus the remainder upon division by 1000 is 310. $\square$

5. Derive a closed form expression (without summations) for the number of lists of mn 1s and n Os that have k runs of 1s, where a run is a maximal consecutive string of identical values.

Solution. First, we split our m 1s into k runs. Each run must contain at least one 1, so we have m -k additional 1s to distribute. We can think of this as a stars and bars problem: we have m – k stars (representing 1s) and k - 1 bars (indicating breaks between the runs). There are (k-1) ways to arrange these.

Next, we place our Os. We use k - 1 0's to split up our k runs of 1s. The remaining n - k + 1 Os can be distributed in any of the k + 1 spaces between, before, or after the k runs. We can again think of a stars and bars situation where the Os are stars and we have k bars separating the possible spaces. This gives ${n+1\choose k}$ ways to place the Os relative to the 1s. Overall, this gives us ${\binom{m-1}{k-1}}{\binom{n+1}{k}}$ lists with k runs of 1s. $\square$

6. At a conference for superheroes and supervillains, 5 pairs of heroes and villains are giving a panel where they will sit in a row. Of course, if any superhero sits next to his or her archnemesis, complete chaos wil break out and ruin the convention. How many ways can you arrange the panelists so that the program proceeds smoothly?

Solution. We will use both complementary counting and the Principle of Inclusion-Exclusion to help us out here. First, we count the total number of ways we could arrange the 10 people, which is 10!. Next, we subtract off the number of ways for at least one of the hero/villain pairs to be seated together. There are ${\binom{5}{1}}=5$ ways to choose which pair sits together, 2 ways to choose which of the the pair sits to the left, and then 9! ways to arrange everyone (treating the pair as a single unit since they must be next to each other). This gives a total of ${5\choose1}\cdot2\cdot9!$ ways. However, we have overcounted the number of ways at least two pairs could be seated together so we must subtract off $(\frac{5}{2})\cdot2^{2}$ . 8! (there are $(5)$ ways to choose which two pairs are seated next to each other, 2 ways to arrange each pair, and 8! ways to seat everyone). Continuing this pattern, we end up with the result

$$
10!-\binom{5}{1}\cdot2\cdot9!+\binom{5}{2}\cdot2^2\cdot8!-\binom{5}{3}\cdot2^3\cdot7!+\binom{5}{4}\cdot2^4\cdot6!-\binom{5}{5}\cdot2^5\cdot5!
$$

7. Consider 3 sets $X,Y,Z$ with $|X|=n,|Y|=m,|Z|=r,$ and $Z\subset Y$ Denote by $s_{m,n,r}$ the number of functions $f:X\to Y$ for which $z\subseteq$ $f(X)$ . Prove that:

$$
s_{m,n,r}=m^{n}-{\binom{r}{1}}(m-1)^{n}+{\binom{r}{2}}(m-2)^{n}-\cdots+(-1)^{r}(m-r)^{n}.
$$

Solution. We use complementary counting and the Principle of Inclusion-Exclusion to obtain $s_{m,n,r}$ . We know that in total, there are $m^{n}$ functions $f:X\to Y$ . If $Z\not\subseteq f({X})$ , then there must be some element $z\in Z$ such that there is no $x\in X$ with $f(x)=z$ Consider a subset $S$ containing k elements of $Z,$ . The number of functions such that no element of $S$ is in $f(X)$ is $(m-k)^{n}$ since there are $m-k$ remaining elements of $Y$ for each element of $x$ to be mapped to. There are $(k)$ subsets of $z$ of size $k,$ so by the Principle of Inclusion-Exclusion we have

$$
\begin{align*}s_{m,n,r}=\sum_{k=0}^{r}(-1)^k\binom{r}{k}(m-k)^n\quad\\=m^n-\binom{r}{1}(m-1)^n+\binom{r}{2}(m-2)^n-\cdots+(-1)^r(m-r)^n.\end{align*}
$$

8. A collection of letters consists of $n\mathrm{~X^{i}s~}$ and $rYs$ . Find the number of different words (sequences) that can be formed from the $Xs$ and $Ys$ if each sequence must contain n X's (and not necessarily all $Y^{\prime}s)$

Solution. This is a stars and bars type of problem only we have $Xs$ instead of bars and $Ys$ instead of stars. We add an extra X and arrange the $n{+}1X^{\mathfrak{s}}\mathrm{ s }$ and $rY^{j}s$ . Our sequence will consist of everything appearing before the $n{+}1$ st $X;$ note that every sequence obtained this way is unique. This process ensures we use all $nX^{\mathfrak{z}}s,$ but any $Y_{S}$ after the $(n+1)-\mathrm{ st }X$ are discarded, so we do not necessarily have to use them all. We have $n+r+1$ characters in all and must choose $r$ slots for the $Y^{j}s_{i}^{j}$ thus there are ${\binom{n+r+1}{r}}$ such sequences. $\square$

9. Define an ordered triple $(A,B,C)$ of sets to be minimally intersecting if $|A\cap B|=|B\cap C|=|{{C}}\cap A|=1$ and $A\cap B\cap C=\varnothing$ . For example, $(\{1,2\},\{2,3\},\{1,3,{4}\})$ is a minimally intersecting triple. Find the number of minimally intersecting ordered triples of sets for which each set is a subset of $\{1,2,3,4,5,6,7\}$

(variation of 2010 AIME I # 7)

Solution. We first choose the elements that will be in $A\cap B,B\cap C,$ and $A\cap C$ respectively. Since there are $7$ elements in our set, we have $\mathsf{T}$ choices for the element in $A\cap B,6$ choices for the element in $B\cap C,$ and 5 choices for the element in $A\cap C.$ , Now we have met our quota that $|A\cap B|=|B\cap C|=|C\cap A|=1$ and we have not violated the condition that $A\cap B\cap C=\varnothing$ . For each remaining element, we have 4 choices since none of these elements can appear in multiple sets: either the element appears in one of the three sets $A,B,C$ or it appears in none of them. Since there are $4$ remaining elements, we have $7\cdot6\cdot5\cdot4^{4}=53760$ ordered triples of minimally intersecting sets. $\square$

10. A palindrome on the alphabet $\{H,T\}$ is a sequence of $H^{\prime}s$ and $T^{y}s$ which reads the same from left to right as from right to left. Thus,

HTH, HTTH, HTHTH, and HTHHTH are palindromes of lengths $3,4,5,$ and 6 respectively. Let $P(n)$ denote the number of palindromes of length n on $\{H,T\}$ . For how many values of n is $1000<P(n)<10000?$

Solution. We'll determine a general form for $P(n)$ for two different cases: the case where n is even and the case where n is odd. If n is even, then we have 2 choices for each of the first $n/2$ entries of our sequence. The latter $n/2$ entries will then be assigned in such a way that the resulting sequence is a palindrome $(i.e.,$ so that the kth element matches the $(n-k+1)-st$ element for $k=n/2+1\mathrm{ to }n)$ Thus there are $2^{n/2}$ palindromes of length n for n even. Similarly if n is odd we can assign the frst $(n+1)/2$ characters as either H or $T,$ , but the remaining characters are then determined by the fact we must have a palindrome. This gives a total of $2^{(n+1)/2}$ palindromes of length n when n is odd.

Our goal is to determine when 1000 $<P(n)<10000.$ Since we have determined $P(n)$ is always a power of 2, we look for the smallest power of 2 greater than 1000 and the largest power of 2 less than 10000. We have $[1024\;=\;2^{10}$ so the smallest n for which $P(n)\;>\;1000$ is $10\Leftarrow$ $(n+1)/2$ or $n=19$ . We also have $8192=2^{13}$ so the largest n for which $P(n)<10000$ is $13=n/2$ or $n=26$ . Thus $1000<P(n)<10000$ for $19\leq n\leq26$ . We can conclude that there are 8 values of n such that $1000<P(n)<10000$ $\square$

11. How many nonnegative integral solutions does the equation $n_{1}+n_{2}+$ $\cdots+n_{k}\leq m$ have?

Solution. We would like to find a clever way to turn the inequality into an equality so that we can take advantage of what we already know. To do so, we add a slack variable s and change our inequality to the equation $n_{1}+n_{2}+\cdots+n_{k}+s=m$ where $n_{1},\ldots,n_{k}$ and s are all nonnegative integers. Note that with s being a nonnegative integer, we now cover all the possible values $n_{1}+n_{2}+\cdots+n_{k}$ could equal from 0 up to m. As discussed in Example 21, the number of solutions to such an equation is ${\binom{m+k}{m}}$ since we have $k+1$ variables and m units. $\square$

12. How many nonnegative integer solutions are there to $x+y+z=30$ such that none of $x,y,z$ is divisible by 3?

Solution. Notice that in order for the sum of $x,y,$ and z to be 30 (a multiple of 3) with none of $x,y,z$ being a multiple of 3, all three numbers must have the same remainder upon division by 3. We will look at two cases: when the remainder of each number is 1 and when the remainder of each number is 2. If $x,y,z$ all have remainder 1 upon division by 3, we can write $x=3a+1,y=3b+1,z=3c+1$ . This gives us

$$
x+y+z=3a+1+3b+1+3c+1=3(a+b+c)+3=30
$$

which simplifies to $3(a+b+c)=27$ and then $a+b+c=9$ where $a,b,c$ are nonnegative integers. We've seen how to solve this type of problem before in Example 21 using stars and bars to get a result of $\binom{11}{2}$ . Simliarly, if $x,y,z$ all have remainder 2 upon division by $3,$ we can write $x=3a+2,y=3b+2,z=3c+2.$ . This gives us $a+b+c=8$ after simplifying, which has $\binom{10}{2}$ solutions in nonnegative integers. Thus, overall, there are ${11\choose2}+{10\choose2}=100$ nonnegative integer solutions to $x+y+z=30$ such that none of $x,y,z$ is divisible by 3. $\square$

13. Find the number of triples $(a,b,c)$ of positive integers such that each positive integer is a number from 1 to 9 and the product abc is divisible by 10.

Solution. In order for abc to be divisible by 10, at least one of $a,b,c$ must be even and at least one must be divisible by 5. Since all three are integers from 1 to 9 this implies one of them must be exactly 5. We will use complementary counting along with the Principle of Inclusion-Exclusion here. First, we will count all possible ordered triples with no restrictions. Next, we will subtract off the triples with no 5 and the triples with no even numbers. At that point, however, we will have subtracted off those triples that have no even numbers and no 5 twice so we must add these back.

There are 9 choices for each of $a,b,c$ so there are $9^{3}$ total triples with no restrictions. If there are no ${5^{\circ}s}$ amongst the three numbers, there are only 8 choices remaining for each, so there are $8^{3}$ triples that contain no $5^{i}g$ . If we do not allow even numbers, there are only 5 possible choices for each number $(1,3,5,7,9)$ , so there are $5^{3}$ triples containing no even numbers. Lastly, if we exclude both even numbers and 5, there are 4 choices remaining for each number (1,3,7,9) and thus $4^{3}$ triples. This gives us as our final answer

$$
9^{3}-8^{3}-5^{3}+4^{3}=156
$$

ordered triples such that abc is divisible by 10.

14. Find the number of ways of arranging the numbers $1,2,\ldots,8$ into three non-empty sets. For example, $\{1,3,6,7\},\{2,5\}$ , and $\{4,8\}$ is one arrangement. The order of the sets does not matter.

Solution. First, suppose the order of the sets does matter. In this case, we have 3 choices for which set to put each of the 8 numbers in, so there are $3^{8}$ arrangements of the numbers into three sets. However, this does not exclude the possibility that one or more of the sets are empty. If at least one of the sets is empty, there are $\binom{3}{1}=3$ ways to choose which set must be empty and then 2 choices for each number which set to assign it to for a total of $3\cdot2^{8}$ . However, we have now undercounted the case where two of the sets are empty. There are 3 ways for this to happen (we simply choose which set is nonempty). Finally, we adjust our count to ensure that order of the sets do not matter. There are 3! ways to permute the three non-empty sets; since we do not care about order we will divide our result by 3!. This gives us

$$
\frac{3^{8}-3\cdot2^{8}+3}{3!}=966
$$

valid arrangements of the numbers $1,2,\ldots,8$ into three non-empty sets such that the order of the sets does not matter. $\square$

15. Let $S_{1}$ and $S_{2}$ represent two binary strings of length $n,$ The Hamming distance between $S_{1}$ and $S_{2}$ , denoted by $\mathcal{H}(S_{1},S_{2})$ , is the number of positions in which $S_{1}$ and $S_{2}$ differ. For example, $\mathcal{H}(001011,101001)=2$ Given positive integers n and k with $k\leq n.$ , count the number of ordered pairs $(S_{1},S_{2})$ of two binary strings $S_{1}$ and $S_{2}$ , each of length $n,$ such that $\mathcal{H}(S_{1},S_{2})=k$

Solution. First we construct $S_{1}$ . We have two choices for each of the n positions of $S_{1}$ (either 0 or 1) so there are $2^{n}$ ways to construct $S_{1}$ . Next, we must choose which k positions of $S_{2}$ will differ from $S_{1}$ . There are $(n)$ ways to select which positions will differ; once we have selected these positions $S_{2}$ is completely determined. Thus, there are ${\binom{n}{k}}2^{n}$ ordered pairs of binary strings with Hamming distance k. $\square$

16. How many 15-letter arrangements of 5 A's, 5 B's, and 5 ${C^{\flat}S}$ have no A's in the first 5 letters, no $B$'s in the next 5 letters, and no ${C^{\mathfrak{g}}}g$ in the last 5 letters?

## $(\mathrm{ variation on 2003 AMC 12A })$

Solution. Suppose we use k ${B^{\prime}s}$ in the first 5 letters (where $0\leq k\leq5)$ Then we use $5-kC{\hat{s}}$ in the first 5 letters. There are ${\binom{5}{k}}$ ways to choose which slots contain $B^{\dagger}S_{\mathfrak{p}}^{\circ}$ once we have picked spaces for the $B^{y}S,$ the remainder must be filled with ${C^{\flat}S}$ . The remaining k ${C^{\prime}s}$ must be used in the second group of 5 letters along with $5-kA^{\mathrm{{i}}}s$ , so again we have $(\frac{5}{k})$ ways to arrange these letters. Lastly there are k A's and $5-k$ B's in the last 5 letters and thus $(\frac{5}{k})$ ways to arrange the letters. Overall this gives us

$$
\sum_{k=0}^{k}{\binom{5}{k}}^{3}=2252{\mathrm{ arrangements }}.
$$

17. Consider numbers such that all digits of the number are different, the first digit is not zero, and the sum of the digits is 36. There are $N\times7!$ such numbers. What is the value of N?

Solution. The sum of all the digits 0,1,...,9 is 45, so we must not use some group of digits whose sum is 9. We'll look at a few different cases based on how many digits we do not use. If we omit the digit 9, there are 9! ways to arrange the digits 0, 1, 2, ... , 8. If zero ends up as the first digit, we remove it to obtain a number with digit sum 36 that does not contain 0 or 9.

Another possibility is that we could leave out a pair of nonzero digits summing to 9. There are 4 such pairs (1 and 8, 2 and 7, 3 and 6, and 4 and 5). For each pair, there are 8! ways to arrange the remaining 8 digits; again if zero is the first digit, we remove it to end up with another valid number.

Lastly, there is the possibility we leave out a triple of nonzero digits summing to 9. There are 3 such triples ({1, 2, 6}, {1, 3, 5}, {2, 3, 4}). For each triple, we have 7! ways to arrange the remaining 7 digits (removing zero if it is the first digit). We cannot remove four or more nonzero digits and still obtain a digit sum of 36 since $1+2+3+4=10$ and these are the smallest digits we could possibly remove. Thus overall we have $9!+4\cdot8!+3\cdot7!=\left(9\cdot8+4\cdot8+3\right)\cdot7!=107\cdot7!$ possible numbers so $N=107.$ $\square$

18. In a sequence of coin tosses one can keep a record of instances in which a tail is immediately followed by a head, a head is immediately followed by a head, etc. We denote these by TH, HH, etc. For example, in the sequence HHTTHHHHTHHTTTT of 15 coin tosses we observe that there are five HH, three HT, two TH, and four TT subsequences. How many different sequences of 15 coin tosses will contain exactly two HH, three HT, four TH, and five TT subsequences?

(1986 AIME)

Solution. We first find a general structure for our sequence by focusing on the transitions from tails to heads and vice versa. Since we have three

HT and four $TH$ , our sequence must take the form $T_{1}H_{1}T_{2}H_{2}T_{3}H_{3}T_{4}H_{4}$ where each $T_{i}$ represents a string of tails (containing at least one tails) and $H_{i}$ represents a string of heads (containing at least one heads). Since each string must contain at least one heads/tails, we must add two additional $H^{\mathfrak{z}}s$ to some combination of the $H_{i}$ and five $T^{\flat}s$ to some combination of the $T_{i}$ to obtain two HH and five $TT$ . We know distributing two identical objects among four groups can be done in $(\frac{5}{2})=10$ ways and distributing five identical objects among four groups can be done in $(\frac{8}{5})=56$ ways, so there are $10\cdot56=560$ total sequences with the given set of subsequences. $\square$

19. The expression $(x+y+z)^{2006}+(x-y-z)^{2006}$ is simplified by expanding it and combining like terms. How many terms are in the simplified expression?

(2006 AMC 12A)

Solution. By the multinomial theorem we have

$$
\begin{align*}&\left(x+y+z\right)^{2006}+\left(x-y-z\right)^{2006}\\=&\sum_{a+b+c=2006}\binom{2006}{a,b,c}x^ay^bz^c+\sum_{a+b+c=2006}\binom{2006}{a,b,c}x^a(-y)^b(-z)^c\\=&\sum_{a+b+c=2006}\left(1+(-1)^{b+c}\right)\binom{2006}{a,b,c}x^ay^bz^c.\end{align*}
$$

The number of terms is the number of ordered triples of nonnegative integers $(a,b,c)$ such that $a+b+c=2006$ and $b+c$ is even (in which case $(-1)^{b+c}=1$ and we have a nonzero coefficient). In order for $b+c$ to be even, a must be even. For a particular $a=2k$ , we have $2006-2k+1$ terms (since b can range from 0 to $2006\rightharpoonup2k)$ Thus our total number of terms is

$$
\begin{aligned}&\sum_{k=0}^{1003}(2006-2k+1)=1004\cdot2007-2\sum_{k=0}^{1003}k\\ &=1004\cdot2007-2\frac{1004\cdot1003}{2}=1004^{2}=1008016.\\ \end{aligned}
$$

20. The polynomial $1-x+x^{2}-x^{3}+\cdots+x^{16}-x^{17}$ may be written in the form $a_{0}+a_{1}y+a_{2}y^{2}+\cdots+a_{16}y^{16}+a_{17}y^{17}$ , where $y=x+1$ and the $a_{i}^{j}s$ are constants. Find the value of $a_{2}$

(1986 AIME)

Solution. Since $y=x+1$ , we know $x=y-1$ . Substituting this into our polynomial, we have

$$
\begin{aligned}&1-x+x^{2}-x^{3}+\cdots+x^{16}-x^{17}\\ &\\=1-(y-1)+(y-1)^{2}-(y-1)^{3}+\cdots+(y-1)^{16}-(y-1)^{17}.\\ \end{aligned}
$$

By the binomial theorem, we know that the coefficient of $y^{2}$ in $(y-1)^{n}$ is $\left[(-1)^{n-2}{\binom{n}{2}}\right.$ , so the sum of the coefficients taken from above is

$$
{\binom{2}{2}}+{\binom{3}{2}}+\cdots+{\binom{16}{2}}+{\binom{17}{2}}.
$$

By the Hockey Stick identity, this is simply ${\binom{18}{3}}=816.$ ,so $a_{2}=816.$ Alternatively, we could observe that

$$
1-x+x^{2}-x^{3}+\cdots+x^{16}-x^{17}={\frac{1-x^{18}}{1+x}}={\frac{1-(y-1)^{18}}{y}}
$$

and thus the coefficient ${a_{2}}$ of $y^{2}$ is the coefficient of $y^{3}$ in $1-(y-1)^{18}$ Applying the binomial theorem gives us

$$
a_{2}=-(-1)^{15}\binom{18}{3}=816.
$$

21. Let $s$ be a set containing n elements. Prove that

$$
\sum_{A\subseteq S}\sum_{B\subseteq S}|A\cap B|=n\cdot4^{n-1}.
$$

Solution. We offer a combinatorial proof. We will count the sum of the size of the intersection of two sets over all ordered pairs of subsets of S.

Answer 1: This is exactly what the left hand side counts. $|A\cap B|$ gives us the size of the intersection of A and $B,$ and we allow A and B to range over all possible subsets of S.

Answer 2: Consider a particular element $x\in S$ . We will determine how many times x is counted in the summation. The element x contributes 1 to $|A\cap B|$ when both A and B contain x. Thus we need to count how many ordered pairs of subsets $(A,B)$ there are such that both A and B contain x. For each of the $n-1$ elements of $S$ other than $x_{i}$ we have 4 options: the element is in A but not $B,$ , the element is in B but not $A,$ the element is in neither A nor $B,$ or the element is in both A and B. Thus there are $4^{n-1}$ ordered pairs of subsets $(A,B)$ such that both

A and B contain x. Since this holds true for any $x\in S$ and $|S|=n,$ the total sum is $n\cdot4^{n-1}$

Since our two expressions count the same thing, they must be equal Thus we have

$$
\sum_{A\subseteq S}\sum_{B\subseteq S}|A\cap B|=n\cdot4^{n-1}
$$

as desired.

22. Show that any odd number not divisible by 5 must divide some number of the form 10101...01, an alternating string of 1's and 0's. For example, 13 divides 10101, 17 divides 101010101010101, 9 and 19 divide 10101010101010101.

Solution. Let n be an odd number not divisible by 5. Consider the first $n+1$ numbers of the given form:

$$
1,101,10101,1010101,\ldots,\underbrace{1010\cdots101}_{2n+1\mathrm{ \scriptsize digits }}
$$

There are n possible remainders upon division by n and we have n + 1 numbers, so by the Pigeonhole Principle at least two of our numbers have the same remainder. Suppose these numbers are

$$
\underbrace{1010\cdots101}_{2i+1\mathrm{ \scriptsize digits }}\qquad\mathrm{ and }\qquad\underbrace{1010\cdots101}_{2j+1\mathrm{ \scriptsize digits }}\qquad\mathrm{ with }i>j
$$

When we take the difference of our two numbers, we obtain a number divisible by n. We have

$$
\underbrace{1010\cdots101}_{2i+1{\mathrm{ digits }}}-\underbrace{1010\cdots101}_{2j+1{\mathrm{ digits }}}=\underbrace{1010\cdots101}_{2i-2j-1{\mathrm{ digits }}}\underbrace{00\cdots0}_{2j+2{\mathrm{ digits }}}=\underbrace{1010\cdots101}_{2i-2j-1{\mathrm{ digits }}}\cdot10^{2j+2}.
$$

Since we know n is odd and not divisible by 5, n shares no common factors with $10^{2j+2}$ . Thus, n must divide 1010...101, which is of the 2i—2i—1 digits

desired form. Thus every odd number not divisible by 5 divides some number of the form 10101...01. $\square$

23. Show that for every 16-digit number there is a string of one or more consecutive digits such that the product of these digits is a perfect square.

(1991 Japan Mathematical Olympiad)

Solution. Suppose the kth digit of our 16-digit number is $n_{k}$ (for $1\leq$ $k\leq16)$ . Define $N_{k}={\mathit{n}}_{1}\cdot{\mathit{n}}_{2}\cdot{\mathit{n}}_{3}\cdots{\mathit{n}}_{k}$ (for $0\leq k\leq16)$ . So $N_{0}=1$ $N_{1}=n_{1},N_{2}=n_{1}\cdot n_{2},N_{3}=n_{1}\cdot n_{2}\cdot n_{3}$ , and so on. Note that each $N_{k}$ is a product of consecutive digits of our 16-digit number.

Next, notice that because each $n_{k}$ is a digit, the prime factorizations of the $N_{h_{k}^{*}}$ are of the form $2^{\alpha_{1}}3^{\alpha_{2}}5^{\alpha_{3}}7^{\alpha_{4}}$ with $\alpha_{i}\geq0$ . There are $2^{4}=16$ different parity distributions for the 17 $N_{k}$ so by the Pigeonhole Principle, at least two of these have the same parity distribution. Suppose these are $N_{i}$ and $N_{j}$ with $i<j$ . Then

$$
\frac{N_{j}}{N_{i}}=\frac{n_{1}\cdot n_{2}\cdots n_{j}}{n_{1}\cdots n_{i}}=n_{i+1}\cdot n_{i+2}\cdots n_{j}
$$

gives us a perfect square since dividing $N_{j}$ by $N_{i}$ results in us subtracting exponents of the same parity, resulting in all even exponents. Since this is in turn a product of consecutive digits of our original 16-digit number, we have proven the existence of a string of one or more consecutive digits such that the product of these digits is a perfect square. $\square$

24. 10 integers are chosen from 1 to 100. Prove that we can find 2 disjoint, non-empty subsets of the chosen integers such that the 2 subsets give the same sum of elements.

Solution. Consider a set S consisting of 10 integers from 1 to 100. We know that there are $2^{10}-1=1023$ non-empty subsets of $S,$ and we also know that the sum of the elements of S is at most $\sum_{i=91}^{100}i=955$ Note that any subset of S will have a sum of elements less than or equal to the element sum of S itself. By the Pigeonhole Principle since we have 1023 non-empty subsets of $S$ and less that 955 possible element sums for these subsets, there must exist at least two subsets (say $S_{1}$ and $S_{2})$ of S with the same sum of elements. If $S_{1}$ and $S_{2}$ are disjoint, we are done. Otherwise, $S_{1}\setminus(S_{1}\cap S_{2})$ and $\overline{{S_{2}}}\setminus(S_{1}\cap S_{2})$ will be disjoint, and since we are removing identical elements from each they will also have the same sum of their elements. Thus, for any set of 10 integers chosen from 1 to 100, we can find 2 disjoint, non-empty subsets of the chosen integers such that the 2 subsets give the same sum of elements, as desired. $\square$

25. Every point in a plane is either red, green, or blue. Prove that there exists a rectangle in the plane such that all of its vertices are the same color.

(USAMTS Year 18)

Solution. We will focus on the set of points in the plane $(x,y)$ such that x and y are integers, $1\leq x\leq4,$ and $1\leq y\leq82$ . We will refer to the four points in our set with the same y value as a “row." The number of ways to color a particular row with red, green, or blue is $3^{4}=81$ . Since our set has 82 rows in total, by the Pigeonhole Principle there exist two rows that are colored identically. Pick two such rows. Since there are 4 points in each row and 3 colors, by the Pigeonhole Principle some color appears at least twice in our chosen rows. Taking two points of the same color from one of our rows and the two points in the corresponding spots in our other row gives us a rectangle in the plane with all vertices the same color. $\square$

26. Jenny starts with a pile of n stones, where $n\geq2$ is a positive integer. At each step, she takes a pile of stones and splits it into two smaller piles. If the two new piles have a stones and b stones, then she writes the product ab on a blackboard. She keeps repeating these steps, until each pile has exactly one stone. Prove that no matter how Jenny splits the stones, the sum of the numbers on the blackboard at the end is always the same.

(For example, if Jenny starts with a pile of 12 stones, she can split it into a pile of 5 stones and a pile of 7 stones, and writes the number $5\cdot7=35$ on the blackboard. She can then split the pile of 5 stones into a pile of 2 stones and a pile of 3 stones, and writes the number $2\cdot3=6$ on the blackboard.)

Solution. We first look at the results for some small n.

$(n=2)$ If we start with a pile of 2 stones, the only possible way to split it is into two piles of 1 stone each. We write the number 1 . 1 = 1 on the board, and this is our final sum.

$(n=3)$ Starting with a pile of 3 stones, we must split into a pile of 2 stones and a pile of 1 stone. We write $2\cdot1=2$ on the board. Then we split the pile of 2 into two piles with one stone each and write $1\cdot1=1$ on the board to give us a total sum of $2+1=3$

$(n=4)$ We have two possible ways to split a pile of 4 stones. Though the problem statement implies that either way our sum should come out the same, we will check both possibilities to confirm this is the case.

We could split the pile of 4 into two piles of 2. Then we would split each of these in turn into two piles of 1. Our final sum will be $2\cdot2+1\cdot1+1\cdot1=6.$

Alternatively, we could split the pile into one of 3 stones and one with 1 stone. The 3 stones pile must then be split as we saw before in the $n=3$ case, so our sum is $3\cdot1+2\cdot1+1\cdot1=6$ , which matches with our other split pattern.

$(n=5)$ The sum when we start with a pile of 5 stones will end up being 10 (you may want to try some possible splits to convince yourself this is the case).

So far our sums are 1,3, 6, and 10. We notice that these are triangular numbers, so we conjecture that for a pile of n stones, our final sum will be $\frac{n(n-1)}{2}$ . Now we need to prove that this is in fact the case no matter how we split the pile. We will do this by strong induction on n.

Base Case: We have already verified our formula holds for $n=2$ above. Induction Hypothesis: Suppose that for any pile of n stones with $2\leq$ $n\leq k$ , our final sum is $\frac{n(n-1)}{2}$ no matter how we split our piles.

Inductive Step: Consider a pile of $k+1$ stones. We must make some first split into two piles - say these piles have a and b stones respectively (with $a+b=k+1,1\leq a,b\leq k)$ . This contributes $a\cdot b$ to our final sum.

Next we need to split the pile of a stones into piles of 1 stone each. Since $1\leq a\leq k.$ , we can apply our strong induction hypothesis and know that splitting this pile will contribute $\frac{a(a-1)}{2}$ to our final sum. Similarly dividing up the pile of b stones will add $\frac{\frac{b(b-1)}{2}}{2}$ to our sum. Thus overall we have

$$
\begin{aligned}ab+\frac{a(a-1)+b(b-1)}{2}&=\frac{a^{2}+b^{2}+2ab-a-b}{2}\\&=\frac{(a+b-1)(a+b)}{2}=\frac{(k+1)k}{2}.\end{aligned}
$$

as desired. By the principle of mathematical induction, this concludes our proof. $\square$

27. Prove that $\chi(T;k)=k(k-1)^{n-1}$ for all trees $T$ on n vertices.

Solution. We proceed by induction on n.

Base Case: $(n=1)$ We have a single vertex, and we can use any of the k colors, giving us k ways to color this tree. This agrees with $k(k-1)^{0}$ 7 so our base case holds.

Induction Hypothesis: Suppose that for some $m\geq1$ we have

$$
\chi(T;k)=k(k-1)^{m-1}
$$

for all trees $T$ on m vertices.

Inductive Step: Consider a tree $T$ on $n=m{+}1$ vertices. Since $m{+}1\geq2,$ we know by Example 83 that $T$ has at least two leaves. Suppose one leaf is l. We also know by Example 84 that $T-\ell$ is a tree on m vertices. By our induction hypothesis, the number of ways to color $T-\ell$ with k colors is $k(k-1)^{m-1}$ . Now we must assign a color to $\ell.$ Since l is a leaf, it has exactly one neighbor; $\ell$ may not have the same color as its neighbor, but it can have any of the other $k-1$ colors. Thus, by the Product Rule we have

$$
\chi(T;k)=(k-1)\chi(T-\ell;k)=k(k-1)^{m}
$$

as desired. By the principle of mathematical induction, this concludes our proof. $\square$

28. Show that every graph on n vertices with at least n edges contains a cycle.

Solution. Let $G=(V,E)$ be a graph on n vertices with at least n edges. Suppose G has k-components, which we label $H_{1},\ldots,H_{k}$ , such that $H_{i}$ contains $n_{i}$ vertices. Then we must have $\sum_{i=1}^{k}n_{i}=n.$ We claim there exists some component $H_{j}$ with at least $n_{j}$ edges. If this were not the case, each component $H_{i}$ must contain fewer than $n_{i}$ edges, implying the total number of edges in our graph is $|E|<\sum_{i=1}^{k}n_{i}=n.$ , a contradiction. Thus there must exist some connected component $H_{j}$ with at least $n_{j}$ edges. We claim that this component $H_{j}$ contains a cycle. We know by Example 85 that if a graph on n vertices is a tree, then it must have exactly $n-1$ edges. Since $H_{j}$ has $n_{j}$ vertices and at least $n_{j}$ edges, this implies it cannot be a tree. The definition of a tree is a graph that is connected and acyclic; since $H_{j}$ is by construction connected, this means our other requirement must be violated, that is $H_{j}$ is not acyclic. This implies $H_{j}$ , and thus the whole graph $G,$ contains a cycle. $\square$

29. Let $p>2$ be a prime number.

Find the number of subsets of $\{1,2,\ldots,p-1\}$ with sum divisible by $p,$

(Bulgaria, 2006)

Solution. We consider the generating function

$$
\prod_{j=1}^{p-1}(1+X^{j})=\sum_{A\subseteq\{1,2,\ldots,p-1\}}X^{\sigma(A)}.
$$

where by $\sigma(A)$ we denote the sum of the elements of A and by definition if we have the empty we take the sum to be zero. Now if we take $X=\omega$ a primitive $p-th$ root of unity and we denote by ${a_{i}}$ the number of sets A such that $\sigma(A)\equiv i$ (mod $p)$ for $i=0,1,\ldots,p-1$ we get that

$$
\prod_{j=1}^{p-1}(1+\omega^{j})=a_{0}+a_{1}\omega+\ldots+a_{p-1}\omega^{p-1}.
$$

Now $\omega^{j}$ for $j=1,2,\ldots,p-1$ are roots of the polynomial

$$
X^{p-1}+X^{p-2}+\ldots+X+1={\frac{X^{p}-1}{X-1}}=\prod_{j=1}^{p-1}(X-\omega^{j}).
$$

Plug in $X=-1$ to get $\prod_{j=1}^{p-1}(1+\omega^{j})=1.$ . Finally by what we argued in the lecture, Example 125, we can conclude that $a_{0}-1=a_{1}=a_{2}=\ldots=$ $a_{p-1}$ so that means $(p-1)(a_{0}-1)+a_{0}=2^{p-1}$ thus

$$
a_{0}={\frac{2^{p-1}+p-1}{p}}.
$$

30. A deck of 32 cards has 2 different jokers each of which is numbered 0. There are 10 red cards numbered 1 through 10 and similarly for blue and green cards. One chooses a number of cards from the deck to form a hand. If a card in the hand is numbered $k,$ then the value of the card is $2^{k}$ , and the value of the hand is sum of the values of the cards in hand. Determine the number of hands having the value 2004.

(CGMO 2004)

Solution. This is again a problem for which it is convenient to use a generating function. Namely, let

$$
F(X)=(1+X)^{2}(1+X^{2})^{3}(1+X^{2})^{3}\ldots(1+X^{2^{10}})^{3}.
$$

Then the desired number of hands is the coefficient of $X^{\mathtt{2004}}$ in $F(X)$ The first factor corresponds to the two jokers with value $2^{0}$ and the remaining factors correspond to the three cards numbered k with a value of $2^{k},1\leq k\leq10$

Again we are looking to rewrite F in a convenient way.

It is easy to see that $(1-X)^{3}(1+X)F(X)=(1-X^{2^{11}})^{3}$ by repeatedly using the identity $(1-a)(1+a)=1-a^{2}$ . Thus

$$
F(X)={\frac{(1-X^{2^{11}})^{3}}{(1-X)^{3}(1+X)}}.
$$

Replacing the numerator by 1 does not effect any coefficient below $X^{2^{11^{-}}}=~X^{2048}$ , so it suffices to find the coefficient of $X^{2004}$ in 1

$$
\overline{{(1-X)^{3}(1+X)}}
$$

As in Chapter 14, we have the decomposition

$$
\frac{1}{(1-X)^3(1+X)}=\frac{1}{2(1-X)^3}+\frac{1}{4(1-X)^2}+\frac{1}{8(1-X)}+\frac{1}{8(1+X)}.
$$

Next, we make use of the generalized binomial identity

$$
(1+X)^{\alpha}=\sum_{n\geq0}{\binom{\alpha}{n}}X^{n}.
$$

to obtain

$$
\frac{1}{(1-X)^{3}(1+X)}=\sum_{n\geq0}\left(\frac{1}{2}\binom{n+2}{2}+\frac{1}{4}\binom{n+1}{1}+\frac{1}{8}+\frac{(-1)^{n}}{8}\right)X^{n}.
$$

Thus we obtain the result that there are

$$
\frac{1}{2}\binom{2006}{2}+\frac{2005}{4}+\frac{1}{8}+\frac{1}{8}=\frac{1}{2}\binom{2006}{2}+\frac{2006}{4}=1003^{2}\mathrm{hands.}
$$

31. The set of natural numbers is partitioned into finitely many arithmetic progressions $\{a_{i}+dr_{i}\},1\leq i\leq n$ .Prove that:

(a) $\sum_{i=1}^{n}{\frac{1}{r_{i}}}=1.$

(b) There exist $i\neq j$ such that $r_{i}=r_{j}$

(c) $\sum_{i=1}^{n}{\frac{a_{i}}{r_{i}}}={\frac{n-1}{2}}$

Solution. Note that when we consider the geometric series of we have $x_{i}$ the following equality: $\sum_{n\geq0}X^{n}=\sum_{i=1}^{n}\sum_{d\geq0}X^{a_{i}+dr_{i}}$ Then

$$
\frac{1}{1-X}=\sum_{i=1}^{n}X^{a_{i}}\sum_{d\geq0}(X^{r_{i}})^{d}=\sum_{i=1}^{n}\frac{X^{a_{i}}}{1-X^{r_{i}}}.\tag{*}
$$

It follows that

$$
1=\sum_{i=1}^{n}{\frac{X^{a_{i}}(1-X)}{1-X^{r_{i}}}}=\sum_{i=1}^{n}{\frac{X^{a_{i}}}{1+X+X^{2}+\ldots+X^{r_{i}-1}}}.
$$

For the first statement plug in in $X=1$ and we get the desired result

For the second part let us assume that all the numbers are distinct. Take $r_{1}$ to be the largest of them. Now if we plug in in $(\ast)$ a primitive root of unity of order $\tau_{1},$ say $\omega,$ of order $r_{1}$ we see that the left hand side makes sense so there should be some cancellation going on in the right hand side. That can only happen if there is a $r_{j}$ with $\omega^{r_{i}}=1$ . But that would imply that $r_{1}|r_{j}$ , which contradicts the choice of $r_{1}$

For the final part, we already have the identity

$$
1=\sum_{i=1}^{n}{\frac{X^{a_{i}}}{1+X+X^{2}+\ldots+X^{r_{i}-1}}}.
$$

If we take derivative of this relation we obtain that

$$
0=\sum_{i=1}^{n}{\frac{a_{i}X^{a_{i}-1}(1+X+X^{2}+\ldots+X^{r_{i}-1})-X^{a_{i}}(1+2X+3X^{2}+\ldots+(r_{i}-1)X^{r_{i}}-2)}{(1+X+X^{2}+\ldots+X^{r_{i}-1})^{2}}}.
$$

Again if we plug in $X=1$ into this last relation we have that

$$
0=\sum_{i=1}^{n}\frac{a_{i}r_{i}-(1+2+\ldots+(r_{i}-1))}{r_{i}^{2}}.
$$

We can rewrite this as $0=\sum_{i=1}^{n}{\frac{a_{i}}{r_{i}}}-\sum_{i=1}^{n}{\frac{r_{i}(r_{i}-1)}{2r_{i}^{2}}}.$ and thus

$$
\sum_{i=1}^{n}{\frac{a_{i}}{r_{i}}}=\sum_{i=1}^{n}\left({\frac{1}{2}}-{\frac{1}{r_{i}}}\right)={\frac{n}{2}}-{\frac{1}{2}}\sum_{i=1}^{n}{\frac{1}{r_{i}}}={\frac{n-1}{2}}
$$

using again the proven statement in the introductory problems.

32. Find all natural numbers n for which there exist two distinct sets of integers $\{a_{1},a_{2},\ldots,a_{n}\}$ and $\{b_{1},b_{2},\ldots,b_{n}\}$ such that the multisets

$$
\{a_{i}+a_{j}|1\leq i<j\leq n\}\quad\mathrm{ and }\quad\{b_{i}+b_{j}|1\leq i<j\leq n\},
$$

coincide.

(Erdös-Selfridge)

Solution. We will prove that only powers of 2 satisfy the required property.

Consider $f(X)=\sum_{i=1}^{n}X^{a_{i}}.$ and $g(X)=\sum_{i=1}^{n}X^{b_{i}}.$

Let's note that

$$
f^{2}(X)=\sum_{i=1}^{n}X^{2a_{i}}+2\sum_{1\leq i<j\leq n}X^{a_{i}+a_{j}}
$$

and

$$
g(X)=\sum_{i=1}^{n}X^{2b_{i}}+2\sum_{1\leq i<j\leq n}X^{b_{i}+b_{j}}.
$$

${\mathrm{ Thus }}f^{2}(X)-g^{2}(X)=\sum_{i=1}^{n}X^{2a_{i}}-\sum_{i=1}^{n}X^{2b_{i}}=f(X^{2})-g(X^{2})$

Now the useful observation is that $f(1)\;=\;g(1)\;=\;n$ so that means $X-1|f(X)-g(X)$ . So let $f(X)-g(X)=(X-1)^kh(X)$ with $h(1)\neq0$ Then we can rewrite our relation as

$$
(f(X)-g(X))(f(X)+g(X))=(X^2-1)^kh(X^2)
$$

and this further is equivalent to

$$
(X-1)^{k}h(X)(f(X)+g(X))=(X^{2}-1)^{k}h(X^{2}).
$$

We can divide both sides by $(X-1)^{k}$ and we are led to

$$
h(X)(f(X)+g(X))=(X+1)^{k}h(X^{2}).
$$

Plug in $X=1$ to obtain $2nh(1)=2^{k}h(1)$ and we can simplify by $h(1)$ and so $n=2^{k-1}$

The construction of these sets can be done using induction on $j.$ where $n=2^{j}$ . For $j=1$ we can take $A_{1}=\{1,4\}$ and $B=\{2,3\}$

Now we construct recursively

$$
A_{j+1}=A_{j}\cup(2^{j+1}+B_{j})\quad\mathrm{ and }\quad B_{j+1}=B_{j}\cup(2^{j+1}+A_{j}),
$$

for $j\geq1$ . Here we use the notation $x+M=\{x+m|m\in M\}$ . We leave it up to the reader to check the details. $\square$

33. Determine with proof whether there exist a subset X of the nonnegative integers with the following property : for any integer n there is exactly one solution to $a+2b=n$ with $a,b\in X$

(Adapted from USAMO 1996)

Solution. Will take 0 to be an element of X. Let's consider

$$
f(T)=\sum_{a\in X}T^{a}.
$$

We have

$$
f(T)f(T^{2})=\sum_{a,b\in X}T^{a+2b}
$$

and by hypothesis this is equal to $\sum_{i\geq0}T^{i}$ since each nonnegative number should write in a unique way as $a+2b.$ Thus we have

$$
f(T)f(T^{2})={\frac{1}{1-T}}.
$$

The trick is now to write this relation for $T^{2},T^{4},T^{8}$ and so on.

We will obtain that

$$
\frac{f(T)}{f(T^{2^{2i+1}})}=\frac{1-T^2}{1-T}\cdot\frac{1-T^8}{1-T^4}\cdot\ldots\cdot\frac{1-T^{2^{2i+1}}}{1-T^{2^{2i}}}=\prod_{k=1}^{i}(1+T^{2^{2k+1}})
$$

Letting i arbitrarily large and noting that 0 is in our set it is easy to see that ${f(T^{2^{2i+1}})}$ will become 1. Thus

$$
f(T)=\prod_{k=1}^{\infty}(1+T^{2^{2k+1}}).
$$

Putting in words our set will be made of natural numbers that have $0s$ on odd positions of their binary expansion, reading the expansion from right to left. $\square$

34. Let n be a positive integer, and $X=\{1,2,\ldots,2n\}$ . How many subsets S of X are there, such that no two elements $x,y\in S$ differ by 2?

Solution. For any such set S, let

$$
A=\{a:2a\in S\}\quad{\mathrm{ and }}\quad B=\{b:2b-1\in S\}.
$$

Then A and B are two subsets of $\{1,2,\ldots,n\}$ such that no two elements differ by 1. From Example 72, we know that there are $F_{n+2}$ possibilities for such a set. Conversely, given two such sets A and B, we can build a set S by taking $S=(2A)\cup(2B-1)$ . Thus there are $F_{n+2}^{2}$ such sets.

35. A rectangle is divided into $200\times3$ unit squares. Prove that the number of ways of splitting this rectangle into rectangles of size $1\times2$ is divisible by 3.

(Baltic Way 2005)

Solution. We will derive a recurrence relation for the number $t_{n}$ of tillings of a $2n\times3$ rectangle.

Let's see what can happen when we look at the first $2\times3$ rectangle in a tiling of a $(2n+2)\times3$ rectangle. We tile this $2\times3$ rectangle in 3 ways to reduce to a tiling of a $2n\times3$ rectangle, but note that there are two extra possibilities.

![](images/18-Solutions-for-Advanced-Problems/page_223_image_10.jpg)

When this happens what remains is a tiling of a $(2n-1)\times3$ rectangle with one corner missing. Call the number of ways in which this can be done $r_{n}$ . Then we have the recurrence $t_{n+1}=3t_{n}+2r_{n}$

Now for the $(2n+1)\times3$ rectangle with one corner missing there are only two ways to cover the $2\times1$ part at the end. We can use a $1\times2$ tile vertically. This leaves a $2n\times3$ rectangle to be tiled, so we can do so in $t_{n}$ ways. Alternately, we can use three horizontal $1\times2$ rectangles. This leaves a $(2n-1)\times3$ rectangle with one corner missing to be tiled, so we can do so in $r_{n}$ ways.

Thus $r_{n+1}=t_{n}+r_{n}$ . By the above $r_{n}=\frac{t_{n+1}-3t_{n}}{2}$ so substituting into this we have the recurrence relation $t_{n+2}=4t_{n+1}^{2}-t_{n}$

We could use the initial values $t_{1}=3$ and $t_{2}=3t_{1}+2r_{1}=3\cdot3+2\cdot1=11$ and this recursion to obtain a general formula for $t_{n}$ . However, since we only care about the remainder modulo 3, it is easier to step the recursion modulo 3 and see what happens. If we do this we find that $t_{n}$ (mod 3) is $0,2,2,0,1,1,0,2,2\ldots$ . Thus we see that $t_{n}$ is a multiple of 3 precisely when $n=3m+1$ . In particular, t100 is a multiple of 3. $\square$

36. A word is a sequence of n letters of the alphabet $\{a,b,c,d\}$ . A word is said to be complicated if it contains two consecutive groups of identic letters. The words caab, baba and cababdc, for example, are complicated words, while bacba and dcbdc are not. A word that is not complicated is a simple word. Prove that the numbers of simple words with n letters is greater than $2^{n}$ , if n is a positive integer.

(Romania TST 2003)

Solution. Let us denote by $S(n)$ the set of simple words of length n and by $s_{n}$ the number of such words. If we add an extra letter at the end of each word from $S(n)$ we obtain a set $T(n+1)$ of words with $n+1$ letters and $|T(n+1)|=4s_{n}$

It is clear that $S_{(}n+1)\subset T(n+1)$ , but they are not equal because adding the extra letter might make it complicated. Let's analyze when that happens.

Note that this happens when there are precisely two blocks of k letters repeating at the end, for $1\leq k\leq m=\left\lfloor{\frac{n+1}{2}}\right\rfloor$

Let $T_{k}(n+1)$ denote the set of these bad words with two blocks of length k repeating. We obviously have

$$
s_{n+1}\geq|T(n+1)|-|T_{1}(n+1)|-|T_{2}(n+1)|-\ldots-|T_{m}(n+1)|
$$

Now $|T_{1}(n+1)|=s_{n}$ , and $|T_{k}(n+1)|\leq s_{n+1-k}.$ , because for such a word we can trim the last k letters and obtain a simple word with $n+1-k$ letter and obviously they are distinct.

Thus we have the inequality $s_{n+1}\geq3s_{n}-s_{n-1}-s_{n-2}\ldots-s_{n+1-m}.$ It suffices to prove that $s_{n+1}>2s_{n}$ by strong induction since $s_{1}=4$ and $s_{2}=12$

$\square$

The induction step is easy because using the above

$$
s_{n+1}\geq3s_{n}-\frac{1}{2}s_{n}-\frac{1}{4}s_{n}-\ldots>3s_{n}-s_{n}=2s_{n}.
$$

37. A permutation $\sigma:\{1,2,\ldots,n\}\to\{1,2,\ldots,n\}$ is called straight if and only if for each integer k, $1\leq k\leq n-1$ the following inequality is fulfilled

$$
|\sigma(k)-\sigma(k-1)|\leq2
$$

Find the smallest integer n for which there exist at least 2003 straight permutations.

(Romania TST 2003)

Solution. The main idea is to look where n is positioned. Following that idea, let us denote by $x_{n}$ the number of all the straight permutations and by $a_{n}$ the number of straight permutations having n in the first position, $i.e.,$ $\sigma(1)=n$ . We will first find a recursion for $a_{n}$

One can easily compute the first few terms $a_{1}=1,\;a_{2}=1,\;a_{3}=2.$ Suppose that $n\geq4.$ . We have two possibilities for the second position, $n-1$ and $n-2$ If $\sigma(2)=n-1$ , then after deleting the initial $n_{y}$ we are left with a straight permutation of $\{1,2,\ldots,n-1\}$ with $n-1$ in the first position, and conversely. Hence there are $a_{n-1}$ such permutations.

The other possibility is that in the second position we have $n-2,\sigma(2)=$ $n-2$ . If $n-1$ is not in the third position, then it has only one possible neighbor $n-3$ . Hence it must be in the last position. In this case, we have $\sigma(n)=n-1$ and $\sigma(n-1)=n-3$ . Iterating this, we see $\sigma(3)=n{-}4$ and so on, thus there is only one permutation of this kind. On the other hand, if $\sigma(3)=n-1$ , then it follows that $\sigma(4)=n-3$ and now deleting the first three terms gives a straight permutation of $\{1,2,\ldots,n-3\}$ and conversely. Thus there are $a_{n-3}$ straight permutations of this form. Combining all these cases, we get the recurrence:

$$
a_{n}=a_{n-1}+a_{n-3}+1.
$$

Now let us examine the other positions where $n$ could be. If n is in the last position, then by symmetry we again get $a_{n}$ straight permutations. Otherwise, n is somewhere in the middle. Let $b_{n}=x_{n}-2a_{n}$ for $n\geq2$ be the number of such permutations. We now need a recurrence for $b_{n}$

Note that if $n$ is in the middle, then its two neighbors must be $n-1$ and $n-2$ . If we erase the $n,$ then the only new pair of neighbors is these two, hence we again get a straight permutation, with its two highest values adjacent. If $n-1$ is on the end, then this is the first case we analyzed in getting a recursion for ${a_{n}}$ . For either end there are $a_{n-2}$ such straight permutations, for a total of $2a_{n-2}$ . If $n-1$ is not on either end, then it is in the middle (and so n – 2 must be one of its neighbors). There are $b_{n-1}$ of these by definition. Hence $b_{n}=b_{n-1}+2a_{n-2}$

One can turn this set of recursion into a recursion for just the sequence $x_{n}$ . One possibility is $x_{n}=x_{n-1}+x_{n-3}+2n-4$ for $n\geq5.$ However, the characteristic polynomial of this recursion is the quartic $r^{4}-r^{3}-1=0$ and the resulting formula for $x_{n}$ would be unweildly. Instead, we can just use these recursions to calculate $x_{n}$ . The terms grow relatively quickl $y$ so this is not too hard. This calculation shows that the number we are looking for is $n=16$

| n | $a_{n}$ | $b_{n}$ | $x_{n}$ |
| --- | --- | --- | --- |
| 1 | 1 |  | 1 |
| 2 | 1 | 0 | 2 |
| 3 | 2 | 2 | 6 |
| 4 | 4 | 4 | 12 |
| 5 | 6 | 8 | 20 |
| 6 | 9 | 16 | 34 |
| 7 | 14 | 28 | 56 |
| 8 | 21 | 46 | 88 |
| 9 | 31 | 74 | 136 |
| 10 | 46 | 116 | 208 |
| 11 | 68 | 178 | 314 |
| 12 | 100 | 270 | 470 |
| 13 | 147 | 406 | 700 |
| 14 | 216 | 606 | 1038 |
| 15 | 317 | 900 | 1534 |
| 16 | 465 | 1332 | 2262 |

38. 16 students took part in a mathematical competition where every problem was a multiple choice question with four choices. After the contest, it is found that any two students had at most one answer in common. Prove that there are at most 5 problems in the contest.

(China 1992)

Solution. Let's make a table of the students and problems, where the students are the columns and the problems are the rows and each cell we record the answer A, B, C or D.

We count again the number of agreements. By columns, we know from hypothesis, that any two students have at most one answer in common. Thus this number is at most the number of pairs of students, $i.e\leq$ ${\binom{16}{2}}=120.$

By rows, note that we can can just compute a lower bound for one of the rows and then multiply by n, the number of problems.

So let's look at problem 1 and say a of the students answered A, b of them answered B, c of them answered C and finally d of them answered D.

First we have $a+b+c+d=16$ . Now, the number of agreements is obviously ${\binom{a}{2}}+{\binom{b}{2}}+{\binom{c}{2}}+{\binom{d}{2}}$

To get the desired lower bound we make us again of Jensen's inequality to see that ${\binom{a}{2}}+{\binom{b}{2}}+{\binom{c}{2}}+{\binom{d}{2}}\geq4{\binom{4}{2}}=24.$

Thus by rows we have at least 24n agreements on answers.

It follows, using the upper bound by columns, that $24n\leq120$ and so $n\leq5$ $\square$

39. A group of 10 people went to a bookstore. It is known that everyone bought exactly 3 books and for every two persons, there is at least one book both of them bought. What is the least number of people that could have bought the book purchased by the greatest number of people?

(China 1993)

Solution. We draw again the usual table. Let's assume we have k books bought in total. Put the 10 people for the columns and on the rows we have the books. Mark in a cell a 1 if the person bought the book. Let $a_{i}$ be the number of 1's in row i for $1\leq i\leq k$ . The question asks us what is the lowest possible value for max a.

Summing by rows and columns we know that $\sum_{i=1}^{k}a_{i}=30$ . Secondly, we can again count the pairs of 1's. By columns this is at least ${10\choose2}$ since there is a common book for every pair of people.

On the other hand by rows we have that this is $\sum_{i=1}^{k}\binom{a_{i}}{2}$

Thus we have that the following inequality should hold

$$
\sum_{i=1}^{k}{\binom{a_{i}}{2}}\geq{\binom{10}{2}}.
$$

Expanding out we get the equivalent

$$
\sum_{i=1}^{k}a_{i}^{2}\geq90+\sum_{i=1}^{k}a_{i}=90+30=120.
$$

Now let's note that max $a_{i}\geq5$ . Indeed, if we assume the contrary we 2 have

$$
\sum_{i=1}^{k}a_{i}^{2}\leq4\sum_{i=1}^{k}a_{i}=120.
$$

and thus we should have equality, namely every number should be equal to 4. But 4 does not divide 30 and we are done.

Also we can make a model for the situation. Take $k=6$ for the books. Then we can assign the following:

$$
\begin{array}{ll}{B_{1}\rightarrow\{P_{1},P_{2},P_{3},P_{5},P_{6}\},}&{B_{2}\rightarrow\{P_{1},P_{3},P_{4},P_{7},P_{8}\},}\\ {B_{3}\rightarrow\{P_{1},P_{2},P_{4},P_{9},P_{10}\},}&{B_{4}\rightarrow\{P_{2},P_{5},P_{6},P_{7},P_{8}\},}\\ {B_{5}\rightarrow\{P_{3},P_{7},P_{8},P_{9},P_{10}\},}&{B_{6}\rightarrow\{P_{4},P_{5},P_{6},P_{9},P_{10}\}.}\end{array}
$$

Here the arrow stands for is bought and $P_{j}$ are the persons.

40. Let X be a set with n elements. Given $k>2$ subsets of X, each with at least r elements, show that we can find two of them whose intersection has at least $r-\frac{nk}{4(k-1)}$ elements.

(Iberoamerican 2001)

Solution. Call the subsets $A_{1},A_{2},\ldots,A_{k}$ . We can assume that

$$
\bigcup_{i=1}^{k}A_{i}=X
$$

otherwise we can obtain a better bound using the statement for the cardinality of the union which is less than n. We consider the following table with rows indexed by the sets $A_{1},A_{2},\ldots,A_{k}$ and columns indexed by the elements $x_{1},x_{2},\ldots,x_{n},$ the elements of $X,$ . We put a 1 in the cell $(i,j)$ with $1\leq i\leq k$ and $1\leq j\leq n$ if $x_{j}$ is an element of the set $A_{i}$ .Let $a_{i}$ the number of $1s$ in the column $i,$ or equivalently $a_{i}$ is the number of sets in which the element $x_{i}$ appears with $1\leq i\leq n$ . Now we have that

$$
S=\sum_{i=1}^{n}a_{i}
$$

is equal to the sum of the numbers in the whole table, and doing the sum by rows we obtain that

$$
\sum_{i=1}^{n}a_{i}=\sum_{i=1}^{k}|A_{i}|\geq kr.
$$

Let us look further at

$$
\sum_{1\leq i<j\leq k}|A_{i}\cap A_{j}|.
$$

This is equal to the number of pairs of 1's which are in the same column. But this is equivalent in our notation to the fact

$$
\sum_{1\leq i<j\leq k}|A_{i}\cap A_{j}|=\sum_{i=1}^{n}{\binom{a_{i}}{2}}.
$$

Using Jensen's inequality for the convex function $\binom{x}{2}$ we obtain that

$$
\sum_{i=1}^{n}{\binom{a_{i}}{2}}\geq{\frac{kr(kr-n)}{n}}.
$$

Thus

$$
\sum_{1\leq i<j\leq k}|A_{i}\cap A_{j}|\geq\frac{kr(kr-n)}{2n}.
$$

and thus the maximum of these intersection sizes, call it $M,$ satisfies

$$
M\geq{\frac{r(kr-n)}{(k-1)n}}.
$$

But that doesn't look like what we want. Fortunately magic happens. We have that

$$
r-{\cfrac{nk}{4(k-1)}}\leq{\cfrac{r(kr-n)}{(k-1)n}}.
$$

This is since it is equivalent to

$$
4kr^{2}-4nr+n^{2}k-4n(k-1)r\geq0
$$

and further this is the same as $k(2r-n)^{2}\geq0$ and we are done.

41. Let X be a finite set with n elements and let $A_{1},A_{2},\ldots,A_{m}$ be three element subsets of X such that $|A_{i}\cap A_{j}|\leq1$ for all $i\neq j.$ Show that there exists a subset A of X with at least $[{\sqrt{2n}}]$ elements containing none of the $A_{i}s$

Solution. Let A be the subset of X, containing none of the $A_{i}s$ that has the maximum number of elements. Let $k=|A|$

The key is the fact that we chose A to be maximal. Let's look at elements outside of $A,$ from X.

We know by maximality that for any such $x\in X,A\cup\{x\}$ does not satisfy the conditions of the problem. Thus there is an index $i(x)$ with $A_{i(x)}\subset A\cup\{x\}$

We can also rewrite this as $x\in A_{i(x)}$ and $C_{x}=A_{i(x)}\setminus\{x\}\subset A$ with 2 elements. Now because $|A_{i}\cap A_{j}|\leq{1}$ all these sets ${C_{z}}$ are distinct.

These sets $C_{z}$ are now 2 element subsets of $A,$ so there are at most $\binom{k}{2}$ Since for each x in $X-A$ we have a set, we obtain the inequality

$$
n-k\leq{\binom{k}{2}}.
$$

Expanding out this is the quadratic $k^{2}+k-2n\geq0$ . Thus

$$
k\geq{\frac{-1+{\sqrt{8n+1}}}{2}}>{\sqrt{2n}}-1.
$$

and we are done.

42. Let T be a finite set of integers greater than 1. A subset S of $T$ is good if for any $t\in T$ one can find $s\in S$ such that s and t are not relatively prime. Prove that the number of good subsets of is odd. $T$

(USA TST 2010)

Solution. For any subset S of $T,$ call a prim of $s$ to be an integer in $T$ that is coprime to all elements of S. Observe that a good set does not have a prim. For any set let P(S) denote the set of all prims of S. $s,$ (So, if S is a good subset, $P(S)=\emptyset.)$

For any two subsets A, B of T, call the ordered pair $(A,B)$ bad if and only if for any $x\in A$ and $y\in B,\operatorname*{gcd}(x,y)=1$

It is easy to see that the nunber of these ordered pairs is odd, observing the relation is symmetric. If $(A,B)$ is a bad pair, then $(B,A)$ is a bad pair, and $(\emptyset,\emptyset)$ is the only pair of the form $(A,A)$

Now, for any subset X of $T,$ the number of bad pairs of the form $(X,S)$ is equal to $\tilde{2}^{|P(X)|}$ because $(X,S)$ is bad if and only if $s$ is a subset of $P(X)$

Since $2^{|P(X)|}$ is odd iff $|P(X)|=0,\mathrm{ i. e. }$ , if and only if $x$ is a good subset, the above two facts imply that the number of good subsets of $T$ is odd. $\square$

43. Prove that for any set of n points in the plane there at most $cn{\sqrt{n}}$ distances among these points equal to 1, for some absolute constant $c>0$

Solution. Label the points $P_{i},$ for $1\leq i\leq n$ and also construct $c_{i}$ the circles of radius 1 centered at these points. Let $a_{i}$ be the number of points on each of the n circles. We are interested in bounding $S=\frac{1}{2}\sum_{i=1}^{n}a_{i},$ since each distance equal to 1 is counted twice.

Let us count in two ways the triplets $(P_{i},A,B)$ with $A,B$ on the circle $c_{j}$ and $1\leq i\leq n$ . Conditioned on $P_{i}$ , the number of points $(A,B)$ is $\binom{a_{i}}{2}$ so in total the number of triplets is equal to $\sum_{i=1}^{n}{\binom{a_{i}}{2}}$

On the other hand since $AP_{i}=1$ and $BP_{i}=1$ it follows that $P_{i}$ must be on both the circles centered at A and B of radius 1. Since any two circles intersect in at most two points and the number of pairs $(A,B)$ is $\binom{n}{2}$ , it follows that the number of triplets is at most $n(n-1)$

Thus we obtain that

$$
\sum_{i=1}^{n}{\binom{a_{i}}{2}}\leq n(n-1).
$$

The only thing left to do is use the convexity of the function $\binom{x}{2}$ and apply Jensen to obtain that

$$
\frac{S(2S-n)}{n^{2}}\leq n(n-1).
$$

We have the quadratic inequality $2S^{2}-nS-n^{2}(n-1)\leq0$ and thus

$$
S\leq{\frac{n+n{\sqrt{8n-7}}}{4}}.
$$

44. The numbers from 1 through 2015 are written on a blackboard. Every second, Dr. Math erases four numbers of the form $a,b,c,a+b+c,$ and replaces them with the numbers $a+b,b+c,c+a.$ Prove that this can continue for at most 9 minutes.

Solution. The first thing to note is that the number of numbers written on the board decreases by 1 for every move.

Secondly, another easy observation is that $S,$ the sum of the numbers on the board, is invariant under the operations.

The key is to note the identity

$$
(a+b)^{2}+(b+c)^{2}+(a+c)^{2}=a^{2}+b^{2}+c^{2}+(a+b+c)^{2},
$$

which means that the sum of the squares of the numbers also stays invariant. Thus for a given $n,$ say we have $a_{1},...,a_{n}$ are the numbers on the board. Then we have

$$
\sum_{i=1}^{n}a_{i}=1008\cdot2015\quad{\mathrm{ and }}\quad\sum_{i=1}^{n}a_{i}^{2}=336\cdot2015\cdot4031.
$$

Thus applying the Cauchy Schwartz inequality

$$
n\sum_{i=1}^{n}a_{i}^{2}\geq\left(\sum_{i=1}^{n}a_{i}\right)^{2}
$$

and so we must have $n\geq{\cfrac{3\cdot1008\cdot2015}{4031}}=1511.6.$

This means that process can be iterated at most $2015-1512=503$ and thus it can continue for at most $\frac{503}{60}=8.39$ minutes. $\square$

45. Several stones are placed on an infinite (in both directions) strip of squares, indexed by the integers. We perform a sequence of moves, each move being one of the following two types:

(a) Remove one stone from each of the squares $n-1$ and n and place one stone on square $n+1$

(b) Remove two stones from square n and place one stone on each of the squares $n-2$ and $n+1$

Prove that any sequence of such moves will lead to a position in which no further moves can be made, and moreover that this position is inde pendent of the sequence of moves.

(Russia 1997) (Russia 1997)

(Russia 1997)

Solution. Let $r$ be the positive root of the equation $x^{2}-x-1=0$ (The reader may notice that $r$ is the golden ratio, but one can solve the problem without noticing this.) For any configuration of stones $S,$ consider the sum $I(S)=\sum_{i}s_{i}r^{i},$ where $s_{i}$ is the number of stones on the sauare square $i.$

For transformation (a), the net change in I(S) is

$$
r^{n+1}-r^{n}-r^{n-1}=r^{n-1}(r^{2}-r-1)=0.
$$

For transformation (b), the net change in I(S) is

$$
r^{n+1}-2r^{n}+r^{n-2}=r^{n-2}(r-1)(r^{2}-r-1)=0.
$$

Thus we see that I(S) is invariant under the transformations of the problem.

We will show by induction on $n,$ the number of stones, that the sequence of moves must end in a finite time. Since $r>1$ there is a positive integer M such $r^{M}>I(S)$ . This means that no matter what operations we $do,$ we can never place a stone past the square labeled with $M-1$

Thus eventually we will move a stone to a rightmost position and never move it from there. Throw away this stone and use the induction hypothesis.

Now suppose that we could have two distinct ending configurations, call them A and $B,$ and let the number of stones on the square i for these configurations be $a_{i}$ and $b_{i},$ , respectively. Note that since these are ending configurations, neither can have two stones in the same square or stones on each of two consecutive squares. Now take k to be the maximal index with $a_{k}\neq b_{k}$ and assume without loss of generality that $a_{k}=1>b_{k}=0$ Note that the next stone in configuration B is at most in square $k-1$ and then we have gaps of at least 1 between consecutive stones in B. Throw away the stones on positions $k+1,k+2,\ldots$ . and call the new configurations $A^{\prime}$ and $B^{\prime}$ . Then

$$
I(A^{\prime})\geq r^{k}={\frac{r^{k+1}}{r^{2}-1}}=r^{k-1}+r^{k-3}+\ldots>I(B^{\prime}).
$$

This is a contradiction since the quantity I is invariant under moves, so we are done. $\square$

46. Consider a matrix whose entries are integers. Adding the same integer to all entries on a row, or in a column, is called an operation. It is given that, for infinitely many positive integers n, one can obtain, through a finite number of operations, a matrix having all entries divisible by n. Prove that, through a finite number of operations, one can obtain the null matrix.

(Romania 2009)

Solution. Consider any two rows and any two columns, and suppose their intersections form $\begin{pmatrix}a&b\\ c&d\end{pmatrix}$ . Notice that if we do any operation, $a+d-b-c$ is invariant. When all entries are divisible by $n,a+d-b-c$ is also divisible by n. So $a+d-b-c$ is divisible by infinitely many integers and is thus 0. This applies for any pair of rows and columns.

Now add an appropriate amount to each row so that every entry in the first column is 0. Then add an appropriate amount to each column so that every entry in the first row is 0. For the matrix entry x in row $m>1$ , column $n>1$ , considering rows 1 and m and columns 1 and n gets the matrix $\begin{pmatrix}0&0\\ 0&x\end{pmatrix}$ . By the above paragraph, $x=0$ . So in fact the entire matrix is 0 □

47. At the vertices of a regular hexagon six nonnegative integers are written whose sum is n. One is allowed to make moves of the following form: (s)he may pick a vertex and replace the number written there by the absolute value of the difference between the numbers written at the two neighboring vertices. Prove that if n is odd then one can make a sequence of moves, after which the number 0 appears at all six vertices.

(USAMO 2003)

Solution. Let's first outline a strategy. There are two semi-invariants that we can think of at first sight: the number of zeros and the maximum of the six numbers. The former is monotonic only if we choose our moves carefully, otherwise this number could both increase and decrease. The latter however is a monotonically nonincreasing quantity. The only instance in which this latter quantity cannot be reduced further is when we have the numbers $a,\;a,\;0,\;a,\;a,$ 0 at the vertices (in that order), a deadlock situation. So if we somehow make sure that this configuration is never reached then we can get to all zeros.

Call a configuration $\mathcal{C}=(a_{1},a_{2},\ldots,a_{6})$ odd if the sum $\sum_{i=1}^{6}a_{i}$ is odd. We denote with $m_{k}$ the move done at vertex k, i.e replacing $a_{k}$ with $|a_{k+1}-a_{k}|$ , where we work with indices modulo 6. Note that if $M(C)$ is the maximum of the number written at the vertices, then no operation increases this number. We call configuration $c$ strongly odd if the numbers at the vertices alternate between even and odd. We construct an algorithm that in the end decreases the maximum so it will reach at one point the desired state of all zeroes in the vertices. Note that since the sum of the numbers initially is $n_{z}$ we initally have an odd umber of odd numbers among the vertices.

• Suppose $c$ is odd but not strongly odd. If we have five odd numbers, we can assume

$$
\mathcal{C}\equiv(1,1,\ldots,1,0)\pmod{2}.
$$

Applying $m_{2}$ and $m_{6}$ we will get a strongly odd configuration.

If we have three odd numbers but they do not alternate on the vertices, then using again symmetry we have two possibilities:

$$
\mathcal{C}\equiv(1,1,1,0,0,0)\pmod{2}\quad\mathrm{ or }\quad\mathcal{C}\equiv(1,1,0,1,0,0)\pmod{2}.
$$

In the first case apply $t_{4}$ and $t_{6}$ to reduce to five odd numbers, and for the latter apply $t_{6}$ and $t_{1}$ to get a strongly odd configuration.

If there is just one odd number, we can again by symmetry assume

$$
\mathcal{C}\equiv(1,0,0,0,0,0)\pmod{2}.
$$

Apply $t_{2}$ and then $t_{6}$ to reduce to three odd numbers.

• Now suppose we have a strongly odd configuration

$$
\mathcal{C}\equiv(1,0,1,0,1,0)\pmod{2}.
$$

Applying $t_{2},t_{4}$ and $t_{6}$ we can assume that $M(C)$ is an odd number. If $M({\mathcal{C}})\neq a_{1}$ , then applying $t_{3}$ and $t_{5}$ to get a odd configuration with $M(\mathcal{C}^{\prime})<M(\mathcal{C})$ and then repeat step 1. A similar argument works for $a_{3}$ and $a_{5}$ . Thus the last hop is when $M(\mathcal{C})=a_{1}=a_{3}=a_{5}$ . But then we can apply $t_{2},t_{4}$ and $t_{6}$ , followed by $t_{1},\;t_{3},\;t_{5}$ to get all the numbers equal to 0.

Alternate Solution. Let the six numbers be $a_{0},a_{1},a_{2},a_{3},a_{4},$ and $a_{5},$ where we treat indices as being mod 6. Since the sum of all 6 is odd, without loss of generality, we may assume $a_{0}+a_{2}+a_{4}$ is odd.

Claim. If $a_{0},a_{2},a_{4}$ are not all equal and at least two of them are nonzero, then we can do moves to decrease max $(a_{0},a_{2},a_{4})$ and keep the sum of these three entries odd.

Proof. Without loss, we may assume $a_{0}\leq a_{2}\leq a_{4}$ and hence $a_{0}<a_{4}$ and $a_{2}\neq0$ . After doing moves at positions 1, 3, and 5, the six numbers will be:

$$
(a_{0},a_{2}-a_{0},a_{2},a_{4}-a_{2},a_{4},a_{4}-a_{0}).
$$

If $a_{0}>0$ , then do moves at positions 2 and 4. The result will be

$$
(a_{0},a_{2}-a_{0},a_{4}-a_{0},a_{4}-a_{2},a_{2}-a_{0},a_{4}-a_{0}).
$$

This decreases the maximum since $a_{4}$ is strictly larger than $a_{0},a_{4}-a_{0}$ and $a_{2}-a_{0}$ . The new sum of these three entries will be

$$
a_{0}^{\prime}+a_{2}^{\prime}+a_{4}^{\prime}=a_{4}+a_{2}-a_{0}=(a_{0}+a_{2}+a_{4})-2a_{0}
$$

which is still odd.

If $a_{0}=0,$ , then because the sum is odd, we must have $0<a_{2}<a_{4}$ . Now do moves at positions 0 and 4. The result will be

$$
(a_{4}-a_{2},a_{2},a_{2},a_{4}-a_{2},a_{2},a_{4}).
$$

This decreases max $(a_{0},a_{2},a_{4})$ but keeps the sum of these three unchanged, hence odd.

Iteratively applying this claim, we cannot decrease the maximum indefinitely. Hence we must eventually wind up with either $a_{0}=a_{2}=a_{4}=a$ or two of these three equal to zero, say $a_{0}\:=\:a_{2}\:=\:0$ and $a_{4}=a.$ In the first case, doing moves at positions 1, 3, and 5 will result in $(a,0,a,0,a,0)$ Then doing moves at positions 0, 2, and 4 will give $(0,0,0,0,0,0)$ . In the second case, doing moves at positions 1, 3, and 5 will result in $(0,0,0,a,a,a)$ . Doing a move at position 4 will give $(0,0,0,a,0,a)$ Finally, doing moves at positions 3 and 5 will give $(0,0,0,0,0,0)$ $\square$

48. A $(2n+1)\times(2n+1)$ board is going to be tiled with pieces of the types as shown

![](images/18-Solutions-for-Advanced-Problems/page_236_image_12.jpg)

![](images/18-Solutions-for-Advanced-Problems/page_236_image_13.jpg)

![](images/18-Solutions-for-Advanced-Problems/page_236_image_14.jpg)

where rotations and reflections of the tiles are allowed.

Prove that at least $4n+3$ pieces of the first type will be used.

(IMO Shortlist 2002)

Solution. Number the rows and columns from 1 to $2n{+}1$ . Color in black the squares that are in an odd row and an odd column and color white the rest of the squares. There are $(n+1)^{2}=n^{2}+2n+1$ black squares and $3n^{2}+2n$ white squares. The pieces of the first type can cover two white squares and one black square or three white squares. The rest of the pieces cover always three white squares and one black square.

Let A be the number of pieces of the first kind that cover one black square, $B$ the number of pieces of the first kind that cover no black squares and $C$ the number of pieces of the other two kinds.

Then looking at black squares, since they are covered by pieces of type A and $C$ we should have $A+C=n^{2}+2n+1$

Counting the white squares we have $2A+3B+3C=3n^{2}+2n$ . Multiplying the first relation by 3 and substracting the second one we get $A-3B=4n+3.$ But obviously $A-3B\leq A+B$ so we get at least $4n+3$ pieces of the first kind.

49. A regular 2004-sided polygon is given, with all of its diagonals drawn. After some sides and diagonals are removed, every vertex has at most five segments coming out of it. Prove that one can color the vertices with two colors such that at least $\frac{3}{5}$ of the remaining segments have ends with different colors.

(MOP Homework 2004)

Solution. First note that any graph of maximum degree d can be properly vertex colored with d or $d+1$ colors. Thus our graph in the hypothesis can be colored with 6 colors.

Now choose 3 colors from the 6 uniformly at random (each occurs with the same probability) and collapse them into a single color-call it yellow. Do the same for the remaining 3 the same and call this color green. Now we have 2 coloring which is likely improper. The probability that any edge is monochromatic with respect to this new coloring is

$$
\frac{2\cdot4}{\binom{6}{3}}=\frac{2}{5}
$$

thus the expected number of monochromatic edges is at most $\frac{2|E|}{5}.$ Thus there must be some particular choices for which no more than $\frac{2}{5}$ of the edges of $G$ are monochromatic and thus at least $\frac{3}{5}$ of the edges will have endpoints of different colors. $\square$

50. Let A be a set of N residues modulo $N^{2}$ . Prove that there exists a set B of N residues modulo $N^{2}$ such that $A+B=\{a+b|a\in A,b\in B\}$ has at least $\frac{N^{2}}{2}$ elements.

(IMO Shortlist 1999)

Solution. Pick a random collection of n elements of $\mathbb{Z}/N^{2}\mathbb{Z}.$ each of the n elements being taken with probability $\frac{1}{N^{2}}$ and all choices being independent. Put the distinct elements among the n chosen ones in a set B, which may have fewer than n elements. Consider the random variable $X=\left|A+B\right|$ Then if we denote by $X_{i}$ the random variables taking value 1 if $i\in A+B$ and 0 otherwise, for $0\leq i\leq N^{2}-1$ we have that $X=\sum_{i=0}^{N^{2}-1}X_{i}$

Now using linearity of expectation we get that

$$
E[X]=\sum_{i=0}^{n^2-1}E[X_i]=\sum_{i=0}^{N^2-1}P(i\in A+B)
$$

The probability $P(i\not\in A+B)$ is easy to coun since we can translate N $t_{y}$ times is just the n th power of the probability that an element is not in A so it is equal to $\left(\stackrel{\rightharpoonup}{1-\frac{N}{N^{2}}}\right)^{N}$ , since A has N elements and so

$$
P(i\in A+B)=1-\left(1-{\frac{1}{N}}\right)^{N}
$$

From the inequality $\left(1-\frac{1}{N}\right)^{N}<\frac{1}{2}.$ , it follows that $E[X]>{\frac{N^{2}}{2}}$ and we are done. $\square$

51. An $m\times n$ checkerboard is colored randomly: each square is independently assigned red or black with probability $\frac{1}{2}.$ we say that two squares, $p$ and $q,$ are in the same connected monochromatic region if there is a sequence of squares, all of the same color, starting at $p$ and ending at $q_{i}$ in which successive squares in the sequence share a common side. Show that the expected number of connected monochromatic regions is greater than $\frac{mn}{8}.$

(Putnam 2004)

Solution. This solution is due to Noam Elkies.

Number the squares of the checkerboard $1,\ldots,$ mn by numbering the first row from left to right, then the second row, and so on. We prove by induction on i that if we just consider the figure formed by the first i squares, its expected number of monochromatic components is at least $\frac{i}{8}.$

For $i=1$ , this is clear. For the induction step suppose the i-th square does not abut the left edge or the top row of the board. Then we may divide into three cases

With probability $\frac{1}{4},$ the i-th square is opposite in color from the adjacent squares directly above and to the left of it. In this case adding the i-th square adds one component.

With probability $\frac{1}{8},$ the i-th square is the same in color as the adjacent squares directly above and to the left of it, but opposite in color from its diagonal neighbor above and to the left. In this case, adding the i-th square either removes a component or leaves the number unchanged.

• In all other cases, the number of components remains unchanged upon adding the i-th square.

Hence adding the i-th square increases the expected number of components by at least $\frac{1}{4}-\frac{1}{8}=\frac{1}{8}$ and we are done using the induction step. If the i-th square does abut the left edge of the board, the situation is easier: if the i-th square differs in color from the square above $it,$ one component is added, otherwise the number does not change. Hence adding the $i$-th square increases the expected number of components by $\frac{1}{2};$ likewise if the i-th square abuts the top edge of the board. Thus the expected number of components is at least $\frac{i}{8}$ by induction, as desired.

52. A finite collection of squares has total area 4. Show that they can be arranged to cover a square of side 1.

Solution. Let $a_{i}$ for $1~\leq~i~\leq~k$ be the sidelengths of the collection of squares we have. If one of the $a_{i}^{j}s$ is bigger than 1 we are done. Otherwise, for each i we can find a positive integer $n_{i}$ such that $a_{i}\in[2^{-n_{i}};2^{-n_{i}+1})$

Covering the square will only get harder if we replace the given squares by squares of sidelengths $b_{i}=\frac{1}{2^{n_{i}}}\leq a_{i}$ . Because $a_{i}<2b_{i}$ , these new squares will have a sum of areas greater than 1.

Let's show that these new squares can cover the unit square, and we will be done. The strategy is simple. Divide the square into 4 squares of side $\frac{1}{2}.$ Use, if we have any, the squares in our new collection of side $\frac{1}{2}.$ If some squares remain, divide these again in 4 squares of side $\frac{1}{4}$ $\frac{e}{Ve}$ will cover all the squares and hence be done at some point with this procedure, because the sum of the areas of the covering squares is greater than 1. $\square$

53. Given $2n+3$ points in the plane, no three collinear and no four on a circle, prove that there exists a circle containing three of the points such that exactly n of the remaining points are in its interior.

Solution. Let A and B be two consecutive points on the convex hull of the $2n+3$ points. By choosing a favorable coordinate system we may arrange that the line AB is horizontal and the other points, call them $C_{1},C_{2},\ldots,C_{2n+1}$ , have larger y-coordinates.

Next let us look the collection of angles $\angle AC_{i}B$ for $1\leq i\leq2n+1$ These are all distinct by the hypothesis, since no four points can be on a circle.

Thus we can assume without loss of generality that $\angle AC_{i}B<\angle AC_{i+1}B,$ for all $1\leq i\leq2n$ . We claim that a good circle is the circumscribed circle of $\Delta AC_{n+1}B$

To see this note that since all points are on the same side of AB, if $i>n+1$ then $\angle AC_{i}B>\angle AC_{n+1}B.$ so $c_{i}$ is inside of the circle. A similar argument shows that if $i<n+1$ , then $C_{i}$ is outside the circle. □

54. Let $n\geq4$ be a fixed positive integer. Given a set $S=\{P_{1},P_{2},\ldots,P_{n}\}$ of n points in the plane such that no three are collinear and no four concyclic, let $a_{t},1\leq t\leq n.$ , be the number of circles $P_{i}P_{j}P_{k}$ that contain $P_{t}$ in their interior, and let $m(S)=\sum_{i=1}^{n}a_{i}.$ . Prove that there exists a positive integer $f(n)$ , depending only on $n_{z}$ such that the points of $S$ are the vertices of a convex polygon if and only if $m(S)=f(n)$

(IMO Shortlist 2000)

Solution. We claim that the function $f(n)=2{\binom{n}{4}}$ satisfies the requirements.

Let the weight $w(a,b,c,d)$ of the four points $P_{a},P_{b},P_{c}$ and $P_{d}$ be the number of points $P_{i}$ where $i\in\{a,b,c,d\}$ such that $P_{i}$ is properly contained in the circle passing through the remaining three points. Observe that

$$
m(S)=\sum_{1\leq a<b<c<d\leq n}w(a,b,c,d)
$$

It is easy to see that we need to analyze two cases: when the quadrilateral determined by the 4 points is convex and when it is concave.

Claim. The weight of a convex quadrilateral is 2.

Proof. Let the vertices of the convex quadrilateral be denoted as $A,B,C$ and D. We have that point $D$ lies within the circumcircle of $\triangle ABC$ if and only if

$$
\angle ABC>180-\angle ADC\quad\Leftrightarrow\quad\angle ABC+\angle ADC>180
$$

Therefore if D lies within the circumcircle of $\triangle ABC,$ it also follows by symmetry that B lies within the circumcircle of $\triangle ADC$ If not, then since the sum of the interior angles of ABCD is 360,

$$
\angle ABC+\angle ADC<180\quad\Rightarrow\quad\angle BAD+\angle ACD>180
$$

Therefore A lies within the circumcircle of $\triangle BCD$ and C lies within the circumcircle of $\triangle ABD$ . In both cases, the weight of ABCD is equal to 2. $\square$

Claim. The weight of a concave quadrilateral is 1.

Proof. Let ABCD denote the concave quadrilateral. Without the loss of generality, let A be such that interior angle $\angle BAC>180^{\circ}$ . It follows that A lies in the interior of triangle $\triangle BCD$ Therefore, the circumcircle of $\triangle BCD$ contains A. However, none of the remaining three circles passing through three of the points A, B, C and D contain the remaining point. Hence the score of ABCD is equal to 1. $\square$

If the vertices of S form a convex n-gon, then each quadrilateral formed by four distinct points in $s$ is a convex quadrilateral and therefore

$$
m(S)=\sum_{1\leq a<b<c<d\leq n}w(a,b,c,d)=2\binom{n}{4}
$$

If the vertices of S form a concave n-gon, then at least one of the quadri laterals formed by four distinct points in S is a concave quadrilateral and therefore

$$
m(S)=\sum_{1\leq a<b<c<d\leq n}w(a,b,c,d)<2\binom{n}{4}
$$

The function $f(n)=2{\binom{n}{4}}$ therefore satisfies that $m(S)=f(n)$ if and only if the points in $S$ are the vertices of a convex polygon □

55. Let S be a set of n points in the plane. No three points of $s$ are collinear. Prove that there exists a set $P$ containing $2n-5$ points satisfying the following condition: In the interior of every triangle whose three vertices are elements of S lies a point that is an element of P.

(IMO Shortlist 1991)

Solution. Let's consider the points in a coordinate system $P_{i}(x_{i};y_{i})$ such that $x_{1}<x_{2}<\ldots<x_{n}$ . Let d be half of the minimum distance between a point $P_{i}$ and a line $P_{j}P_{k}$ , where $(i,j,k)$ goes through all triplets of distinct indices from $\{1,2,\ldots,n\}$

We define the set $\mathcal{P}$ of $2n-4$ points:

$$
\mathcal{P}=\{(x_{i};y_{i}-d),(x_{i};y_{i}-d)|i=2,3,\ldots,n-1\}
$$

Now consider any triangle $P_{k}P_{l}P_{m}$ where $k<l<m$ . Then its interior has to contain one of the points $(x_{l};y_{l}+d){\mathrm{ or }}(x_{l};y_{l}-d)$ so $\mathcal{P}$ is a good set and is close to what we need. We just need to eliminate one point from $\mathcal{P},$

The convex hull of the points contains at least three points, which must include $P_{1}$ and $P_{n}$ . Assume that a third point is $P_{j}$ . Clearly one of the points $(x_{j};y_{j}\pm d)$ is outside the convex hull and we can eliminate it from $\mathcal{P}$ $\square$

56. A is a closed polygon set so that for any two points in $A,$ the line segment joining the two points lies completely in $\mathcal{A}$ Prove that there exists a point O in $A,$ such that for any points $x,X^{\prime}$ on the boundary of A, such that O lies on line segment $XX^{\prime}$ we have

$$
{\frac{1}{2}}\leq{\frac{OX}{OX^{\prime}}}\leq2.
$$

(Iran 2004) (Iran 2004)

(Iran 2004)

Solution. For all M on the boundary of $A,$ let $\mathcal{A}_{M}$ be the homothetic of A with respect to the homothety $h_{M}$ of pole M and ratio $\frac{2}{3}.$ Using the convexity of A, we deduce that $A_{M}$ is convex and contained in A for all such point M.

Using the convexity of A and $A_{M}$ , we can see that if $M,N,P$ are three points on the boundary of A and G is the center of gravity of M NP then G belongs to each of the sets $\mathcal{A}_{M},\mathcal{A}_{N},\mathcal{A}_{P}$ . It follows that the family of the sets $A_{M}$ is a set of bounded convex polygons such that any three have a common point.

From Helly's theorem, we deduce that there exists a point O which belongs to all the sets $A_{M}$ where M is a point of the boundary of A.

Now, let's consider any line l which passes through $o$ . This line meet the boundary of $A$ in two points $X,X^{\prime}$ . Then, from above O belongs to the segment $XX_{2}$ where $X_{2}=h_{X}(X^{\prime})$ , and to the segment $XX^{\prime}$ . Thus, $OX\leq XX_{2}={\frac{2}{3}}XX^{\prime}.$ so that $OX^{\prime}\geq{\frac{1}{3}}XX^{\prime}$ . Therefore $\frac{OX}{OX^{\prime}}\leq2.$

The other inequality is obtained by interchanging $x$ and $X^{\prime}$