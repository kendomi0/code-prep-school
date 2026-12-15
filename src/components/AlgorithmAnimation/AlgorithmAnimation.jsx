import styles from "./AlgorithmAnimation.module.css";
import { useState, useRef } from "react";
import { capitalize } from "../utils.js";

const speeds = ["slow", "medium", "fast", "fastest"]

export function Arrow() {
  return (
    <i className="fa-solid fa-arrow-left"></i>
  )
}

const errorMessages = {
    invalidLength: "Enter between 2 and 10 numbers",
    invalidChar: "Enter only numbers and commas",
};

function parseInput(input) {
    if (!input)
        return errorMessages["invalidLength"] ?? "";

    if (input.length > 0 && !/^[0-9,]+$/.test(input)) {
        console.log("invalid char")
        return errorMessages["invalidChar"] ?? "";
    }

    const splitInput = input.split(",");
    const inputArr = splitInput.filter((element) => element.length > 0);

    if (inputArr.length < 2 || inputArr.length > 10) {
        console.log("invalid length");
      return errorMessages["invalidLength"] ?? "";
    }

    return inputArr.map((num) => Number(num));
}


export function AlgorithmAnimation({pseudocode, variableChanges, generateSteps}) {
    const refElement = useRef();
    const [state, setState] = useState("inactive");
    const [speed, setSpeed] = useState(null);
    const [isValid, setValid] = useState(false);
    const [input, setInput] = useState(null);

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
            generateSteps(input);
        }
    }

    function handleChange(e) {
        const result = parseInput(e.currentTarget.value)
        setValid((Array.isArray(result)))
        setInput(e.currentTarget.value)
    }

    return (
        <div className="animation-container">
            <input
            className={`${styles.numberListInput} animation-input`}
            type="text"
            ref={refElement}
            onChange={handleChange}
            />

            <div className={styles.animationBtnSection}>
                <button onClick={() => handleStateButtonClick("ready")} className={`${styles.animationBtns} ${isInactive || isReady ? '': 'hidden'} ${isValid ? '' : 'inactive'}`} disabled={!isValid} style={{cursor: isValid ? 'pointer' : 'not-allowed'}}>
                    { isValid ? <span><i className="fa-solid fa-play"></i> Play</span> : parseInput(input) }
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