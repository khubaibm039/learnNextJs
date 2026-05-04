// app/products/[productId]/reviews/page.tsx

"use client"

import { useParams } from "next/navigation"
import Link from "next/link"

const ReviewsList = () => {
    const params = useParams()
    const productId = params.productId

    return (
        <div>
            <h1>Reviews for Product {productId}</h1>
            <Link href={`/products/${productId}/reviews/1`}><h2>Review 1</h2></Link>
            <Link href={`/products/${productId}/reviews/2`}><h2>Review 2</h2></Link>
            <Link href={`/products/${productId}/reviews/3`}><h2>Review 3</h2></Link>
        </div>
    )
}

export default ReviewsList