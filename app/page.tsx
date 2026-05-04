"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  const handleClick = () => {
        console.log('place your order')
        router.push('/products')
    }


    return (
    <div className="grid grid-cols-1">
    
        
        <h1>Home page</h1>

        <div className="border-t-2">
            <Link href="/blog" >Blog</Link>
        </div>
        <div className="border-t-2">
            <Link href="/products" >products</Link>
        </div>
        <button className="cursor-pointer bg-amber-500 p-2 rounded" onClick={handleClick}>Place order</button>
    </div>

    )
 
}
