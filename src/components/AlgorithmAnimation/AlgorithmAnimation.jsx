import styles from "./AlgorithmAnimation.module.css";
import { useState } from "react";

export function Arrow() {
  return (
    <i className="fa-solid fa-arrow-left"></i>
  )
}

export function AlgorithmAnimation({pseudocode, variableChanges}) {
    const [state, setState] = useState("inactive");

    const isInactive = state == "inactive";

    const isPlaying = state == "playing";

    const isPaused = state == "paused";

    const isResumed = state == "resumed";

    const isCompleted = state == "completed";

    function handleClick(givenState) {
        setState(givenState);
    }
    
    return (
        <div className="animation-container">
            <input
            className={`${styles.numberListInput} animation-input`}
            type="text"
            />

            <div className={styles.animationBtnSection}>
                <button onClick={() => handleClick("playing")} className={`${styles.animationBtns} ${isInactive ? '': 'hidden'}`}>
                    <i className="fa-solid fa-play"></i> Play
                </button>
                <button className={`${styles.completeBtn} ${styles.animationBtns} ${isCompleted ? '' : 'hidden'}`}>
                    Complete!
                </button>
                <button onClick={() => handleClick("paused")} className={`${styles.animationBtns} ${isResumed || isPlaying ? '' : 'hidden'}`}>
                    <i className="fa-solid fa-pause"></i> Pause
                </button>
                <button onClick={() => handleClick("resumed")} className={`${styles.animationBtns} ${isPaused ? '': 'hidden'}`}>
                    <i className="fa-solid fa-eject"></i> Resume
                </button>
                <button onClick={() => handleClick("inactive")} className={`${styles.animationBtns} ${!isInactive ? '': 'hidden'}`}>
                    <i className="fa-solid fa-stop"></i> Reset
                </button>
            </div>

            <p className={`${styles.invalidListMsg} invalid-input-msg`}>&nbsp;</p>

            <div className={`${styles.speedBtnSection} ${styles.hiddenResponsive}`}>
                <p className={styles.speedText}>
                    <span className="select-or-change">Select</span> speed:
                </p>
                <div className={styles.speedBtnContainer}>
                    <button className={`${styles.slowBtn} ${styles.speedBtns} inactive`}>Slow</button>
                    <button className={`${styles.mediumBtn} ${styles.speedBtns} inactive`}>Medium</button>
                    <button className={`${styles.fastBtn} ${styles.speedBtns} inactive`}>Fast</button>
                    <button className={`${styles.fastestBtn} ${styles.speedBtns} inactive`}>Fastest</button>
                </div>
            </div>

            <div className={styles.codeAnimation}>
                <div className={`${styles.pseudocodeAnimate} ${styles.manualCodeBlock}`}>
                    {pseudocode}
                </div>
                <div className={`${styles.variableChanges} ${styles.manualCodeBlock}`}>
                    {variableChanges}
                </div>
            </div>
        </div>
    )
}