import styles from "./AlgorithmAnimation.module.css";
import { useState, useRef, useEffect } from "react";
import { capitalize } from "../../lib/utils.js";

const speeds = {"slow": 2000, "medium": 1000, "fast": 500, "fastest": 200}

export const errorMessages = {
    invalidLength: "Enter between 2 and 10 numbers",
    invalidChar: "Enter only numbers and commas",
};

export const parseInput = (input) => {
    if (!input)
        return errorMessages["invalidLength"] ?? "";

    if (input.length > 0 && !/^[0-9,]+$/.test(input)) {
        return errorMessages["invalidChar"] ?? "";
    }

    const splitInput = input.split(",");
    const inputArr = splitInput.filter((element) => element.length > 0);

    if (inputArr.length < 2 || inputArr.length > 10) {
      return errorMessages["invalidLength"] ?? "";
    }

    return inputArr.map((num) => Number(num));
}

export const addStep = (steps, fn, ...args) => {
  steps.push({ fn, args });
}


export const addGroupedSteps = (steps, fnArr) => {
  steps.push(fnArr);
}


export function AlgorithmAnimation({pseudocode, variableChanges, generateSteps, clear}) {
    const refElement = useRef();
    const [state, setState] = useState("inactive");

    const [speed, setSpeed] = useState(null);

    const speedRef = useRef();
    const stateRef = useRef();

    const [isValid, setValid] = useState(false);
    const [input, setInput] = useState(null);
    const [givenArray, setGivenArray] = useState(null);
    const [steps, setSteps] = useState([]);

    const isInactive = state == "inactive";
    const isReady = state == "ready";
    const isPlaying = state == "playing";
    const isPaused = state == "paused";
    const isResumed = state == "resumed";
    const isCompleted = state == "completed";
    
    const delay = (ms) => new Promise((res) => setTimeout(res, ms));

    useEffect(() => {
        const runInSteps = async () => {
            let aSteps = await steps;
            for (const [index, step] of aSteps.entries()) {
                const currentSpeed = speedRef.current
                const currentState = stateRef.current
                if (step == undefined) {
                    continue;
                }
                if (currentState == 'paused') {
                    break;
                }
                if (currentState == 'inactive') {
                    setSteps([])
                    break;
                }
                if (Array.isArray(step)) {
                    step.forEach(({ fn, args }) => fn(...args));
                } else {
                    step.fn(...step.args);
                }
                await delay(speeds[currentSpeed]);
                aSteps[index] = undefined;
            }
        }

        stateRef.current = state;
        speedRef.current = speed;
        if (steps.length > 0 && (state == 'resumed'|| state == 'playing')) {
            runInSteps()
        }
     }, [steps, state, speed])

    function handleStateButtonClick(givenState) {
        setState(givenState);
        if (givenState == "inactive") {
            setGivenArray(null);
            setSpeed(null);
            clear();
        }
    }

    function handleSpeedButtonClick(givenSpeed) {
        setSpeed(givenSpeed);
        if (isReady) {
            setState("playing");
            setGivenArray(parseInput(input))
            setSteps(generateSteps(parseInput(input), setState));
            }
        }

    function handleChange(e) {
        const inputValue = e.currentTarget.value
        const result = parseInput(inputValue)
        setValid((Array.isArray(result)))
        setInput(inputValue)
    }

    return (
        <div className="animation-container">
            <input
            name="algorithmAnimationInput"
            className={`${styles.numberListInput}`}
            type="text"
            ref={refElement}
            onChange={handleChange}
            disabled={!isInactive}
            />

            <div ref={stateRef} className={styles.animationBtnSection}>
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

            <div className={`${styles.speedBtnSection} ${!isInactive && !isCompleted ? '': 'hidden'}`}>
                <p className={styles.speedText}>
                    {isReady ? 'Select': 'Change'} speed:
                </p>
                <div className={styles.speedBtnContainer}>
                    {Object.keys(speeds).map((s) => (
                        <button key={s} onClick={() => handleSpeedButtonClick(s)} className={`${styles[`${s}Btn`]} ${styles.speedBtns} ${speed == s ? '': 'inactive'}`} style={{ cursor: speed == s ? 'default' : 'pointer' }} disabled={speed == s}>{capitalize(s)}</button>
                    ))}
                </div>
                <div ref={speedRef}></div>
            </div>

            <div className={styles.codeAnimation}>
                    {pseudocode(givenArray)}
                    {variableChanges}
            </div>
        </div>
    )
}