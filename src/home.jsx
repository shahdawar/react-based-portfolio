import "./Home.css";
import avatar from "./assets/avatar.jpg";
function Home() {
  return (
    <>
      <div className="banner">
        <div className="description">
          <h2>I am Shahzeb Ahmad</h2>
          <h3>Frontend Developer</h3>
          <p className="homepara ">
            Frontend developer specializing in responsive and scalable web
            applications, with a strong focus on performance, clean
            architecture, and user-centered design.
          </p>
        </div>
        <div className="bannerImage">
          <img src={avatar} alt="an image" className="profileImage" />
        </div>
      </div>
    </>
  );
}
export default Home;
