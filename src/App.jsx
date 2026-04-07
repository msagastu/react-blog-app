/* import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
*/

// importing the new css for application 
// import './App.css';

// import the header
// import Header from './components/layout/Header';

// import the footer 
// import Footer from './components/layout/Footer'; 

// import the BlogPoster
// import BlogPost from './components/blog/BlogPost';

// import the Comment Section 
// import Comment from './components/blog/Comment';

// import the extra component - was for the code review and later removed
// import Extra from './components/layout/Extra';



//function App() {
  //return (
    //<div>
      {/* Adding in the Header Section */}
      //<Header />
      
      //<div className="app-container">

      {/* Main Content Section */}
      // <main>

        {/* Adding in the Blog Content */}
       // <BlogPost
        //title="What is Lorem Ipsum?"
       // author="Melissa Sagastume"
        //date="March | 2026"
        //content="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum." 
        ///>

        {/* Adding in the Comment section */}
        // <Comment />         

      // </main> {/* End of main section  */}

      //</div>

      {/* Adding in the Footer  */}
     // <Footer />
   // </div>
    
//  )
//}

// export default App 

// importing the new css for application section
import './App.css';

// importing pages
import {Routes, Route} from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import BlogPostsPage from './pages/BlogPostsPage';
import ContactPage from './pages/ContactPage';
import IndividualPostPage from './pages/IndividualPostPage';

function App(){
  return (
    <div className="app-container">
      <Navbar/>

      <main className="main-container">
      <Routes>

          <Route path="/" element={<BlogPostsPage />} />
          
          {/* <Route path="/post" element={<IndividualPostPage />} /> */}
          <Route path="/post/:postId" element={<IndividualPostPage/>} />
          <Route path="/contact" element={<ContactPage />} />

      </Routes>
      </main>
    </div>
  );
}

export default App;