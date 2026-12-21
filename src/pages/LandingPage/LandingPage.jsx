import { Link } from 'react-router-dom';
import styles from "./LandingPage.module.css";

export function LandingPage() {
    return (
        <>
            <main>
                <div className={styles.landingPageMainText}>
                <p className={styles.tagline}>Make algorithms feel as intuitive as addition.</p>

                <p className={styles.siteDescription}>
                    One <span style={{ fontStyle: "italic" }}>interactive</span> step at a
                    time.
                </p>

                <div className={styles.landingPageButtonContainer}>
                    <Link to="/time-complexity-basics" className={styles.landingPageButton}>
                    <div className={styles.landingPageButtonText}>
                        <p className={styles.landingPageButtonTitle}>Time Complexity</p>
                        <svg
                        className={styles.landingPageButtonIcon}
                        xmlns="http://www.w3.org/2000/svg"
                        width="1.5em"
                        height="1.5em"
                        viewBox="0 0 24 24"
                        >
                        <path d="M0 0h24v24H0z" fill="none" />
                        <path
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 12h16m-7-7l7 7l-7 7"
                        />
                        </svg>
                    </div>
                    <p className={styles.landingPageButtonDescription}>
                        Learn what contributes to a code's runtime.
                    </p>
                    </Link>

                    <Link to="/intro-to-algorithms" className={styles.landingPageButton}>
                    <div className={styles.landingPageButtonText}>
                        <p className={styles.landingPageButtonTitle}>Algorithms</p>
                        <svg
                        className={styles.landingPageButtonIcon}
                        xmlns="http://www.w3.org/2000/svg"
                        width="1.5em"
                        height="1.5em"
                        viewBox="0 0 24 24"
                        >
                        <path d="M0 0h24v24H0z" fill="none" />
                        <path
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 12h16m-7-7l7 7l-7 7"
                        />
                        </svg>
                    </div>
                    <p className={styles.landingPageButtonDescription}>
                        Learn how sorting and searching works, line by line.
                    </p>
                    </Link>
                </div>
                </div>
            </main>
        </>
    )
}