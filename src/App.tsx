import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LessonFlow from './pages/LessonFlow';
import RealWorld from './pages/RealWorld';
import Quiz from './pages/Quiz';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LessonFlow />} />
          <Route path="real-world" element={<RealWorld />} />
          <Route path="quiz" element={<Quiz />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
