import styles from "./AlgorithmAnimation.module.css";
import { useState } from "react";
import { capitalize } from "../utils.js";

const speeds = ["slow", "medium", "fast", "fastest"]

export function Arrow() {
  return (
    <i className="fa-solid fa-arrow-left"></i>
  )
}

export function AlgorithmAnimation({pseudocode, variableChanges}) {
    const [state, setState] = useState("inactive");

    const [speed, setSpeed] = useState(null);

    const isInactive = state == "inactive";

    const isReady = state == "ready";

    const isPlaying = state == "playing";

    const isPaused = state == "paused";

    const isResumed = state == "resumed";

    const isCompleted = state == "completed";

    function handleStateButtonClick(givenState) {
        setState(givenState);
    }

    function handleSpeedButtonClick(speed) {
        setSpeed(speed);
        if (isReady) {
            setState("playing");
        }
    }

    return (
        <div className="animation-container">
            <input
            className={`${styles.numberListInput} animation-input`}
            type="text"
            />

            <div className={styles.animationBtnSection}>
                <button onClick={() => handleStateButtonClick("ready")} className={`${styles.animationBtns} ${isInactive || isReady ? '': 'hidden'}`}>
                    <i className="fa-solid fa-play"></i> Play
                </button>
                <button className={`${styles.completeBtn} ${styles.animationBtns} ${isCompleted ? '' : 'hidden'}`}>
                    Complete!
                </button>
                <button onClick={() => handleStateButtonClick("paused")} className={`${styles.animationBtns} ${isResumed || isPlaying ? '' : 'hidden'}`}>
                    <i className="fa-solid fa-pause"></i> Pause
                </button>
                <button onClick={() => handleStateButtonClick("resumed")} className={`${styles.animationBtns} ${isPaused ? '': 'hidden'}`}>
                    <i className="fa-solid fa-eject"></i> Resume
                </button>
                <button onClick={() => handleStateButtonClick("inactive")} className={`${styles.animationBtns} ${!isInactive && !isReady ? '': 'hidden'}`}>
                    <i className="fa-solid fa-stop"></i> Reset
                </button>
            </div>

            <p className={`${styles.invalidListMsg} invalid-input-msg`}>&nbsp;</p>

            <div className={`${styles.speedBtnSection} ${!isInactive & !isCompleted ? '': 'hidden'}`}>
                <p className={styles.speedText}>
                    {isReady ? 'Select': 'Change'} speed:
                </p>
                <div className={styles.speedBtnContainer}>
                    {speeds.map((s) => (
                        <button key={s} onClick={() => handleSpeedButtonClick(s)} className={`${styles[`${s}Btn`]} ${styles.speedBtns} ${speed == s ? '': 'inactive'}`} disabled={speed == s}>{capitalize(s)}</button>
                    ))}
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