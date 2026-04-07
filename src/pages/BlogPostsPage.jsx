/* This page should display all blog posts in a list, similar to your previous implementation. It should link to individual blog posts. */

import { Link } from "react-router-dom";

// we're adding imports at the top of our file in order to bring in the proper tools
import React, {useState, useEffect} from "react";

// create the function
function BlogPostsPage() {

    // now inside, we create a place to concurrently hold the list of posts
    const[posts,setPosts] = useState([]);
    
    // useEffects 
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) => response.json())
            .then((data) => { 
                setPosts(data);
        })    
        .catch((error) => console.error('Error fetching posts:', error));
    }, []);


    return (
        <div>
            <main> 
                <h1>Blog Post Feed</h1>
                {/* This will create a loop, every 'post' in 'posts"*/}
                <div className="TBH">
                    {posts.map((post) => (
                        <div key={post.id} className="TBH_PREVIEW">
                            <h3>Title: {post.title}</h3>
                            <p><strong>Content: </strong>{post.body.substring(0,1000)}</p>

                            <Link to={`/post/${post.id}`}>Read More About It</Link>

                            <hr />
                        </div>
                    ))}
                </div>
                
            {/* This was more intutitve then originally thought. */}
            {/* COMMENT OUT: 
            <Link to="/post"> EXTRA EXTRA: Read all about it, click me!!!</Link>
            */}

            </main>
        </div>
    );
}

export default BlogPostsPage;