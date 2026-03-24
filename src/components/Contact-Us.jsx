const ContactUs = () => {
  return (
    <div className="container my-5">
      <div className="row align-items-center g-5">
        
        {/* Left Side - Form */}
        <div className="col-lg-6">
          <h2 className="mb-4">Get In Touch</h2>
          <p className="text-muted mb-4">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>

          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input 
                type="text" 
                id="name" 
                className="form-control" 
                placeholder="Enter your full name"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input 
                type="email" 
                id="email" 
                className="form-control" 
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea 
                id="message" 
                className="form-control" 
                rows="6"
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100 py-3">
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side - Image */}
        <div className="col-lg-6">
          <div className="text-center">
            <img 
              src="/Service.png"     
              alt="Contact Service" 
              className="img-fluid rounded-4 shadow"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;