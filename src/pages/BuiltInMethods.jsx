import { PageLayout } from "../components/PageLayout.jsx";
import { CodeBlock } from "../components/CodeBlock.jsx";
import { Link } from "react-router-dom";

export function BuiltInMethods() {
    return (
        <>
        <PageLayout title="Built-In Methods">
            <p>
            Here, we&rsquo;ll be looking at the time complexity of common Python
            built-in methods.
            </p>

            <p>
            The important thing to remember about built-in methods is that just
            because they are one line does <span className="italic"> not</span> mean
            their time complexity is O(1) (constant). Built-in methods are
            simply shorthand for longer functions, similar to how multiplication
            is shorthand for repetitive addition.
            </p>

            <p>Let&rsquo;s look at some built-in functions for lists.</p>

            <p>
            Let&rsquo;s compare the
            <span className="inline-code"> append()</span> function to the
            <span className="inline-code"> insert()</span> function. Take a look
            first at the append() function.
            </p>

        <CodeBlock>
            {`
    shows = ["Full House", "Boy Meets World", "Friends"]
    shows.append("Reba")
            `}
        </CodeBlock>

            <p>
            The append() function adds the given item to the end of the list. It
            does not need to iterate through the list to do so, and none of the
            indices of the current items must be shifted to account for the
            added item.
            </p>

            <p>
            Therefore, the time complexity of this built-in function is
            <span className="inline-code"> O(1)</span>, or constant.
            </p>

            <p>
            Now let&rsquo;s look at the same code, but with the
            <span className="inline-code"> insert()</span> function instead.
            </p>


        <CodeBlock>
            {`
    shows = ["Full House", "Boy Meets World", "Friends"]
    shows.insert(2, "Reba")
            `}
        </CodeBlock>

            <p>
            The insert() function takes 2 parameters: an index
            <span className="italic"> and</span> an item.
            </p>

            <p>
            While at first glance, it may look like this code and the previous
            code do the same thing since 2 is the last index in the list, they
            don&rsquo;t. The difference between the previous code and this code
            is that this code adds &ldquo;Reba&rdquo;
            <span className="italic"> at</span> index 2 instead of after it.
            </p>

            <p>
            &ldquo;Reba&rdquo; will be added at index 2, after &ldquo;Boy Meets
            World,&rdquo; and &ldquo;Friends&rdquo; then becomes the last item
            in the list. Therefore, the time complexity cannot be constant,
            because items must shift to account for the inserted item. This
            results in a time complexity of
            <span className="inline-code"> O(n)</span>.
            </p>

            <p>
            Let&rsquo;s look at what this code would be if we translated the
            insert() method into a code that is functionally equivalent.
            </p>


        <CodeBlock>
    {`
    shows = ["Full House", "Boy Meets World", "Friends"]
    shows.append(None) # Add a value of "None" to the end of the list as a placeholder
    for i in range(len(shows) - 1, 2, -1): # Loop going backwards from the end to the given index
        shows[i] = shows[i - 1] # Change the value at the current index to the value that's at the previous index (Shift value to the right)
    shows[2] = "Reba" # Change the value at the second index to the given value
    `}
        </CodeBlock>

            <p>
            The for loop moves backwards from the last index
            <span className="inline-code"> len(shows) - 1</span>, to the index we
            will insert the new item into (<span className="inline-code"> 2</span>).
            The code inside the loop changes the item at the current index to
            the item at the previous index, but it doesn&rsquo;t actually
            &ldquo;move&rdquo; the item at the previous index; it just copies
            it.
            </p>

            <p>
            After every item following the given index has been shifted one to
            the right, we change the item at the given index (2) to our
            preferred value (&rdquo;Reba&rdquo;).
            </p>

            <p>
            If backwards for loops are hard to understand intuitively,
            here&rsquo;s an even simpler version of the internal work the
            insert() method does.
            </p>


    <CodeBlock>
    {`
    shows = ["Full House", "Boy Meets World", "Friends"]
    shows.append(None) # Add a value of "None" to the end of the list as a placeholder
    i = len(shows) - 1 # The last index in the array, creates basis for backwards loop
    while i > 2: # The loop goes on as long as the index is higher than the given index
        shows[i] = shows[i - 1] # Change the value at the current index to the value
                                # that's at the previous index (Shift value to the right)
        i -= 1 # Decrease i by 1, so the loop can continue going backwards
    shows[2] = "Reba" # Change the value at the second index to the given value
    `}
    </CodeBlock>

            <p>
            This code assigns the number of the last index to the variable
            <span className="inline-code"> i</span>.
            </p>

            <p>
            The while loop runs as long as <span className="inline-code"> i</span> is
            higher than the index at which we want to insert our given value
            (<span className="inline-code"> 2</span>).
            </p>

            <p>
            The code inside the while loop overwrites the value at the current
            index with the value at the previous index. Then it reduces the
            value of <span className="inline-code"> i</span> by 1 and the while loop
            runs again if the condition is satisfied, simulating the behavior of
            a backwards for loop.
            </p>

            <p>
            Then when the while loop is complete, the code overwrites the value
            at the index of <span className="inline-code"> 2</span> with
            &ldquo;Reba.&rdquo;
            </p>

            <p>
            This code, and the code with the backwards for loop, mimic the
            internal behavior of the insert() method. This explains why the
            insert() method has a time complexity of
            <span className="inline-code"> O(n)</span> despite being a built-in
            method.
            </p>

            <p>
            Removing a list item through the
            <span className="inline-code"> remove()</span> method functions
            similarly, but opposite. The list&rsquo;s items after the given
            index must all shift one to the left to account for the removed
            item.
            </p>

            <p className="new-section">
            Now let&rsquo;s look at adding and removing items in
            <span className="emphasis"> sets</span> instead of lists.
            </p>

            <p>
            Each item in a set must be unique, as sets don&rsquo;t allow for
            duplicates. Sets are implemented through hash tables, a type of data
            structure, in which each item has a hash code determined by a hash
            function.
            </p>

            <p>
            Set items do not have indices, as the items inside the set are
            unordered. So even if you implement the set with items in a given
            order, those items do not retain that order inside the set. They are
            subject to change with every execution of the code.
            </p>

            <p>
            Therefore, adding or removing elements doesn&rsquo;t require
            &ldquo;looking through&rdquo; a set in the same way it would for
            adding or removing an element at a certain index in a list.
            </p>

            <p>
            Let&rsquo;s take a look at this code that uses the
            <span className="inline-code"> add()</span> method.
            </p>


    <CodeBlock>
        {`
    colors = {"red", "blue", "pink"}
    colors.add("purple")
        `}
    </CodeBlock>

            <p>
            This code adds &ldquo;purple&rdquo; to the set
            <span className="inline-code"> colors</span>.
            </p>

            <p>
            The add() method is functionally similar to the append() method for
            lists.
            </p>

            <p>
            For most purposes, the time complexity of the add() method is
            <span className="inline-code"> O(1)</span>, as this is its best-case and
            average-case time complexity (&#937;(1) in best-case notation,
            &#920;(1) in average-case notation.)
            </p>

            <p>
            However, in the worst-case scenario where there are hash collisions,
            the time complexity would be O(n). This scenario is rare enough in
            practice that we can refer to the time complexity of add() as O(1)
            unless you are working with a specific scenario in which hash
            collisions are likely.
            </p>

            <p></p>

            <p>
            Now let&rsquo;s take a look at removing an item in a set with the
            <span className="inline-code"> remove()</span> method.
            </p>

    <CodeBlock>
    {`
    colors = {"red", "blue", "pink"}
    colors.remove("blue")
    `}
    </CodeBlock>

            <p>
            With a list, removing an item that is not at the end of the list
            would result in a time complexity of O(n), to account for shifting
            the indices of the succeeding items.
            </p>

            <p>
            However, it&rsquo;s not the same with sets, as they don&rsquo;t have
            indices, so no shifting is necessary.
            </p>

            <p>
            Therefore, the time complexity of the remove() function is
            <span className="inline-code"> O(1)</span>.
            </p>

            <p>
            If we look at the time complexity of the
            <span className="inline-code"> in</span> method with sets, we&rsquo;ll
            see this same concept at work.
            </p>


    <CodeBlock>
        {`
        colors = {"red", "blue", "pink"}
        print("blue" in colors)
        `}
    </CodeBlock>

            <p>
            Since set methods don&rsquo;t require iterating through a set, the
            time complexity of set membership lookup is also constant.
            Therefore, the time complexity of the in method with sets is
            <span className="inline-code"> O(1)</span>.
            </p>

            <p>
            Let&rsquo;s look at the how the time complexity of the
            <span className="inline-code"> in</span> method differs with lists.
            </p>

        <CodeBlock>
    {`
    animals = ["cat", "dog", "rabbit"]
    print("dog" in animals)
    `}
        </CodeBlock>

            <p>
            Here, <span className="inline-code"> animals</span> is a list of 3 items:
            cat, dog, and rabbit. The second line searches for &ldquo;dog&rdquo;
            in the list and returns a boolean.
            </p>

            <p>
            The in method must iterate through the list to locate the given
            item.
            </p>

            <p>
            If we translate the method into its longer equivalent, the code
            would be as follows:
            </p>


    <CodeBlock>
    {`
    animals = ["cat", "dog", "rabbit"]
    found = False # Initialize found variable with 'default' value (False)
    for item in animals: # Iterate through the list
        if item == "dog": # Check to see if the value at the current index matches
            found = True # Change value of found
            break # If the condition is satisfied, terminate the loop
    print(found) # Print the value of found after the loop has completed/terminated
    `}
    </CodeBlock>

            <p>
            We store the boolean value in the variable
            <span className="inline-code"> found</span>, and initialize it to false
            because it will be false until the condition is satisfied.
            </p>

            <p>
            The for loop iterates through the list animals. It checks every item
            to see if it is equal to &ldquo;dog&rdquo;. If it is equal, the
            <span className="inline-code"> found</span> variable changes to True, the
            loop is exited, and the value of
            <span className="inline-code"> found</span> is printed.
            </p>

            <p>
            If there were no item equal to &ldquo;dog&rdquo;, the code would
            complete the loop by running through the entire list, then printing
            the value of <span className="inline-code"> found</span>, which would be
            False.
            </p>

            <p>
            This is functionally equivalent to the final line of the previous
            code. The in method does the same thing as this code; it just uses
            fewer lines to do so. Therefore, the time complexity is
            <span className="inline-code"> O(n)</span>.
            </p>

            <p>
            Here's a table of the methods we've looked at and their time
            complexities.
            </p>

            <table>
                <thead>
                    <tr>
                        <th>Method</th>
                        <th>Data Structure</th>
                        <th>Time Complexity</th>
                        <th>Reason</th>
                    </tr>
                </thead>

            <tbody>
            <tr>
                <td className="inline-code">append()</td>
                <td>List</td>
                <td>O(1)</td>
                <td>
                Does not need to go through the list first, as the given item is
                always added at the end
                </td>
            </tr>

            <tr>
                <td className="inline-code">insert()</td>
                <td>List</td>
                <td>O(n)</td>
                <td>
                Needs to shift subsequent items after inserting the given item
                </td>
            </tr>

            <tr>
                <td className="inline-code">remove()</td>
                <td>List</td>
                <td>O(n)</td>
                <td>
                Needs to search for the given item, then shift subsequent items
                </td>
            </tr>

            <tr>
                <td className="inline-code">add()</td>
                <td>Set</td>
                <td>O(1)</td>
                <td>
                No need to look through a set to add item. Sets don't have
                indices, so no need for shifting
                </td>
            </tr>

            <tr>
                <td className="inline-code">remove()</td>
                <td>Set</td>
                <td>O(1)</td>
                <td>
                Uses hashing to directly locate and remove item. Sets don't have
                indices, so no need for shifting
                </td>
            </tr>

            <tr>
                <td className="inline-code">in</td>
                <td>Set</td>
                <td>O(1)</td>
                <td>
                Set membership lookup uses hashing, so it does not require
                iteration
                </td>
            </tr>

            <tr>
                <td className="inline-code">in</td>
                <td>List</td>
                <td>O(n)</td>
                <td>
                List membership lookup must iterate through the list to find the
                given item
                </td>
            </tr>
            </tbody>
            </table>

            <p>
            For time complexities of other built-in methods, you can check out
            the{' '}
                <Link to ="https://pythoncomplexity.com/"
                    >Python Time & Space Complexity website
                </Link>.
            </p>
        </PageLayout>
        </>
    )
}