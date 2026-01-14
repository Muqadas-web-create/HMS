// import React, { useEffect, useState } from "react";
// import userImg from "../../img/users/1668590377.png";

// function Reviews({ roomId }) {
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     rating: 5,
//     review: "",
//   });

//   /* ======================
//      FETCH REVIEWS (GET)
//      ====================== */
//   useEffect(() => {
//     if (!roomId) return;

//     fetch(`https://hms.itscripto.com/api/rooms/${roomId}/reviews`)
//       .then((res) => res.json())
//       .then((result) => {
//         setReviews(result.data || []);
//       })
//       .catch(() => setError("Failed to load reviews"));
//   }, [roomId]);

//   /* ======================
//      HANDLE INPUT
//      ====================== */
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   /* ======================
//      POST REVIEW
//      ====================== */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     const payload = {
//       room_id: roomId,
//       user_id: null, // guest user
//       name: formData.name,
//       email: formData.email,
//       rating: Number(formData.rating),
//       review: formData.review,
//       status: 1,
//     };

//     try {
//       const res = await fetch(
//         `https://hms.itscripto.com/api/rooms/${roomId}/reviews`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );

//       const result = await res.json();

//       if (!res.ok) throw new Error(result.message);

//       // add new review instantly
//       setReviews((prev) => [result.data, ...prev]);

//       setFormData({
//         name: "",
//         email: "",
//         rating: 5,
//         review: "",
//       });
//     } catch (err) {
//       setError(err.message || "Review submit failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="mb-4">
//       <h5 className="text-xl font-semibold mb-4">Reviews</h5>

//       {/* ======================
//           REVIEWS LIST
//           ====================== */}
//       {reviews.length === 0 && (
//         <p className="text-gray-500">No reviews yet.</p>
//       )}

//       {reviews.map((item, index) => (
//         <div key={index} className="flex items-start mb-4">
//           <img
//             src={userImg}
//             alt="user"
//             className="w-12 h-12 rounded-full mr-3"
//           />
//           <div>
//             <h6 className="font-semibold">
//               {item.name}
//               <span className="text-gray-500 text-sm ml-2">
//                 {item.created_at?.slice(0, 10)}
//               </span>
//             </h6>

//             <div className="text-yellow-500">
//               {"★".repeat(item.rating)}
//               {"☆".repeat(5 - item.rating)}
//             </div>

//             <p className="text-[#6c757d]">{item.review}</p>
//           </div>
//         </div>
//       ))}

//       {/* ======================
//           ADD REVIEW FORM
//           ====================== */}
//       <form onSubmit={handleSubmit} className="mt-6 space-y-3">
//         <input
//           type="text"
//           name="name"
//           placeholder="Your Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//           className="w-full border px-3 py-2"
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Your Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//           className="w-full border px-3 py-2"
//         />

//         <select
//           name="rating"
//           value={formData.rating}
//           onChange={handleChange}
//           className="w-full border px-3 py-2"
//         >
//           {[5, 4, 3, 2, 1].map((r) => (
//             <option key={r} value={r}>
//               {r} Stars
//             </option>
//           ))}
//         </select>

//         <textarea
//           name="review"
//           placeholder="Write your review"
//           value={formData.review}
//           onChange={handleChange}
//           required
//           className="w-full border px-3 py-2"
//         />

//         {error && <p className="text-red-500">{error}</p>}

//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-[#FEA116] text-white px-6 py-2 font-bold"
//         >
//           {loading ? "Submitting..." : "Submit Review"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Reviews;








// import React, { useEffect, useState } from "react";
// import userImg from "../../img/users/1668590377.png"; // user avatar

// function Reviews({ roomId }) {
//   const [reviews, setReviews] = useState([]); 
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     rating: 5,
//     review: "",
//   });

//   /* ======================
//      FETCH REVIEWS (GET)
//   ====================== */
//   const fetchReviews = async () => {
//     if (!roomId) return;
//     try {
//       const res = await fetch(`https://hms.itscripto.com/api/rooms/5/reviews`);
//       const result = await res.json();

//       // handle normal or paginated response
//       if (Array.isArray(result?.data?.data)) {
//         setReviews(result.data.data.reverse()); 
//       } else if (Array.isArray(result?.data)) {
//         setReviews(result.data.reverse());
//       } else {
//         setReviews([]);
//       }
//     } catch (err) {
//       setError("Failed to load reviews");
//       setReviews([]);
//     }
//   };

//   useEffect(() => {
//     fetchReviews();
//   }, [roomId]);

//   /* ======================
//      HANDLE INPUT
//   ====================== */
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   /* ======================
//      SUBMIT REVIEW (POST)
//   ====================== */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     const payload = {
//       room_id: 5, // required to prevent 500 error
//       user_id: null, // guest user
//       name: formData.name,
//       email: formData.email,
//       rating: Number(formData.rating),
//       review: formData.review,
//       status: 1,
//     };

//     try {
//       const res = await fetch(`https://hms.itscripto.com/api/rooms/5/reviews`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const result = await res.json();

//       if (!res.ok) throw new Error(result.message || "Submit failed");

//       // prepend new review immediately
//       if (result?.data) {
//         setReviews(prev => [result.data, ...prev]);
//       } else if (result?.data?.data?.length) {
//         setReviews(prev => [...result.data.data, ...prev]);
//       }

//       setFormData({ name: "", email: "", rating: 5, review: "" });
//     } catch (err) {
//       setError(err.message || "Review submit failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="mb-6">
//       <h5 className="text-xl font-semibold mb-4">Reviews</h5>

//       {/* REVIEWS LIST */}
//       {reviews.length === 0 && <p className="text-gray-500">No reviews yet.</p>}

//       {reviews.map((item, index) => (
//         <div key={index} className="flex items-start mb-4">
//           <img src={userImg} alt="user" className="w-12 h-12 rounded-full mr-3" />
//           <div>
//             <h6 className="font-semibold">
//               {item.name}
//               <span className="text-gray-500 text-sm ml-2">
//                 {item.created_at?.slice(0, 10)}
//               </span>
//             </h6>

//             <div className="text-yellow-500">
//               {"★".repeat(item.rating || 0)}
//               {"☆".repeat(5 - (item.rating || 0))}
//             </div>

//             <p className="text-[#6c757d]">{item.review}</p>
//           </div>
//         </div>
//       ))}

//       {/* ADD REVIEW FORM */}
//       <form onSubmit={handleSubmit} className="mt-6 space-y-3">
//         <input
//           type="text"
//           name="name"
//           placeholder="Your Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//           className="w-full border px-3 py-2"
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Your Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//           className="w-full border px-3 py-2"
//         />

//         <select
//           name="rating"
//           value={formData.rating}
//           onChange={handleChange}
//           className="w-full border px-3 py-2"
//         >
//           {[5, 4, 3, 2, 1].map(r => (
//             <option key={r} value={r}>{r} Stars</option>
//           ))}
//         </select>

//         <textarea
//           name="review"
//           placeholder="Write your review"
//           value={formData.review}
//           onChange={handleChange}
//           required
//           className="w-full border px-3 py-2"
//         />

//         {error && <p className="text-red-500">{error}</p>}

//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-[#FEA116] text-white px-6 py-2 font-bold"
//         >
//           {loading ? "Submitting..." : "Submit Review"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Reviews;

import React, { useEffect, useState } from "react";
import userImg from "../../img/users/1668590377.png"; // default user avatar

function Reviews({ roomId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 5,
    review: "",
  });

  // ======================
  // FETCH REVIEWS (GET)
  // ======================
 const fetchReviews = async () => {
  if (!roomId) return;

 
  try {
    const res = await fetch(
      `https://hms.itscripto.com/api/rooms/${roomId}/reviews`);

    const result = await res.json();

    if (result?.data?.data && Array.isArray(result.data.data)) {
      setReviews([...result.data.data].reverse());
    } else {
      setReviews([]);
    }
  } catch (err) {
    console.error(err);
    setError("Failed to load reviews");
    setReviews([]);
  }
};


  useEffect(() => {
    fetchReviews();
  }, [roomId]);

  // ======================
  // HANDLE INPUT CHANGE
  // ======================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ======================
  // SUBMIT REVIEW (POST)
  // ======================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

   console.log("FORM DATA CHECK 👉", {
    name: formData.name,
    email: formData.email,
    rating: formData.rating,
    review: formData.review,
  });

    const payload = {
      room_id: Number(roomId),
      user_id: null, // guest user
      name: formData.name.trim(),
      email: formData.email.trim(),
      rating: Number(formData.rating),
      review: formData.review.trim(),
      status: 1,
    };
        const token = localStorage.getItem('authToken')
    try {
      const res = await fetch(`https://hms.itscripto.com/api/rooms/${roomId}/reviews`, {
        method: "POST",
       headers: {
        "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();

      let result;
      try {
        result = JSON.parse(text);
      } catch {
        console.error("Invalid JSON from server:", text);
        throw new Error("Server error: Invalid response");
      }

      if (!res.ok) throw new Error(result.message || "Submit failed");

      if (result.data) setReviews(prev => [result.data, ...prev]);

      // Reset form
      setFormData({ name: "", email: "", rating: 5, review: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6">
      <h5 className="text-xl font-semibold mb-4">Reviews</h5>

      {/* Reviews List */}
      {reviews.length === 0 && <p className="text-gray-500">No reviews yet.</p>}

      {reviews.map((item, index) => (
        <div key={index} className="flex items-start mb-4">
          <img src={userImg} alt="user" className="w-12 h-12 rounded-full mr-3" />
          <div>
            <h6 className="font-semibold">
              {item.name}
              <span className="text-gray-500 text-sm ml-2">
                {item.created_at?.slice(0, 10)}
              </span>
            </h6>

            <div className="text-yellow-500">
              {"★".repeat(item.rating || 0)}
              {"☆".repeat(5 - (item.rating || 0))}
            </div>

            <p className="text-[#6c757d]">{item.review}</p>
          </div>
        </div>
      ))}

      {/* Add Review Form */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2"
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2"
        />

        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          className="w-full border px-3 py-2"
        >
          {[5, 4, 3, 2, 1].map(r => (
            <option key={r} value={r}>{r} Stars</option>
          ))}
        </select>

        <textarea
          name="review"
          placeholder="Write your review"
          value={formData.review}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2"
        />

        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-[#FEA116] text-white px-6 py-2 font-bold"
        >
          {loading ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </div>
  );
}

export default Reviews;
