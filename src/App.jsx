import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DesktopHeader } from "./components/DesktopHeader.jsx";
import { LandingPage } from "./pages/LandingPage.jsx";
import { Wrapper } from "./components/Wrapper.jsx";
import { Footer } from "./components/Footer.jsx";
import { TimeComplexityBasics } from "./pages/time-complexity-basics/TimeComplexityBasics.jsx";
import { BuiltInMethods } from "./pages/BuiltInMethods.jsx";
import { ConstantTimeComplexity } from "./pages/ConstantTimeComplexity.jsx";
import { LinearTimeComplexity } from "./pages/LinearTimeComplexity.jsx";
import { QuadraticTimeComplexity } from './pages/QuadraticTimeComplexity.jsx';
import { TimeComplexityQuiz } from './pages/TimeComplexityQuiz.jsx';
import { IntroToAlgorithms } from './pages/IntroToAlgorithms.jsx';
import { InsertionSort } from './pages/InsertionSort.jsx';
import { BubbleSort } from './pages/bubble-sort/BubbleSort.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <Wrapper>
                <DesktopHeader />
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/time-complexity-basics" element={<TimeComplexityBasics />} />
                        <Route path="/built-in-methods" element={<BuiltInMethods />} />
                        <Route path="/constant-time-complexity" element={<ConstantTimeComplexity />} />
                        <Route path="/linear-time-complexity" element={<LinearTimeComplexity />} />
                        <Route path="/quadratic-time-complexity" element={<QuadraticTimeComplexity />} />
                        <Route path="/time-complexity-quiz" element={<TimeComplexityQuiz />} />
                        <Route path="/intro-to-algorithms" element={<IntroToAlgorithms />} />
                        <Route path="/insertion-sort" element={<InsertionSort/>} />
                        <Route path="/bubble-sort" element={<BubbleSort />} />
                    </Routes>
                <Footer />
            </Wrapper>
        </BrowserRouter>
    )
}