import { PageLayout } from "../components/PageLayout.jsx";
import { CodeBlock } from "../components/CodeBlock.jsx";
import { Link } from "react-router-dom";

export function LinearTimeComplexity() {
    return (
        <>
        <PageLayout title="Linear Time Complexity">
            <p>Linear time complexity: <span className="inline-code"> O(n)</span>.</p>

            <p>Let's take a look at an example of linear time complexity.</p>

            <p>Look at this code that takes a name and reverses it.</p>

            <CodeBlock>
    {`
    name = input("Type in your first name: ")
    reversed_name = ""
    for char in name:
        reversed_name = char + reversed_name
    print(reversed_name)
    `}
            </CodeBlock>

            <p>
                How many times would this code run? It would depend on the number of
                characters in name. For the name Jen, the for loop runs 3 times: to
                add J, then e, then n. For the name Mary-Kate, the for loop runs 9
                times, counting the hyphen.
            </p>

            <p>
                We refer to the length of this input as
                <span className="inline-code"> n</span>. Therefore, this code runs
                <span className="inline-code"> O(n)</span> times, also known as a linear
                time complexity. The specific number doesn&rsquo;t matter because
                it&rsquo;s a constant and, in codes where users can give their own
                inputs, subject to change.
            </p>

            <p>
                Let's look at the time complexity if we rewrite this code to do the
                same thing in less lines.
            </p>

            <CodeBlock>
            {`
    name = input("Type in your first name: ")
    print(name[::-1])
            `}
            </CodeBlock>

            <p>
                One may believe that this would result in a faster time complexity.
                After all, it's only one line of code, right?
            </p>

            <p>
                However, that's incorrect. Using techniques like slicing is great
                for readability, but they don't make time complexity faster. The
                time complexity for slicing is still
                <span className="inline-code"> O(n)</span>.
            </p>

            <p>Let&rsquo;s look at another code.</p>

            <CodeBlock>
            {`
    nums = [2, 4, 6, 8, 10]
    sum = 0
    for num in nums:
        sum += num
    print(sum)
            `}
            </CodeBlock>

            <p>
                Right now, our time complexity is
                <span className="inline-code"> O(n)</span>, because the for loop runs
                through the length of the list nums.
            </p>

            <p>Now, you may believe it could be optimized like this:</p>

            <CodeBlock>
            {`
    nums = [2, 4, 6, 8, 10]
    print(sum(nums))
            `}
            </CodeBlock>

            <p>
                One may think that because this code uses a built-in method, the
                time complexity is quicker.
            </p>

            <p>
                However, the time complexity is still
                <span className="inline-code"> O(n)</span>.
            </p>

            <p>
                Don&rsquo;t be fooled into thinking less lines means lower time
                complexity.
            </p>

            <CodeBlock>
            {`
    nums = [2, 4, 6]
    print([x**2 for x in nums])
            `}
            </CodeBlock>

            <p>
                It seems like since the code to create the new list is only one line
                long, the time complexity would be O(1), but this is not true.
            </p>

            <p>
                List comprehensions, as we have here, are still for loops.
                They&rsquo;re just shorthand for writing them. It helps to use them,
                because less lines of code generally makes your code more readable.
                (However, don&rsquo;t feel like it&rsquo;s necessary to use as few
                lines of code as possible. Code should be concise, meaning short,
                but also not dense. Cramming everything into one line can become
                dense if you&rsquo;re trying to do too many things at once.) But it
                doesn&rsquo;t lower our time complexity. The time complexity here is
                still <span className="inline-code">O(n)</span>.
            </p>

            <p>
                Let&rsquo;s look at another code with a different time complexity.
            </p>


            <CodeBlock>
            {`
    even_nums = [2, 4, 6, 8]
    odd_nums = [1, 3, 5, 7, 9]
    double_evens = [x*2 for x in even_nums]
    double_odds = [y*2 for y in odd_nums]
    print(double_evens, double_odds)
            `}
            </CodeBlock>

            <p>
                You can see that in this code, we have 2 for loops in the form of
                list comprehensions in the variables double_evens and double_odds.
                We will refer to the length of even_nums as n and the length of
                odd_nums as m.
            </p>

            <p>
                We simply add these, and our time complexity would be
                <span className="inline-code"> O(n + m)</span>.
            </p>

            <p>
                This is still considered a linear time complexity, because the
                exponents of the variables are still one.
            </p>

            <p>Let's take a look at a code with a similar time complexity.</p>


            <CodeBlock>
            {`
    name = "Walter"
    last_name = "White"
    name = name + last_name
            `}
            </CodeBlock>

            <p>
                This is an example of string concatenation. Line 1 initializes name,
                line 2 initializes last_name, and line 3 concatenates them,
                assigning the result to name.
            </p>

            <p>
                A common misconception may be that string concatenation has a
                constant time complexity of O(1), because it seems like it's just
                adding, right?
            </p>

            <p>
                However, that's incorrect. In Python, strings are immutable, so you
                can't really &quot;add&quot; to a string. Concatenation works by
                copying all letters from both strings into the new one.
            </p>

            <p>
                Therefore, if we refer to the number of characters in name as n, and
                the number of characters in last_name as m, you would have to add
                the time complexities. O(n) + O(m) =
                <span className="inline-code"> O(n+m)</span>, which is a linear time
                complexity because it has an exponent of one.
            </p>

            <p>Here's one more code that may confuse you at first.</p>


            <CodeBlock>
            {`
    names = ["Anna", "Joe", "Will"]
    names.pop(0)
            `}
            </CodeBlock>

            <p>
                If you've read the page on {''}<Link to="/constant-time-complexity">constant time complexity</Link>,
                you've already seen this code, but on that page, pop() was not
                passed an argument. Here, pop() does have an argument. This changes
                the time complexity significantly, because if you are popping from
                the beginning or middle of the list, that means the other elements
                have to shift position after the popped element is removed. This
                would result in a linear time complexity of
                <span className="inline-code"> O(n)</span>.
            </p>
        </PageLayout>
        </>
    )
}