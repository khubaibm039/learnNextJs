
import Link from "next/link"

const ProductsLists = () => {
    return (
        <div>
            <div>
                <Link href="/products/1"><h2>Product 1</h2></Link>
                <Link href="/products/2"><h2>Product 2</h2></Link>
                <Link href="/products/3"><h2>Product 3</h2></Link>
                <Link href="/products/4" replace><h2>Product 4</h2></Link>
            </div>
            <div>
                <Link href="/" >
                    Home
                </Link>
            </div>

        </div>
    );
};

export default ProductsLists;