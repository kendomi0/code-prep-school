export function PageLayout({title, children}) {
    return (
        <main>
            <div className="content-container">
                <div className="page-title">{title}</div>
                <div className="page-body">{children}</div>
            </div>
        </main>
    )
}