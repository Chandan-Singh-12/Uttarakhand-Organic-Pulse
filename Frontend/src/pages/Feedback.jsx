import { useState } from "react";
import api from "../services/api";


export default function Feedback() {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");


    const submitFeedback = async () => {
        await api.post("/feedback", { rating, comment });
        alert("Feedback submitted");
    };


    return (
        <div className="p-6 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">Your Feedback</h1>


            <select
                className="w-full border p-2 mb-4"
                onChange={e => setRating(e.target.value)}
            >
                {[1, 2, 3, 4, 5].map(r => (
                    <option key={r} value={r}>{r} Star</option>
                ))}
            </select>


            <textarea
                className="w-full border p-2 mb-4"
                placeholder="Your comments"
                onChange={e => setComment(e.target.value)}
            />


            <button
                onClick={submitFeedback}
                className="w-full bg-green-600 text-white py-2 rounded"
            >
                Submit
            </button>
        </div>
    );
}