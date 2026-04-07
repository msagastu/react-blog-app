/*This page should have a simple contact form with fields for the user 
to enter their name, email, and message. The form should not be submitted 
to any backend but should just be rendered to demonstrate the form functionality. */

// create the function 
function ContactPage(){
    return(
        <div>
            <h2>Contact Form</h2>
            <form className="contact-form">
                <input className="contact-item" type="text" placeholder="Name"/>
                <hr />
                <input className="contact-item" type="email" placeholder="Email"/>
                <hr />
                <textarea className="contact-item" placeholder="Leave a message here!"/>
                <hr />
                <button className="contact-button" type="submit">Submit</button>
            </form>
        </div>
    );
}

export default ContactPage;