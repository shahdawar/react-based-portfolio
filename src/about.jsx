import avatar from "./assets/about.svg";
function About() {
  return (
    <>
      <div className="banner">
        <div className="description">
          <h2>About Me!</h2>
          <h3>I am Frontend Developer</h3>
          <p className="homepara ">
            I’m a passionate Frontend Developer focused on building clean,
            responsive, and user-friendly web applications. I specialize in
            HTML, CSS, JavaScript, and React, and I enjoy turning ideas into
            real, interactive digital experiences.
          </p>
        </div>
        <div className="bannerImage">
          <img src={avatar} alt="an image" className="profileImage" />
        </div>
      </div>
    </>
  );
}
export default About;
