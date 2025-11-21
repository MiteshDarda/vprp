import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Pedagogy from './components/Pedagogy';
import MentorSupport from './components/MentorSupport';
import CourseOfferings from './components/CourseOfferings';
import FeesTables from './components/FeesTables';
import Comparison from './components/Comparison';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Pedagogy />
        <MentorSupport />
        <CourseOfferings />
        <FeesTables />
        <Comparison />
      </main>
      <Footer />
    </div>
  );
}

export default App;
