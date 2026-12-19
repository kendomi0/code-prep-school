import { Link } from 'react-router-dom'
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { capitalizeAllWords } from "../lib/utils.js";

const timeComplexityPages = [
    "time complexity basics", "built-in methods", "constant time complexity", "linear time complexity", "quadratic time complexity", "time complexity quiz"
]

const algorithmsPages = [
    "intro to algorithms", "insertion sort", "bubble sort"
]

const convertToPath = (page) => {
    return "/" + page.toLowerCase().replaceAll(" ", "-")
}

const timeComplexityPaths = Object.fromEntries(
    timeComplexityPages.map(
        (page) => [page, convertToPath(page)]
    )
)

const algorithmsPaths = Object.fromEntries(
    algorithmsPages.map(
        (page) => [page, convertToPath(page)]
    )
)

function NavLinks({category, isMobile}) {
    const categories = {
        timeComplexity: timeComplexityPaths,
        algorithms: algorithmsPaths
    }
    return (
    <>
        {Object.entries(categories[category]).map(
            ([page, path]) => (
                <Link to={path} key={page} className={ isMobile ? 'mobile-nav-item' : 'nav-item' }>{capitalizeAllWords(page)}</Link>
            )
        )}
    </>
    )
}

function MobileHeader() {
    const currentPage = useLocation();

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
                                <NavLinks category="timeComplexity" isMobile={ true } />
                            </div>
                        </div>
                        <div className="mobile-dropdown dropdown-algorithms">
                            <div className="mobile-dropdown-title mobile-even-nav" onClick={() => handleSubdropdownClick("algorithms")}>
                                Algorithms
                                <i className="fa-solid fa-caret-down"></i>
                            </div>
                            <div className="mobile-nav-links"
                            style={{ display: isSubdropdownOpen["algorithms"] ? "block" : "none" }}>
                                <NavLinks category="algorithms" isMobile = { true } />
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
                        <NavLinks category="timeComplexity" isMobile = { false } />
                    </div>
                </div>
                <div className="dropdown dropdown-algorithms">
                    <div className="dropdown-title">
                        Algorithms
                        <i className="fa-solid fa-caret-down"></i>
                    </div>
                    <div className="nav-links">
                        <NavLinks category="algorithms" isMobile = { false } />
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