import { PageLayout } from "../../components/PageLayout.jsx";
import { CodeBlock } from "../../components/CodeBlock.jsx";
import { BasedIndexCodeBlock, IndexSwitch } from "../../components/BasedIndexCodeBlock/BasedIndexCodeBlock.jsx";
import { useState } from "react";
import "./bubble-sort.css";

export function BubbleSort() {
  const [index, setIndex] = useState(1);

  function handleClick() {
    setIndex((prevIndex) => (prevIndex === 1 ? 0 : 1))
  }

  return (
      <PageLayout title="Bubble Sort">
            <p>
              Let's look at the
              <span className="emphasis"> bubble sort</span> algorithm, which goes
              through the array, looks at pairs of elements, compares the
              individuals in the pairs, and swaps them if necessary, until all the
              elements in the array have been sorted.
            </p>

            <p>
              The algorithm is named for how the elements 'bubble' to the end
              through sorting.
            </p>

            <p>
              Take a look at this pseudocode for bubble sort, which uses
              <span className="inline-code"> 1</span>-based indexing. If you'd like to
              see the pseudocode with <span className="inline-code"> 0</span>-based
              indexing instead, use the toggle.
            </p>

          <IndexSwitch index={index} handleClick={handleClick} />

          <BasedIndexCodeBlock index={index} zeroBasedCode=
          {`
    # Assume A is an array of numbers
    n = length(A)
    for i = 0 to n - 1:
        for j = 0 to n - 1 - i:
            if A[j] > A[j+1]:
                swap(A[j], A[j+1])
              `}
            oneBasedCode={
            `
    # Assume A is an array of numbers
    n = length(A)
    for i = 1 to n:
        for j = 1 to n-i:
            if A[j] > A[j+1]:
                swap(A[j], A[j+1])
              `
            }
          />

            <p>
              The Python implementation of this, with 0-based indexing, would be:
            </p>

            <CodeBlock>
  {`
  # Assume arr is an array of numbers
  n = len(A)
  for i in range(n-1):
      for j in range(n-i-1):
          if A[j] > A[j+1]:
              A[j], A[j+1] = A[j+1], A[j]
  `}
            </CodeBlock>

            <p>
              Let's return to the pseudocode version, with 1-based indexing. Let's
              go through the first iteration of the inner loop, with the array of
              <span className="inline-code"> [4, 8, 3]</span>.
            </p>

            <CodeBlock>
  {`
  for i = 1 to n: # i = 1
      for j = 1 to n - i: # j = 1
          if A[j] > A[j+1]: # A[j] = 4, A[j+1] = 8
              swap(A[j], A[j+1]) # 4 is not greater than 8, so no swap
  `}
            </CodeBlock>

            <p>
              The array remains unchanged:
              <span className="inline-code"> [4, 8, 3]</span>.
            </p>

            <p>Now let's look at the second iteration of the inner loop.</p>

            <CodeBlock>
  {`
  for i = 1 to n: # i = 1
      for j = 1 to n - i: # j = 2
          if A[j] > A[j+1]: # A[j] = A[2] = 8, A[j+1] = A[3] = 3
              swap(A[j], A[j+1]) # 8 is greater than 3, so swap
  `}
            </CodeBlock>

            <p>
              Now the array reads: <span className="inline-code"> [4, 3, 8]</span>.
            </p>

            <p>
              The inner loop stops one before the end, because there are no more
              elements that need to be compared. Now we move on to the second
              iteration of the outer loop, which begins the second set of
              iterations of the inner loop.
            </p>

            <CodeBlock>
  {`
  for i = 1 to n: # i = 2
      for j = 1 to n - i: # j = 1, n - i = 1
          if A[j] > A[j+1]: # A[j] = A[1] = 4, A[j+1] = A[2] = 3
              swap(A[j], A[j+1]) # 4 is greater than 3, so swap
  `}
            </CodeBlock>

            <p>
              Now the array reads: <span className="inline-code"> [3, 4, 8].</span>
            </p>

            <p>
              The next iteration of the inner loop does not run. This is because
              the next iteration would be for j = 2 to 1, which is not possible
              (empty range), so it terminates.
            </p>

            <p>
              Then the outer loop would begin again, with i = 3. But note where
              the issue would be:
            </p>

            <CodeBlock>
  {`
  for i = 1 to n: # i = 3
      for j = 1 to n - i: # j = 1, n - i = 0
  `}
            </CodeBlock>

            <p>
              In this final iteration of the outer loop, regardless of
              <span className="inline-code"> j</span>'s value, the inner loop does not
              run. This is because the endpoint of the loop will always be 0, so
              the start point would be greater than the endpoint, resulting in an
              empty range. So the final iteration of the outer loop is wasted.
            </p>

            <p>Therefore, the code is functionally equivalent to:</p>

            <CodeBlock>
  {`
  for i = 1 to n - 1:
      for j = 1 to n - i:
          if A[j] > A[j+1]:
              swap(A[j], A[j+1])
  `}
            </CodeBlock>

            <p>
              Some pseudocodes include the wasted iteration, while some don't. But
              seeing it written both ways, you can understand why it stops at one
              before <span className="inline-code"> n</span> -- it's because the last
              iteration is functionally useless.
            </p>

            <p>
              Enter a list of 2-10 numbers, separated by commas with no spaces.
              Then press play to see how the bubble sort animation works on the
              list, step-by-step.
            </p>

            <div className="animation-container">
              <input
                id="number-list-input"
                className="animation-input"
                type="text"
                placeholder="Enter list of 2-10 numbers"
              />

              <div id="animation-btn-section">
                <button className="play-btn animation-btns">
                  <i className="fa-solid fa-play"></i> Play
                </button>
                <button className="complete-btn animation-btns non-play-btns">
                  Complete!
                </button>
                <button className="pause-btn animation-btns non-play-btns">
                  <i className="fa-solid fa-pause"></i> Pause
                </button>
                <button className="resume-btn animation-btns non-play-btns">
                  <i className="fa-solid fa-eject"></i> Resume
                </button>
                <button className="reset-btn animation-btns non-play-btns">
                  <i className="fa-solid fa-stop"></i> Reset
                </button>
              </div>

              <p className="invalid-list-msg invalid-input-msg">&nbsp;</p>

              <div className="speed-btn-section hidden-responsive">
                <p id="speed-text">
                  <span className="select-or-change">Select</span> speed:
                </p>
                <div className="speed-btn-container">
                  <button className="slow-btn speed-btns inactive">Slow</button>
                  <button className="medium-btn speed-btns inactive">Medium</button>
                  <button className="fast-btn speed-btns inactive">Fast</button>
                  <button className="fastest-btn speed-btns inactive">Fastest</button>
                </div>
              </div>

              <div id="code-animation">
                <div id="pseudocode-animate" className="manual-code-block">
                  <p>
                    A = <span className="given-arr"></span>
                    <span className="arrow-1 arrows">
                      <i className="fa-solid fa-arrow-left"></i>
                    </span>
                  </p>
                  <p>
                    n = length(A)
                    <span className="arrow-2 arrows">
                      <i className="fa-solid fa-arrow-left"></i>
                    </span>
                  </p>
                  <p>
                    <span className="code-keyword">for</span> i =
                    <span className="num">1</span> to n:
                    <span className="arrow-3 arrows">
                      <i className="fa-solid fa-arrow-left"></i>
                    </span>
                  </p>

                  <p className="indent-one">
                    <span className="code-keyword">for</span> j =
                    <span className="num">1</span> to n-i:
                    <span className="arrow-4 arrows">
                      <i className="fa-solid fa-arrow-left"></i>
                    </span>
                  </p>

                  <p className="indent-two">
                    <span className="code-keyword">if</span> A[j] &#62; A[j+<span
                      className="num"
                      >1</span
                    >]:
                    <span className="arrow-5 arrows">
                      <i className="fa-solid fa-arrow-left"></i>
                    </span>
                  </p>

                  <p className="indent-three">
                    swap(A[j], A[j+<span className="num">1</span>])
                    <span className="arrow-6 arrows">
                      <i className="fa-solid fa-arrow-left"></i>
                    </span>
                  </p>
                </div>
                <div id="variable-changes" className="manual-code-block">
                    <p>n = <span className="n-value num"> </span></p>
                    <p>i = <span className="i-value num lines">&nbsp;</span>  # <span className="outer-loop-iteration loop-time lines">&nbsp;</span> iteration of outer loop </p>
                    <p>j = <span className="j-value-1 num lines">&nbsp;</span>  # <span className="inner-loop-iteration loop-time lines">&nbsp;</span> iteration of inner loop </p>
                    <p>n - i = <span className="n-minus-i num lines"></span></p>
                    <p>A[j] = A[<span className="j-value-2 num lines index">&nbsp;</span>] = <span className="a-j-value num lines"></span></p>
                    <p>A[j + 1] = A[<span className="j-plus-one num lines index">&nbsp;</span>] = <span className="a-j-plus-one num lines"></span></p>
                    <p>Is A[j] &#62; A[j+1]: <span className="is-greater-than lines boolean"></span></p>
                    <p>Swap: <span className="do-swap lines boolean"></span></p>
                    <p>A = <span className="current-arr"></span></p>
                    </div>
              </div>
            </div>

            <p>
              Now, let's discuss bubble sort's
              <span className="emphasis"> time complexity</span>.
            </p>

            <p>
              Bubble sort uses a <span className="emphasis"> nested loop</span>. In a
              worst-case scenario, when the elements are in reverse order, the
              outer and inner loops run the maximum number of times. There would
              be a linear time complexity of O(n) for each individual loop, so we
              multiply O(n) for inner by O(n) for outer.
            </p>

            <p>
              In the average case, the inner loop and outer loop would, on
              average, run proportionally &#920;(n) times, so we would again
              multiply &#920;(n) for inner by &#920;(n) for outer.
            </p>

            <p>
              In a best-case scenario, all the elements are sorted and we are
              using an optimized version of the algorithm that uses a flag to
              terminate the loop when necessary and does not include the wasted
              outer loop iteration.
            </p>

            <p>Example of optimized version:</p>

            <CodeBlock>
  {`
  # Assume A is an array of numbers
  n = length(A)
  for i = 1 to n - 1:
      swapped = False
      for j = 1 to n-i:
          if A[j] > A[j+1]:
              swapped = True
              swap(A[j], A[j+1])
      if not swapped:
          break
  `}
            </CodeBlock>

            <p>
              The outer loop would only need to run once, making its time
              complexity functionally equivalent to an algorithm with a single
              loop (linear).
            </p>

            <p>
              This means that the best-case time complexity is
              <span className="inline-code"> &#937;(n)</span>, the average-case time
              complexity is <span className="inline-code"> &#920;(n&sup2;)</span>, and
              the worst-case time complexity is
              <span className="inline-code"> O(n&sup2;)</span>. The general time
              complexity for the algorithm is
              <span className="inline-code"> O(n&sup2;)</span>.
            </p>
      </PageLayout>
    )
    
}