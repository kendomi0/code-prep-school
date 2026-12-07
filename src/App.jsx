import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { DesktopHeader } from "./components/DesktopHeader.jsx";
import { LandingPage } from "./pages/LandingPage.jsx";
import { Wrapper } from "./components/Wrapper.jsx";
import { Footer } from "./components/Footer.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <Wrapper>
                <DesktopHeader />
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                    </Routes>
                <Footer />
            </Wrapper>
        </BrowserRouter>
    )
}