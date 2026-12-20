  export function Wrapper({ children}) {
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