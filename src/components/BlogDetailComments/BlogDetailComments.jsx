// import React from "react";
// import CommentForm from '../CommentForm/CommentForm.jsx'
// export default function CommentsSection() {
  
//   return (
//     <section className="comment-one py-10 pl-4">
//       {/* Title */}
//       <h3 className="text-2xl font-bold mb-6">2 Comments</h3>

//       {/* Comment 1 */}
//       <div className="comment-one__single flex gap-5 mb-8">
//         <div className="comment-one__image w-20 h-20 flex-shrink-0">
//           <img
//             src="https://html.kodesolution.com/2025/hoteler-html/images/resource/client-3.jpg"
//             alt=""
//             className="w-full h-full object-cover rounded-full"
//           />
//         </div>

//         <div className="comment-one__content">
//           <h3 className="text-xl font-bold mb-2">Kevin Martin</h3>
//           <p className="text-gray-600 mb-4">
//             Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia
//             nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus
//             nulla, sollicitudin at euismod.
//           </p>

//           <a
//             href="#"
//             className="inline-block px-6 py-2 bg-[#AE7D54] text-white font-semibold rounded hover:bg-black transition-all"
//           >
//             Reply
//           </a>
//         </div>
//       </div>

//       {/* Comment 2 */}
//       <div className="comment-one__single flex gap-5 mb-12">
//         <div className="comment-one__image w-20 h-20 flex-shrink-0">
//           <img
//             src="https://html.kodesolution.com/2025/hoteler-html/images/resource/client-2.jpg"
//             alt=""
//             className="w-full h-full object-cover rounded-full"
//           />
//         </div>

//         <div className="comment-one__content">
//           <h3 className="text-xl font-bold mb-2">Sarah Albert</h3>
//           <p className="text-gray-600 mb-4">
//             Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia
//             nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus
//             nulla, sollicitudin at euismod.
//           </p>

//           <a
//             href="#"
//             className="inline-block px-6 py-2 bg-[#AE7D54] text-white font-semibold rounded hover:bg-black transition-all"
//           >
//             Reply
//           </a>
//         </div>
//       </div>





import React, { useState, useEffect } from "react";
import CommentForm from "../CommentForm/CommentForm.jsx";

export default function CommentsSection() {
  const [commentData, setCommentData] = useState([]);

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/blogs/2/comments")
      .then((res) => res.json())
      .then((result) => {
        // If API returns object with "data", use result.data
        const comments = Array.isArray(result) ? result : result.data || [];
        setCommentData(comments);
        console.log("Comments:", comments);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  return (
    <section className="comment-one py-10 pl-4">
      <h3 className="text-2xl font-bold mb-6">{commentData.length} Comments</h3>

      {commentData.length > 0 ? (
        commentData.map((comment) => (
          <div
            key={comment.id}
            className="comment-one__single flex gap-5 mb-8 p-4 border rounded shadow-sm"
          >
            <div className="comment-one__image w-20 h-20 flex-shrink-0">
              <img
                src="https://html.kodesolution.com/2025/hoteler-html/images/resource/client-3.jpg"
                alt={comment.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            <div className="comment-one__content flex-1">
              <h3 className="text-xl font-bold mb-1">{comment.name || "Anonymous"}</h3>
              <p className="text-gray-500 mb-1 text-sm">{comment.email}</p>
              <p className="text-gray-600 mb-2">{comment.comment}</p>
              <p className="text-gray-400 text-xs">
                Posted on: {new Date(comment.created_at).toLocaleString()}
              </p>

              <button className="mt-2 inline-block px-6 py-2 bg-[#AE7D54] text-white font-semibold rounded hover:bg-black transition-all">
                Reply
              </button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500">No comments found.</p>
      )}

      {/* Comment Form */}
      <CommentForm />
    </section>
  );
}
