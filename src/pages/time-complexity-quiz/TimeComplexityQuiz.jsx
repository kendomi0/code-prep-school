import { PageLayout } from "../../components/PageLayout.jsx";
import { CodeBlock } from "../../components/CodeBlock.jsx";

export function TimeComplexityQuiz() {
    return (
        <>
            <PageLayout title="Time Complexity Quiz">
                <div className="question" data-qid="q1">
                <p className="q-title">
                1. What is the time complexity of the given code?
                </p>
                <CodeBlock>
    {`
    tongue_twister = "Peter Piper picked a peck of pickled peppers."
    print(tongue_twister.count("p"))
    `}
                </CodeBlock>

                <input type="radio" name="q1" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q1" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q1" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>

            <div className="question" data-qid="q2">
                <p className="q-title">
                2. What is the time complexity of the given code?
                </p>
                <CodeBlock>
    {`
    num = 100
    while num < 50:
        print("Num is less than 50")
    `}
                </CodeBlock>

                <input type="radio" name="q2" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q2" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q2" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>

            <div className="question" data-qid="q3">
                <p className="q-title">
                3. What is the time complexity of the given code?
                </p>

        <CodeBlock>
            {`
    state_capitals = {
    "California": "Sacramento",
    "New York": "Albany",
    "Texas": "Austin",
    }
    print(state_capitals["Texas"])
            `}
        </CodeBlock>

                <input type="radio" name="q3" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q3" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q3" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>

            <div className="question" data-qid="q4">
                <p className="q-title">
                4. What is the time complexity of the given code?
                </p>
                <CodeBlock>
    {`
    students = ["Chloe", "Sam", "Sophia", "Marcus"]
    students.insert(0, "Taylor")
    `}
                </CodeBlock>

                <input type="radio" name="q4" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q4" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q4" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>
            <div className="question" data-qid="q5">
                <p className="q-title">
                5. What is the time complexity of the given code?
                </p>
                <CodeBlock>
    {`
    n = 2
    for i in range(n):
        for j in range(5):
            print(i, j)
    `}
                </CodeBlock>

                <input type="radio" name="q5" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q5" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q5" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>

            <div className="question" data-qid="q6">
                <p className="q-title">
                6. What is the time complexity of the given code?
                </p>
                <CodeBlock>
    {`
    name = "Mary "
    middle_name = "Jenny"
    for char in middle_name:
        name += char
    print(name)
    `}
                </CodeBlock>

                <input type="radio" name="q6" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q6" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q6" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>

            <div className="question" data-qid="q7">
                <p className="q-title">
                7. What is the
                <span style={{ fontStyle: "italic" }} >best-case</span> time complexity
                of the given code? Assume target is a random digit from 1-5.
                </p>
                <CodeBlock>
    {`
    for i in range(1, 6):
        if i == target:
            print("Target found")
            break
    `}
                </CodeBlock>

                <input type="radio" name="q7" value="a" /><label>a. &#937;(1)</label
                ><br />
                <input type="radio" name="q7" value="b" /><label>b. &#937;(n)</label
                ><br />
                <input type="radio" name="q7" value="c" /><label
                >c. &#937;(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>

            <div className="question" data-qid="q8">
                <p className="q-title">
                8. What is the time complexity of the given code?
                </p>
                <CodeBlock>
    {`
    shows = ["Breaking Bad", "The Sopranos", "Friends"]
    sitcoms = ["Friends", "Boy Meets World", "Happy Days"]
    for sitcom in sitcoms:
        if sitcom not in shows:
            shows.append(sitcom)
    print(shows)
    `}
                </CodeBlock>

                <input type="radio" name="q8" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q8" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q8" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>

            <div className="question" data-qid="q9">
                <p className="q-title">
                9. What is the time complexity of the given code?
                </p>
                <CodeBlock>
    {`
    grades = [90, 85, 73, 61, 99, 88, 63]
    (max(grades))
    `}
                </CodeBlock>

                <input type="radio" name="q9" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q9" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q9" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>

            <div className="question" data-qid="q10">
                <p className="q-title">
                10. What is the time complexity of the given code?
                </p>
                <CodeBlock>
    {`
    packing_list = {"clothes", "shoes", "passport"}
    if "shoes" in packing_list:
        print("Need to pack shoes")
    `}
                </CodeBlock>
                <input type="radio" name="q10" value="a" /><label>a. O(1)</label
                ><br />
                <input type="radio" name="q10" value="b" /><label>b. O(n)</label
                ><br />
                <input type="radio" name="q10" value="c" /><label
                >c. O(n<sup>2</sup>)</label
                ><br />
                <div className="message"></div>
            </div>
            </PageLayout>
        </>
    )
}