import { CodeBlock } from "./CodeBlock";

export function IndexSwitch({index, handleClick}) {
    return (
        <div className="center-button">
            <button id="indexing-toggle" className={`${index == 1 ? 'one-based-btn' : 'zero-based-btn'}`}onClick={handleClick}>
                Switch to { index == 1 ? 0 : 1 }-based indexing
            </button>
        </div>
    )
}

export function BasedIndexCodeBlock({zeroBasedCode, oneBasedCode, index}) {
    return (
        <CodeBlock>
            { index == 1 ? oneBasedCode : zeroBasedCode }
        </CodeBlock>
    )
}