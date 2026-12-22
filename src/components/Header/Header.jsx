import { Link, useLocation } from 'react-router-dom'
import { useState } from "react";
import { capitalizeAllWords } from "../../lib/utils.js";
import styles from "./Header.module.css";

const timeComplexityPages = [
    "time complexity basics", "built-in methods", "constant time complexity", "linear time complexity", "quadratic time complexity", "time complexity quiz"
]

const algorithmsPages = [
    "intro to algorithms", "insertion sort", "bubble sort"
]

export const convertToPath = (page) => {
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

function NavLinks({category, isMobile, handleLinkClick}) {
    const categories = {
        timeComplexity: timeComplexityPaths,
        algorithms: algorithmsPaths
    }
    return (
    <>
        {Object.entries(categories[category]).map(
            ([page, path]) => (
                <Link to={path} key={page} onClick={handleLinkClick} className={ isMobile ? styles.mobileNavItem : styles.navItem }>{capitalizeAllWords(page)}</Link>
            )
        )}
    </>
    )
}

function MobileHeader({currentPage}) {
    const [isDropdownOpen, setDropdownOpen] = useState(false);
    const [isSubdropdownOpen, setSubdropdownOpen] = useState(
        {});

    const handleLinkClick = (e) => {
        const linkPath = e.currentTarget.pathname;
        if (linkPath == currentPage) {
            setDropdownOpen(false);
            setSubdropdownOpen({});
        }
    }

    const handleDropdownClick = (e) => {
        e.stopPropagation();
        setDropdownOpen((!isDropdownOpen));
    }

    const handleSubdropdownClick = (title) => {
        setSubdropdownOpen(
            previous => ({ [title]: !previous[title] })
        )
    }

    return (
            <header className={styles.mobileHeader}>
            <Link to="/" className={styles.mobileTitle} onClick={handleLinkClick}>CodePrepSchool</Link>
            <nav className={styles.mobileNav}>
                <div className={styles.mobileMenuIcon}>
                    <i className="fa-solid fa-bars fa-xl" onClick={handleDropdownClick}></i>
                    <div className={styles.fullMobileDropdown} style={{visibility: isDropdownOpen ? 'visible': 'hidden'}}>
                        <div className={styles.mobileDropdown}>
                            <div className={`${styles.mobileDropdownTitle} ${styles.mobileOddNav}`} onClick={() => handleSubdropdownClick("time complexity")}>
                                Time Complexity
                                <i className="fa-solid fa-caret-down"></i>
                            </div>
                            <div className={styles.mobileNavLinks}
                            style={{ display: isSubdropdownOpen["time complexity"] ? "block" : "none" }}>
                                <NavLinks category="timeComplexity" isMobile={ true } handleLinkClick={handleLinkClick} />
                            </div>
                        </div>
                        <div className={`${styles.mobileDropdown} ${styles.dropdownAlgorithms}`}>
                            <div className={`${styles.mobileDropdownTitle} ${styles.mobileEvenNav}`} onClick={() => handleSubdropdownClick("algorithms")}>
                                Algorithms
                                <i className="fa-solid fa-caret-down"></i>
                            </div>
                            <div className={styles.mobileNavLinks}
                            style={{ display: isSubdropdownOpen["algorithms"] ? "block" : "none" }}>
                                <NavLinks category="algorithms" isMobile = { true } handleLinkClick={handleLinkClick} />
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
        <header className={styles.desktopHeader}>
            <Link to="/" className={styles.title}>CodePrepSchool</Link>
            <nav className={styles.navDropdown}>
                <div className={styles.dropdown}>
                    <div className={styles.dropdownTitle}>
                        Time Complexity
                        <i className="fa-solid fa-caret-down"></i>
                    </div>
                    <div className={styles.navLinks}>
                        <NavLinks category="timeComplexity" isMobile = { false } />
                    </div>
                </div>
                <div className={`${styles.dropdown} ${styles.dropdownAlgorithms}`}>
                    <div className={styles.dropdownTitle}>
                        Algorithms
                        <i className="fa-solid fa-caret-down"></i>
                    </div>
                    <div className={styles.navLinks}>
                        <NavLinks category="algorithms" isMobile = { false } />
                    </div>
                </div>
            </nav>
        </header>
    )
}

export function Header() {
    const pageName = useLocation();
    return (
        <>
            <DesktopHeader />
            <MobileHeader key={pageName.pathname} currentPage={pageName.pathname}/>
        </>
    )
}