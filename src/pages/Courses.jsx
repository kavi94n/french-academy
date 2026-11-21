import LevelPicker from '../components/LevelPicker';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';

function Courses() {
  const { user } = useAuth();
  const { progress } = useProgress();

  return (
    <section className="levels section">
      <div className="section-heading">
        <span>எங்கள் பாடநெறிகள்</span>
        <h2>பிரெஞ்சு மொழிப் பாடங்கள்</h2>
        <p>உங்கள் விருப்பமான மொழி நிலையைத் தேர்ந்தெடுத்து கற்றலைத் தொடங்குங்கள்.</p>
      </div>

      <LevelPicker progress={user ? progress : null} />
    </section>
  );
}

export default Courses;
