import avatar from "./assets/projects.png";
function Projects() {
  return (
    <>
      <div className="banner">
        <div className="description">
          <h2>Projects</h2>
          <h3>I created so far.</h3>
          <p className="homepara ">
            My projects reflect my journey as a frontend developer, where I
            focus on turning ideas into practical, user-friendly web
            applications. Each project is built with attention to clean design,
            responsive layouts, and efficient functionality using modern
            technologies like HTML, CSS, JavaScript, and React.
          </p>
        </div>
        <div className="bannerImage">
          <img src={avatar} alt="an image" className="profileImage" />
        </div>
      </div>
    </>
  );
}
export default Projects;
