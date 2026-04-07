/* importing previous post information */

/* This page will display a detailed view of a single blog post, 
with the full content. It should fetch the blog post using its ID 
and display the content. You can use static content this time, but 
all posts needs to be unique (no need to make it dynamic for now). */

// import to useState & USEEFFECTS
import { useState , useEffect } from 'react';

// import useParams to know which posts you want to fetch
import { useParams } from 'react-router-dom';

// importing blog content 
import BlogPost from "../components/blog/BlogPost";

// importing comments/form
// import Comment from "../components/blog/Comment";   
import CommentForm from "../components/blog/CommentForm";

// create the function
function IndividualPostPage() {

    // recieve the id from url 
    const {postId} = useParams();

    // state for data to fetch similiar to what was done previously for comments
    const [post, setPost] = useState(null);
    const [user, setUser] = useState(null);

    // this starts an empty array [], which grows with every comment.
    // setComments, is the way React allows a change to the array.
    const[comments, setComments] = useState([]);

    // We're going to fetch the Post and User Data
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
            .then(response => response.json())
            .then(postData => {
               
                setPost(postData); // -- TESTING LOADING INDICATOR --------------------->

                return fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`);
            })
                .then(response => response.json())
                .then(userData => setUser(userData))
                .catch(error => console.error('Error fetching:', error));

        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
            .then(response => response.json())
            .then(commentData => setComments(commentData))
            .catch(error => console.error("Error fetching:", error ));
        
    }, [postId]);


    /* REPLACING WITH NEW VERSION TO ADD COMMENTS 
    // then we'll add another function to add in a new comment to mater list 
    const addingComments = (name, text) => { const newComments = {name, body: text};
    setComments([...comments,newComments]); // weird ... feature is what allows you to have old comments without deleting new ones.
    };
    */

    const addingComments = (name, text) => {
        if (!name.trim() || !text.trim()) {
            alert("You sorta need to fill in the forms...");
            return;
        }

        const newCommentData = {
            postId: postId,
            name: name, 
            body: text, 
            email: "guest-profile@gmail.com"

        };

        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
            method: 'POST',
            body: JSON.stringify(newCommentData),
            headers: {
                'Content-type' : 'application/json; charset=UTF-8',
            },
        })
        .then((response) => response.json())
        .then((data) => {
            setComments([...comments,data]);
        })
        .catch((error) => console.error("Error: ", error));
    };

    // Bonus Feature: Loading State Indicator
    if ( !post || !user ) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Sorry, our server is out for coffee.....☕︎</p>
            </div>
        )
    }
      

    return(
        <div className="blog-post-container">

            <h1> Individual Blog Postings</h1>

            <hr/>
            {/* Using BlogPost content - static */}
            <BlogPost
                title={post.title}
                author={`${user.name} (${user.email})`}
                date="April || 2026"
                content={post.body}
            />

            <hr />

            <div className="comments-section">
            {/* Using Comments content */}
            <h3>Upload a comment here??</h3>

            <hr />

            {/* We want to pass the current state to the list, if empty show a message */}
            {comments.length === 0 ? (

                <p className="comment-flag">Oh! Boo! There's not a single comment yet. Want to be the first?</p>

            ) : (

                // .map() loop -- possibly the most complex logic I needed help implementing but makes sense in theory more then in the code

                <div className="commenter-list">
                    {comments.map((item,index) => (
                        <div key={index}>
                            <p><strong>Name: </strong> {item.name} </p>

                            {/** Adding this strictly for me because it helps */}
                            <p><strong>Email: </strong>{item.email}</p>

                            <p><strong>Comment: </strong>{item.body || item.text}</p>
                            <hr/>
                        </div>
                    ))}
                </div>
            )}

            {/* Adding in the Comments Form*/} {/* passing function to form */}
            {/* passes the function as a prop, pass addingComments into Comment <form action="" className=""></form> */}
            <CommentForm concateComments={addingComments}/> 
            </div>

        </div>
    );
}

export default IndividualPostPage;