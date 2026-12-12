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
                        <Link to="/built-in-methods" className="nav-item">
                            Built-In Methods
                        </Link>
                        <Link to="/constant-time-complexity" className="nav-item">
                            Constant Time Complexity
                        </Link>
                        <Link to="/linear-time-complexity" className="nav-item">
                            Linear Time Complexity
                        </Link>
                        <Link to="quadratic-time-complexity" className="nav-item">
                            Quadratic Time Complexity
                        </Link>
                        <Link to="/time-complexity-quiz" className="nav-item">
                            Time Complexity Quiz
                        </Link>
                    </div>
                </div>
                <div className="dropdown" id="dropdown-algorithms">
                    <div className="dropdown-title">
                        Algorithms
                        <i className="fa-solid fa-caret-down"></i>
                    </div>
                    <div className="nav-links">
                        <Link to="/intro-to-algorithms" className="nav-item">
                            Intro to Algorithms
                        </Link>
                        <Link to="/insertion-sort" className="nav-item">
                            Insertion Sort
                        </Link>
                        <a data-link="bubble-sort" className="nav-item">
                            Bubble Sort
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    )
}