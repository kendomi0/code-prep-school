import { Link } from 'react-router-dom'

export function DesktopHeader() {
    return (
        <header>
            <Link to="/" className="title">CodePrepSchool</Link>
            <nav className="nav-dropdown">
                <div className="dropdown" id="dropdown-time-complexity">
                    <div className="dropdown-title">
                        Time Complexity
                        <i className="fa-solid fa-caret-down"></i>
                    </div>
                    <div className="nav-links">
                        <Link to="/time-complexity-basics" className="nav-item">
                            Time Complexity Basics
                        </Link>
                        <a data-link="built-in-methods" className="nav-item">
                            Built-In Methods
                        </a>
                        <a data-link="constant-time-complexity" className="nav-item">
                            Constant Time Complexity
                        </a>
                        <a data-link="linear-time-complexity" className="nav-item">
                            Linear Time Complexity
                        </a>
                        <a data-link="quadratic-time-complexity" className="nav-item">
                            Quadratic Time Complexity
                        </a>
                        <a data-link="time-complexity-quiz" className="nav-item">
                            Time Complexity Quiz
                        </a>
                    </div>
                </div>
                <div className="dropdown" id="dropdown-algorithms">
                    <div className="dropdown-title">
                        Algorithms
                        <i className="fa-solid fa-caret-down"></i>
                    </div>
                    <div className="nav-links">
                        <a data-link="intro-to-algorithms" className="nav-item">
                            Intro to Algorithms
                        </a>
                        <a data-link="insertion-sort" className="nav-item">
                            Insertion Sort
                        </a>
                        <a data-link="bubble-sort" className="nav-item">
                            Bubble Sort
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    )
}