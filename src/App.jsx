import { DesktopHeader } from "./components/DesktopHeader.jsx";
import { LandingPage } from "./pages/LandingPage.jsx";
import { Wrapper } from "./components/Wrapper.jsx";
import { Footer } from "./components/Footer.jsx";

export default function App() {
    return (
        <>
            <Wrapper>
                <DesktopHeader />
                <LandingPage />
                <Footer />
            </Wrapper>
        </>
    )
}