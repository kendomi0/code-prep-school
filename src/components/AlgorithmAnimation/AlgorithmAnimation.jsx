import styles from "./AlgorithmAnimation.module.css";

export function Arrow() {
  return (
    <i class="fa-solid fa-arrow-left"></i>
  )
}

export function AlgorithmAnimation({pseudocode, variableChanges}) {
    return (
        <div className="animation-container">
            <input
            className={`${styles.numberListInput} animation-input`}
            type="text"
            placeholder="Enter list of 2-10 numbers"
            />

            <div className={styles.animationBtnSection}>
                <button className={`${styles.animationBtns}`}>
                    <i className="fa-solid fa-play"></i> Play
                </button>
                <button className={`${styles.completeBtn} ${styles.animationBtns} ${styles.nonPlayBtns}`}>
                    Complete!
                </button>
                <button className={`${styles.animationBtns} ${styles.nonPlayBtns}`}>
                    <i className="fa-solid fa-pause"></i> Pause
                </button>
                <button className={`${styles.animationBtns} ${styles.nonPlayBtns}`}>
                    <i className="fa-solid fa-eject"></i> Resume
                </button>
                <button className={`${styles.animationBtns} ${styles.nonPlayBtns}`}>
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