import './App.css'
import ProfileCard from './components/ProfileCard';

function App() {
  return (
    <div className="app-container">
      <h1>Meet Our Team</h1>
      <div className="card-container">
        <ProfileCard
          name="Yusuf Kamaldeen"
          image="https://media.istockphoto.com/id/640021202/photo/portrait-of-a-cheerful-young-man.jpg?s=1024x1024&w=is&k=20&c=i7PSe3-kvpmUeVeVEObvQhXqEwLCkeULlyIqyb8v5uM="
          description="Frontend Developer who loves building interactive UIs."
        />
        <ProfileCard
          name="Mubarak Abdulkadir"
          image="https://media.istockphoto.com/id/2194078950/photo/profile-picture-of-smiling-confident-arabic-businessman.jpg?s=1024x1024&w=is&k=20&c=_tO3RJxSnpUySXAeme8dyPaBi-plv0tizrtn_a2Pqt8="
          description="Backend Developer with a passion for APIs and databases."
        />
        <ProfileCard
          name="Aisha Adam"
          image="https://media.istockphoto.com/id/2162083704/photo/creative-portrait-and-happy-business-woman-in-office-company-or-startup-workplace-with-bokeh.jpg?s=1024x1024&w=is&k=20&c=X6uBqwKmAOhjFdW6nrogwx3Xs6Rh4Z8TcKRsKQo6e4o="
          description="UI/UX Designer focused on creating beautiful user experiences."
        />
      </div>
    </div>
  );
}

export default App;