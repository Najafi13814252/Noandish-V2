import { Suspense } from "react";

import { getCartCourses } from "@/app/actions/cart";

import CartItemCard from "../_components/cart-item-card";
import CartSummary from "../_components/cart-summary";
import EmptyCart from "../_components/empty-cart";

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:py-12">
      <Suspense fallback={<CartSkeleton />}>
        <CartContent />
      </Suspense>
    </div>
  );
}

async function CartContent() {
  const cartCourses = await getCartCourses();

  const { totalOriginal, totalDiscount, payable } = cartCourses.reduce(
    (sum, course) => {
      const original = course.price;
      const final = course.price - (course.price * course.discount) / 100;

      return {
        totalOriginal: sum.totalOriginal + original,
        totalDiscount: sum.totalDiscount + (original - final),
        payable: sum.payable + final,
      };
    },
    { totalOriginal: 0, totalDiscount: 0, payable: 0 }
  );

  return (
    <>
      {cartCourses.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <section className="flex flex-col gap-4">
            {cartCourses.map((course) => (
              <CartItemCard key={course.id} course={course} />
            ))}
          </section>

          <CartSummary totalOriginal={totalOriginal} totalDiscount={totalDiscount} payable={payable} />
        </div>
      )}
    </>
  );
}

function CartSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
      <section className="flex flex-col gap-4">
        <div className="h-24 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
        <div className="h-24 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
      </section>
      <div className="h-48 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
    </div>
  );
}