export function PageLayout({title, children}) {
    return (
        <>
            <title>{title}</title>
            <main>
                <div className="content-container">
                    <div className="page-title">{title}</div>
                    <div className="page-body">{children}</div>
                </div>
            </main>
        </>
    )
}