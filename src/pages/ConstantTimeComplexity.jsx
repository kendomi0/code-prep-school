import { PageLayout } from "../components/PageLayout.jsx";
import { CodeBlock } from "../components/CodeBlock.jsx";

export function ConstantTimeComplexity() {
    return (
        <>
        <PageLayout title="Constant Time Complexity">
            <p>
            Constant time complexity: <span className="inline-code"> O(1)</span>.
          </p>

          <p>
            A constant time complexity means each line only runs once.
            &ldquo;Constant&rdquo; refers to how it always runs the same amount
            of times, opposed to cases of linear time complexity where O(n) is
            dependent on the size of n.
          </p>

          <p>Let&rsquo;s look at some examples of constant time complexity.</p>

    <CodeBlock>
    {`
    food = ["fries", "pizza", "burger"]
    print(food[0])
    `}
    </CodeBlock>

          <p>
            Line 1 initializes the list <span className="inline-code"> food</span>.
            Simply initializing is always constant time.
          </p>

          <p>
            Line 2 accesses the first value (value at 0th index) of
            <span className="inline-code"> food</span> and prints it.
          </p>

          <p>
            This code has an <span className="inline-code"> O(1)</span> time
            complexity, since no lines have to iterate through anything.
            Accessing an item at an index in an array is always done in constant
            time, as it&rsquo;s not doing any looping.
          </p>

          <p>Let&rsquo;s look at another example.</p>


        <CodeBlock>
            {`
    flowers = ["rose", "daisy", "sunflower"]
    flowers.append("violet")
            `}
        </CodeBlock>

          <p>
            Line 1 initializes the list
            <span className="inline-code"> flowers</span>.
          </p>

          <p>
            Line 2 adds &ldquo;violet&rdquo; to the end of the list
            <span className="inline-code"> flowers</span>, so that
            <span className="inline-code"> flowers</span> now would consist of
            [&ldquo;rose&rdquo;, &ldquo;daisy&rdquo;, &ldquo;sunflower&rdquo;,
            &ldquo;violet&rdquo;].
          </p>

          <p>
            This code&rsquo;s time complexity is
            <span className="inline-code"> O(1)</span> because append() is a constant
            time operation, performing the opposite operation as pop().
          </p>

          <p>Let&rsquo;s look at an example that can get complex.</p>


        <CodeBlock>
            {`
    names = ["Anna", "Joe", "Will"]
    names.pop()
            `}
        </CodeBlock>

          <p>
            Line 1 initializes the list <span className="inline-code"> names</span>,
            which is constant time.
          </p>

          <p>
            Line 2 removes the item at the last index, which would be
            &ldquo;Will.&rdquo;
          </p>

          <p>
            This code also has a <span className="inline-code"> O(1)</span> time
            complexity, since <span className="inline-code"> pop()</span>, without
            any argument, is a constant time operation that requires no
            iterating or repeating.
          </p>

          <p>
            However, this is only the case when pop() is not passed an argument,
            as in, when the parenthesis are empty.
          </p>

          <p>
            In cases where pop() does have an argument that pops the element
            that is not the last in the list, the time complexity will increase
            to <span className="inline-code"> O(n)</span> to account for having to
            shift the positions of the list&rsquo;s other elements. You can read
            a more thorough explanation of this on the
            {/* TODO: Update link once the Linear Time Complexity page has been added */}
            {' '}<a data-link="linear-time-complexity">Linear Time Complexity</a>
            {' '}page.
          </p>

          <p>
            Additionally, basic arithmetic operations that do not involve
            exponentials, such as
          </p>

            <CodeBlock>
                {`
    x = 2
    result = x * 2
    print(result)
                `}
            </CodeBlock>

          <p>
            also have a time complexity of
            <span className="inline-code"> O(1)</span>, assuming the given numbers
            are not so large that they exceed a machine's word size.
          </p>
        </PageLayout>
        </>
    )
}