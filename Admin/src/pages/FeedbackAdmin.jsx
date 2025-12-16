import { useEffect, useState } from "react";
import api from "../services/adminApi";
import AdminNavbar from "../components/AdminNavbar";

export default function FeedbackAdmin() {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchFeedback = async () => {
    const res = await api.get("/feedback");
    setFeedbacks(res.data);
  };

  const approve = async (id, approved) => {
    await api.put(`/feedback/${id}/approve?approved=${approved}`);
    fetchFeedback();
  };

  const remove = async (id) => {
    await api.delete(`/feedback/${id}`);
    fetchFeedback();
  };

  useEffect(() => { fetchFeedback(); }, []);

  return (
    <div>
      <AdminNavbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Feedback</h1>
        <div className="space-y-4">
          {feedbacks.map(f => (
            <div key={f.id} className="border p-2 bg-white rounded">
              <p><strong>{f.user.email}</strong>: {f.comment}</p>
              <p>Rating: {f.rating}</p>
              <div className="space-x-2 mt-2">
                {!f.approved && <button onClick={()=>approve(f.id,true)} className="bg-green-600 text-white px-2 py-1 rounded">Approve</button>}
                <button onClick={()=>remove(f.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
