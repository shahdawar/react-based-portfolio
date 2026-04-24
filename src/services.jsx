import avatar from "./assets/services.avif";
function Services() {
  return (
    <>
      <div className="banner">
        <div className="description">
          <h2>Services</h2>
          <h3>I offer!</h3>
          <p className="homepara ">
            I offer frontend development services focused on creating modern,
            responsive, and user-friendly websites. From simple landing pages to
            dynamic web applications, I ensure clean design, smooth user
            experience, and high performance across all devices.
          </p>
        </div>
        <div className="bannerImage">
          <img src={avatar} alt="an image" className="profileImage" />
        </div>
      </div>
    </>
  );
}
export default Services;
