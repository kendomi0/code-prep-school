import { Link } from 'react-router-dom';

export function LandingPage() {
    return (
        <>
            <main>
                <div id="landing-page-main-text">
                <p id="tagline">Make algorithms feel as intuitive as addition.</p>

                <p id="site-description">
                    One <span style={{ fontStyle: "italic" }}>interactive</span> step at a
                    time.
                </p>

                <div id="landing-page-button-container">
                    <Link to="/time-complexity-basics" className="landing-page-button">
                    <div className="landing-page-button-text">
                        <p className="landing-page-button-title">Time Complexity</p>
                        <svg
                        className="landing-page-button-icon"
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
                    <p className="landing-page-button-description">
                        Learn what contributes to a code's runtime.
                    </p>
                    </Link>

                    <a className="landing-page-button" data-link="intro-to-algorithms">
                    <div className="landing-page-button-text">
                        <p className="landing-page-button-title">Algorithms</p>
                        <svg
                        className="landing-page-button-icon"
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
                    <p className="landing-page-button-description">
                        Learn how sorting and searching works, line by line.
                    </p>
                    </a>
                </div>
                </div>
            </main>
        </>
    )
}