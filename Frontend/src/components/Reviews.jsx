export default function Reviews({ reviews }) {
    return (
        <div className="mt-6">
            <h3 className="font-bold mb-2">Customer Reviews</h3>
            {reviews.map((r, i) => (
                <div key={i} className="border p-2 mb-2">
                    ⭐ {r.rating} - {r.comment}
                </div>
            ))}
        </div>
    );
}