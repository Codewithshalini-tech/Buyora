"use client";

import Link from "next/link";
import { ShoppingCart, Heart, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full h-[80px] bg-blue-600 border-b flex items-center justify-between px-8 sticky top-0 z-50">
      
      <Link href="/" className="text-3xl font-bold">
        Buyora
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>
      </div>

      <div className="flex items-center gap-5">
        <Heart className="cursor-pointer" />
        <ShoppingCart className="cursor-pointer" />
        <User className="cursor-pointer" />
      </div>
    </nav>
  );
}