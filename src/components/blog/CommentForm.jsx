/* Create the Comment Form component, with Name, Comment, and a submit button */

// import the useState function to track user 
import { useState } from 'react';

// create the function (recieve concat)
function CommentForm({concateComments}) {

    // create a state for fields (name/text)
    const [name, setName] = useState('');
    const [text, setText] = useState('');

    // when the button is clicked, we have to handle the submit button 
    const handleSubmission = (e) => {
        
        // we don't want it to reload, so prevent that 
        e.preventDefault();

        // then if the name and text 
        if (name && text) {

            // we'll send it back to indivpostpoage
            concateComments(name,text);

            // clear name
            setName('');

            // clear text
            setText('');
        }
    };
    return (
        <div className="comment-form-container">
            
            {/* Add the handler for submission */}
            <form className="comment-form" onSubmit={handleSubmission}>

                <input className="comment-item" type="text" placeholder="Name" value={name}
                onChange={(e) => setName(e.target.value)}/>

                <textarea className="comment-item" placeholder="Leave us a Comment?" value={text}
                onChange={(e) => setText(e.target.value)}></textarea>

                <button className="comment-submit"type="submit">Submit</button>

            </form>
        </div>
    );
}

export default CommentForm;