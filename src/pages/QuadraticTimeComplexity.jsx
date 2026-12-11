import { PageLayout } from "../components/PageLayout.jsx";
import { CodeBlock } from "../components/CodeBlock.jsx";
import { Link } from "react-router-dom";

export function QuadraticTimeComplexity() {
    return (
        <>
            <PageLayout title="Quadratic Time Complexity">
                <p>
                    Quadratic time complexity:
                    <span className="inline-code"> O(n<sup>2</sup>)</span>.
                </p>

                <p>
                    Let's take a look at some examples of quadratic time complexity.
                </p>


                <CodeBlock>
                    {`
    odd = [1, 3, 5]
    even = [2, 4, 6]
    for x in odd:
        for y in even:
            print(x, y)
                `}
                </CodeBlock>

                <p>
                    Here, we have what's called a nested loop, a loop inside a loop. It
                    means the inner loop runs inside the outer loop, and when the inner
                    loop is finished for that iteration, it moves onto the next item in
                    the outer loop. When <span className="inline-code"> x</span> in
                    <span className="inline-code"> odd</span> is 1, every
                    <span className="inline-code"> y</span> in
                    <span className="inline-code"> even</span> is iterated through. When
                    <span className="inline-code"> x</span> in odd is 2, every
                    <span className="inline-code"> y</span> in
                    <span className="inline-code"> even</span> is iterated through again, and
                    so on and so forth.
                </p>

                <p>
                    So you multiply their input sizes, n*m, to get O(nm), which is
                    conceptually equivalent to O(n<sup>2</sup>), or quadratic time
                    complexity, meaning an exponent of 2. In this case, n and m are of
                    the same size, but in cases where they are not, it's more correct to
                    just refer to the time complexity as O(nm), although the concept of
                    quadratic growth is still the same.
                </p>

                <p>For this code, the output would be:</p>


                <CodeBlock>
                {`
    1 2
    1 4
    1 6
    3 2
    3 4
    3 6
    5 2
    5 4
    5 6
                `}
                </CodeBlock>

                <p>
                    Now, let's have a look at another code with a quadratic time
                    complexity that shows how nested loops can sometimes lead to
                    misconceptions.
                </p>

                <CodeBlock>
    {`
    first_names = ['Tony ', 'Dexter ', 'Joe ']
    last_names = ['Soprano', 'Morgan', 'Goldberg']
    full_names = []
    for x in first_names:
        for y in last_names:
            full_names.append(x + y)
    print(full_names)
    `}
                </CodeBlock>

                <p>
                    Now, it seems that the goal of my code would be to match the first
                    name to the last name, so that full_names would contain:
                </p>

                <CodeBlock>
    {`
    ['Tony Soprano', 'Dexter Morgan', 'Joe Goldberg']
    `}
                </CodeBlock>

                <p>However, this is not how nested loops work.</p>

                <p>
                    The code would actually start at the first index of
                    <span className="inline-code"> first_names</span> and iterate through
                    every item in <span className="inline-code"> last_names</span> until it
                    gets to the end, then move onto the second index of
                    <span className="inline-code"> first_names</span>, then so on and so
                    forth.
                </p>

                <p>
                    So, after going through the first iteration (First index of
                    <span className="inline-code"> first_names</span> iterating through every
                    index in last_names), full_names would consist of:
                </p>

            <CodeBlock>
    {`
    ['Tony Soprano', 'Tony Morgan', 'Tony Goldberg']
    `}
            </CodeBlock>

                <p>
                    And at the end, <span className="inline-code"> full_names</span> would
                    comprise:
                </p>


                <CodeBlock>
    {` 
    ['Tony Soprano', 'Tony Morgan', 'Tony Goldberg', 'Dexter Soprano', 'Dexter Morgan', 
    'Dexter Goldberg', 'Joe Soprano', 'Joe Morgan', 'Joe Goldberg']
    `}
                </CodeBlock>

                <p>
                    Notice how there are 9 items in full_names. For O(n<sup>2</sup>),
                    when n = 3, n<sup>2</sup> = 9.
                </p>

                <p>
                    Some examples of algorithms with worst- and average-case time
                    complexities of O(n<sup>2</sup>) and &#920;(n<sup>2</sup>){' '}
                    {/* TODO: Update links once the bubble sort and insertion pages have been converted */}
                    respectively are {' '}<a data-link="bubble-sort">bubble sort</a>{' '} and {' '}<a data-link="insertion-sort">insertion sort</a>.
                    However, with those algorithms, their best-case time complexities, which is when
                    the given list is already sorted, are &#937;(n), because their inner
                    loops don't run if the condition is not satisfied.
                </p>
            </PageLayout>
        </>
    )
}