// app/products/[productId]/page.tsx

"use client"

import { useParams } from "next/navigation"
import Link from "next/link"        // ← make sure this is imported!

const ProductDetails = () => {
    const params = useParams()
    const productId = params.productId

    return (
        <div>
            <h1>Details about Product {productId}</h1>
            <Link href={`/products/${productId}/reviews`}>See Review</Link>
        </div>
    );
}

export default ProductDetails