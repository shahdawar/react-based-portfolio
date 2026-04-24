import avatar from "./assets/people-connection.svg";
function Contact() {
  return (
    <>
      <div className="banner">
        <div className="description">
          <h2>Lets connect</h2>
          <h4>Contact us through the given email and Watsapp number.</h4>
          <p className="homepara ">
            <span>Email:</span>
            <br />
            dev@gmail.com <br />
            <span>Watsapp:</span> <br />
            0345-4097398
          </p>
        </div>
        <div className="bannerImage">
          <img src={avatar} alt="an image" className="profileImage" />
        </div>
      </div>
    </>
  );
}
export default Contact;
