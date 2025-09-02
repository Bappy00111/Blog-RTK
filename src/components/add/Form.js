// import Success from "../ui/Success";
// import { useAddVideoMutation } from "../../features/api/apiSlice";
// import TextArea from "../ui/TextArea";
// import TextInput from "../ui/TextInput";

// export default function Form() {
//   const [addVideo, { isLoading, isError, isSuccess }] = useAddVideoMutation();
//   return (
//     <form action="#" method="POST">
//       <div className="shadow overflow-hidden sm:rounded-md">
//         <div className="px-4 py-5 bg-white sm:p-6">
//           <div className="grid grid-cols-6 gap-6">
//             <div className="col-span-6 sm:col-span-3">
//               <TextInput title="Video Title" />
//             </div>

//             <div className="col-span-6 sm:col-span-3">
//               <TextInput title="Author" />
//             </div>

//             <div className="col-span-6">
//               <TextArea title="Description" />
//             </div>

//             <div className="col-span-6">
//               <TextInput title="YouTube Video link" />
//             </div>

//             <div className="col-span-6">
//               <TextInput title="Thumbnail link" />
//             </div>

//             <div className="col-span-6 sm:col-span-6 lg:col-span-2">
//               <TextInput title="Upload Date" />
//             </div>

//             <div className="col-span-6 sm:col-span-3 lg:col-span-2">
//               <TextInput title="Video Duration" />
//             </div>

//             <div className="col-span-6 sm:col-span-3 lg:col-span-2">
//               <TextInput title="Video no of views" />
//             </div>
//           </div>
//         </div>
//         <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
//           <button
//             type="submit"
//             className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-0 focus:ring-offset-0 focus:ring-indigo-500"
//           >
//             Save
//           </button>
//         </div>

//         {/* <Success message="Video was added successfully" /> */}
//       </div>
//     </form>
//   );
// }

import { useState } from "react";
import { useAddVideoMutation } from "../../features/api/apiSlice";
import TextArea from "../ui/TextArea";
import TextInput from "../ui/TextInput";

export default function Form() {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    link: "",
    thumbnail: "",
    date: "",
    duration: "",
    views: "",
  });

  const [addVideo, { isLoading, isError, isSuccess, error }] = useAddVideoMutation();

  // ইনপুট ফিল্ডের ডেটা আপডেট করার জন্য হ্যান্ডলার
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addVideo(formData).unwrap(); // ডেটা সাবমিট করা
      alert("✅ Video added successfully!");
      setFormData({
        title: "",
        author: "",
        description: "",
        link: "",
        thumbnail: "",
        date: "",
        duration: "",
        views: "",
      });
    } catch (err) {
      console.error("❌ Failed to add video:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 bg-white sm:p-6">
          <div className="grid grid-cols-6 gap-6">
            <div className="col-span-6 sm:col-span-3">
              <TextInput
                title="Video Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="col-span-6 sm:col-span-3">
              <TextInput
                title="Author"
                name="author"
                value={formData.author}
                onChange={handleChange}
              />
            </div>

            <div className="col-span-6">
              <TextArea
                title="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="col-span-6">
              <TextInput
                title="YouTube Video Link"
                name="link"
                value={formData.link}
                onChange={handleChange}
              />
            </div>

            <div className="col-span-6">
              <TextInput
                title="Thumbnail Link"
                name="thumbnail"
                value={formData.thumbnail}
                onChange={handleChange}
              />
            </div>

            <div className="col-span-6 sm:col-span-6 lg:col-span-2">
              <TextInput
                title="Upload Date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="col-span-6 sm:col-span-3 lg:col-span-2">
              <TextInput
                title="Video Duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
              />
            </div>

            <div className="col-span-6 sm:col-span-3 lg:col-span-2">
              <TextInput
                title="Video Views"
                name="views"
                value={formData.views}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
        </div>

        {/* Success Message */}
        {isSuccess && <p className="text-green-600 text-center mt-2">✅ Video was added successfully</p>}

        {/* Error Message */}
        {isError && <p className="text-red-600 text-center mt-2">❌ Failed to add video: {error?.message}</p>}
      </div>
    </form>
  );
}

