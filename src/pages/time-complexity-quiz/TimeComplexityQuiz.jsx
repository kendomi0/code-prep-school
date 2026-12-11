import { PageLayout } from "../../components/PageLayout.jsx";
import { CodeBlock } from "../../components/CodeBlock.jsx";
import { Quiz } from "../../components/Quiz/Quiz.jsx";

const commonQuestion = "What is the time complexity of the given code?"
const commonAnswers = {
    a: "O(1)",
    b: "O(n)",
    c: "O(n²)"
}

const timeComplexityQnas = {
  q1: {
    question: commonQuestion,
    code: `
    tongue_twister = "Peter Piper picked a peck of pickled peppers."
    print(tongue_twister.count("p"))
    `,
    answers: commonAnswers,
    correct: "b", 
    messages: {
      a: "Not quite. It may seem like the time complexity would be constant because there are no explicitly written loops, but think about what the count() method actually does and how it would do it.",
      b: 'Correct! The time complexity is O(n), because the count() method internally iterates through every character in the object, which is tongue_twister, in order to find the number of total occurrences of the argument ("p") there are.',
      c: "Not quite. There are no nested loops or anything else that would cause a quadratic time complexity.",
    },
  },

  q2: {
    question: commonQuestion,
    code: `
    num = 100
    while num < 50:
        print("Num is less than 50")
    `,
    answers: commonAnswers,
    correct: "a",
    messages: {
      a: "Correct! The time complexity is O(1), because the while loop never executes. Num is 100, and the while loop only runs when num is less than 50.",
      b: "Not quite. Take a second look at the condition of the while loop, and think about whether it would be satisfied.",
      c: "Not quite. There is one while loop in the code, but there is not a loop within a loop.",
    },
  },

  q3: {
    question: commonQuestion,
    code: `
    state_capitals = {
    "California": "Sacramento",
    "New York": "Albany",
    "Texas": "Austin",
    }
    print(state_capitals["Texas"])
    `,
    answers: commonAnswers,
    correct: "a",
    messages: {
      a: "Correct! Accessing a dictionary value using its key has a constant time complexity.",
      b: "Not quite. When you access a dictionary value by key, the code does not have to iterate through the whole dictionary to get to that key:value pair.",
      c: "Not quite. There are no loops in this code.",
    },
  },

  q4: {
    question: commonQuestion,
    code: `
    students = ["Chloe", "Sam", "Sophia", "Marcus"]
    students.insert(0, "Taylor")
    `,
    answers: commonAnswers,
    correct: "b",
    messages: {
      a: "Not quite. The insert() method adds the argument (Taylor) to the list at the given index (0), but think about what happens to the indices of the elements that follow it.",
      b: "Correct! Because 'Taylor' is not inserted at the end of the list, the list's other elements must shift position, which results in an O(n) time complexity.",
      c: "Not quite. There are no loops within a loop that would result in a quadratic time complexity.",
    },
  },

  q5: {
    question: commonQuestion,
    code: `
    n = 2
    for i in range(n):
        for j in range(5):
            print(i, j)
    `,
    answers: commonAnswers,
    correct: "b",
    messages: {
      a: "Not quite. There are loops in this code that are dependent on input size.",
      b: "Correct! The outer loop is dependent on the input size of n, while the inner loop always runs the same number of times (5), so the time complexity is O(5n). We drop the constant to get O(n).",
      c: "Not quite. Note that the range for the inner loop is fixed, not a variable. Consider whether it would still be dependent on input size.",
    },
  },
  q6: {
    question: commonQuestion,
    code: `
    name = "Mary "
    middle_name = "Jenny"
    for char in middle_name:
        name += char
    print(name)
    `,
    answers: commonAnswers,
    correct: "c",
    messages: {
      a: "Not quite. Take a deeper look at what exactly this code is doing.",
      b: "Not quite. There may not be an explicit nested loop, but think about what the line in the loop body does.",
      c: 'Correct! Strings are immutable, so string concatenations do not "add" to strings. Instead, they copy each letter into a new string. Because the time complexity of the outer loop is O(n), and the code inside the loop has a time complexity is O(n), we multiply to get O(n²).',
    },
  },

  q7: {
    question: "What is the best-case time complexity of the given code? Assume target is a random digit from 1-5.",
    code: `
    for i in range(1, 6):
    if i == target:
        print("Target found")
        break
    `,
    answers: {
        a: " Ω(1)",
        b: "Ω(n)",
        c: "Ω(n²)",
    },
    correct: "a",
    messages: {
      a: "Correct! In the best case, target is 1, so the loop only runs once.",
      b: "Not quite. Think about what best-case means, and think about what would occur if the condition is met on the first iteration.",
      c: "Not quite. Consider how many times the code inside the condition would run.",
    },
  },

  q8: {
    question: commonQuestion,
    code: `
    shows = ["Breaking Bad", "The Sopranos", "Friends"]
    sitcoms = ["Friends", "Boy Meets World", "Happy Days"]
    for sitcom in sitcoms:
        if sitcom not in shows:
            shows.append(sitcom)
    print(shows)
    `,
    answers: commonAnswers,
    correct: "c",
    messages: {
      a: "Not quite. Look at the loops in this code, then think about what the code itself does.",
      b: "Not quite. Think about how the code inside the for loop works.",
      c: "Correct! The in operator has a time complexity of O(n), since it internally iterates through every item in the list. Because the in operator is inside a for loop, the full code has a time complexity of O(n²).",
    },
  },

  q9: {
    question: commonQuestion,
    code: `
    grades = [90, 85, 73, 61, 99, 88, 63]
    (max(grades))
    `,
    answers: commonAnswers,
    correct: "b",
    messages: {
      a: "Not quite. Consider the behavior of the built-in method max().",
      b: "Correct! The max() method has a time complexity of O(n), as it internally iterates through every item in the list.",
      c: "Not quite. There are no loops within a loop here.",
    },
  },

  q10: {
    question: commonQuestion,
    code: `
    packing_list = {"clothes", "shoes", "passport"}
    if "shoes" in packing_list:
        print("Need to pack shoes")
    `,
    answers: commonAnswers,
    correct: "a",
    messages: {
      a: "Correct! Set lookup has a constant time complexity.",
      b: "Not quite. Consider the behavior of sets versus lists.",
      c: "Not quite. There are no loops within a loop here.",
    },
  },
};

export function TimeComplexityQuiz() {
    return (
        <>
            <PageLayout title="Time Complexity Quiz">
                <Quiz qnas={timeComplexityQnas} />
            </PageLayout>
        </>
    )
}