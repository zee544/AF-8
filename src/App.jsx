import NavBar from './components/NavBar';
import Greeting from './components/Greeting';
import Banner from './components/Banner';
import Card from './components/Card';
import Button from './components/Button';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';

export default function App() {
  return (
    <div>
      <NavBar />
      
      <div style={{ padding: '20px' }}>
        <Greeting />
        
        <Banner 
          message="Special Offer: Join our Skill-Sharing Platform Today!" 
          backgroundColor="#4CAF50" 
        />
        
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
          <Card 
            image="https://via.placeholder.com/300x150" 
            title="React Masterclass" 
            description="Learn React from scratch with hands-on projects." 
          />
          <Card 
            image="https://via.placeholder.com/300x150" 
            title="Advanced Spring Boot" 
            description="Build robust REST APIs using Java 21." 
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3>Button Variants</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button label="Primary Action" color="#007BFF" size="large" />
            <Button label="Secondary Action" color="#6C757D" size="normal" />
            <Button label="Danger Action" color="#DC3545" size="normal" />
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h3>What our users say</h3>
          <Testimonial 
            photo="https://via.placeholder.com/60" 
            quote="This application framework lab really helped me understand component reusability!" 
            name="John Doe" 
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}