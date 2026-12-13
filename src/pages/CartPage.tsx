import { CartContents } from '@/components/cart/CartContents';

export default function CartPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-120px)] max-w-2xl flex-col bg-surface md:my-6 md:min-h-0 md:overflow-hidden md:rounded-3xl md:border md:border-line">
      <h1 className="hidden px-5 pt-5 text-2xl font-extrabold md:block">My Cart</h1>
      <CartContents footerClassName="sticky bottom-16 z-20 md:bottom-0" />
    </div>
  );
}
