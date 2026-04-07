function BlogPost({title,author,date,content}) {
    return (
        <div className="blog-card">
            <h2>{title}</h2>
            <p className="blog-content">{content}</p>

            <hr></hr>
            <div className="blog-credentials">
            <p>Author: {author}</p>
            <p>Date: {date}</p>
            </div>

            
        </div>
    );
}

export default BlogPost;