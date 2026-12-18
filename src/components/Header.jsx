import { Link } from 'react-router-dom'
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function MobileHeader() {
    const currentPage = useLocation();

    const subdropdownTitles = ["time complexity", "algorithms"]
    const [isDropdownOpen, setDropdownOpen] = useState(false);
    const [isSubdropdownOpen, setSubdropdownOpen] = useState(
        {});

    const handleDropdownClick = (e) => {
        e.stopPropagation();
        setDropdownOpen((!isDropdownOpen));
    }

    const handleSubdropdownClick = (title) => {
        setSubdropdownOpen(
            previous => ({ [title]: !previous[title] })
        )
    }

    useEffect(() => {
        setDropdownOpen(false);
        setSubdropdownOpen({});
    }, [currentPage]);

    return (
            <header className="mobile-header">
            <Link to="/" className="mobile-title">CodePrepSchool</Link>
            <nav className="mobile-nav">
                <div className="mobile-menu-icon">
                    <i className="fa-solid fa-bars fa-xl" onClick={handleDropdownClick}></i>
                    <div className="full-mobile-dropdown" style={{visibility: isDropdownOpen ? 'visible': 'hidden'}}>
                        <div className="mobile-dropdown">
                            <div className="mobile-dropdown-title mobile-odd-nav" onClick={() => handleSubdropdownClick("time complexity")}>
                                Time Complexity
                                <i className="fa-solid fa-caret-down"></i>
                            </div>
                            <div className="mobile-nav-links"
                            style={{ display: isSubdropdownOpen["time complexity"] ? "block" : "none" }}>
                                <Link to="/time-complexity-basics" className="mobile-nav-item">
                                    Time Complexity Basics
                                </Link>
                                <Link to="/built-in-methods" className="mobile-nav-item">
                                    Built-In Methods
                                </Link>
                                <Link to="/constant-time-complexity" className="mobile-nav-item">
                                    Constant Time Complexity
                                </Link>
                                <Link to="/linear-time-complexity" className="mobile-nav-item">
                                    Linear Time Complexity
                                </Link>
                                <Link to="/quadratic-time-complexity" className="mobile-nav-item">
                                    Quadratic Time Complexity
                                </Link>
                                <Link to="/time-complexity-quiz" className="mobile-nav-item">
                                    Time Complexity Quiz
                                </Link>
                            </div>
                        </div>
                        <div className="mobile-dropdown dropdown-algorithms">
                            <div className="mobile-dropdown-title mobile-even-nav" onClick={() => handleSubdropdownClick("algorithms")}>
                                Algorithms
                                <i className="fa-solid fa-caret-down"></i>
                            </div>
                            <div className="mobile-nav-links"
                            style={{ display: isSubdropdownOpen["algorithms"] ? "block" : "none" }}>
                                <Link to="/intro-to-algorithms" className="mobile-nav-item">
                                    Intro to Algorithms
                                </Link>
                                <Link to="/insertion-sort" className="mobile-nav-item">
                                    Insertion Sort
                                </Link>
                                <Link to="/bubble-sort" className="mobile-nav-item">
                                    Bubble Sort
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

function DesktopHeader () {
    return (
        <header className="desktop-header">
            <Link to="/" className="title">CodePrepSchool</Link>
            <nav className="nav-dropdown">
                <div className="dropdown">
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
                <div className="dropdown dropdown-algorithms">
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
                        <Link to="bubble-sort" className="nav-item">
                            Bubble Sort
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export function Header() {
    return (
        <>
            <DesktopHeader />
            <MobileHeader />
        </>
    )
}