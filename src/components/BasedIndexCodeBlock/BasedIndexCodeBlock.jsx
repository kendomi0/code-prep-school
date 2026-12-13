import { CodeBlock } from "../CodeBlock.jsx";
import styles from "./BasedIndexCodeBlock.module.css";

export function IndexSwitch({index, handleClick}) {
    return (
        <div className="center-button">
            <button className={`${styles.indexingToggle} ${index == 1 ? styles.oneBasedBtn : styles.zeroBasedBtn}`}onClick={handleClick}>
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