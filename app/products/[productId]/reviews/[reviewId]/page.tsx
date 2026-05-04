"use client"

import { useParams } from "next/navigation";

const ReviewDetails = () => {
    const params = useParams()
    const productId = params.productId
    const reviewId = params.reviewId
    return (
        <div>
            <h1>Products {productId}</h1>
            <h1>Review {reviewId}</h1>
        </div>
    );
};

export default ReviewDetails;