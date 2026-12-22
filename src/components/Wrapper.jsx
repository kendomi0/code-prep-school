  import { useLocation } from "react-router-dom";
  import { useEffect } from "react";

  export function Wrapper({ children}) {
    const currentPage = useLocation();

    useEffect(() => {
      document.querySelector('body').scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
    });
    }, [currentPage.pathname])

    const wrapperStyle = {
      display: "flex",
      flexDirection: "column",
      minHeight: "100svh",
    }
    return (
            <div style={wrapperStyle}>
                {children}
            </div>
    )
}