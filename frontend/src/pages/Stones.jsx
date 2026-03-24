import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const stoneProducts = [
  {
    id: 'ruby-1',
    name: 'Natural Ruby',
    subtitle: 'Manik | Sun Stone',
    image: 'https://www.latelita.com/cdn/shop/articles/img-1764456961418.jpg?v=1764457111&width=2048',
    price: 7999,
    oldPrice: 9299,
    rating: 4.8,
    reviews: 182,
    tag: 'Best Seller',
    carat: '4.25 ct',
    certificate: 'Lab Certified',
  },
  {
    id: 'emerald-1',
    name: 'Premium Emerald',
    subtitle: 'Panna | Mercury Stone',
    image: 'https://www.nektanewyork.com/cdn/shop/articles/0096a4d9-d23e-452b-9bbf-94b08ef66c04.png?v=1759445025&width=1100',
    price: 6599,
    oldPrice: 7699,
    rating: 4.7,
    reviews: 136,
    tag: 'Trending',
    carat: '5.00 ct',
    certificate: 'IGI Verified',
  },
  {
    id: 'yellow-sapphire-1',
    name: 'Yellow Sapphire',
    subtitle: 'Pukhraj | Jupiter Stone',
    image: 'https://images.bhimagold.com/products/stones/images/8bf5d4ab-ef5f-4b41-95a7-07851f6b4cb7-YELLOW-SAPHIRE-GFHM-2221.webp',
    price: 9999,
    oldPrice: 11499,
    rating: 4.9,
    reviews: 211,
    tag: 'Top Rated',
    carat: '5.50 ct',
    certificate: 'Lab Certified',
  },
  {
    id: 'blue-sapphire-1',
    name: 'Blue Sapphire',
    subtitle: 'Neelam | Saturn Stone',
    image: 'https://cdn.shopaccino.com/jewellery/products/blue-sapphire---11-carat-958320_m.jpg?v=556',
    price: 11999,
    oldPrice: 13699,
    rating: 4.6,
    reviews: 97,
    tag: 'Limited',
    carat: '5.10 ct',
    certificate: 'IGI Verified',
  },
]

function Stones() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id)
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  )
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff5cf] via-[#f5d978] to-[#ffe9b8] text-[#3b2406]">
      <section className="mx-auto w-full max-w-[1400px] px-4 pb-8 pt-10 sm:px-6 lg:px-10 lg:pt-14">
        <div className="rounded-3xl border border-[#7e4f00]/20 bg-[linear-gradient(120deg,#6e1200_0%,#8f2307_50%,#b64611_100%)] p-6 text-[#ffe9bd] shadow-2xl sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-block rounded-full border border-[#ffd78b]/40 bg-[#ffffff1f] px-3 py-1 text-[11px] font-semibold tracking-[0.16em]">
                GEMSTONE STORE
              </p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
                Buy Certified Astrology Stones Online
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-[#ffe4b3] sm:text-base">
                Shop kundli-supportive gemstones with certification, transparent pricing, and wearing guidance.
              </p>
            </div>

            <div className="rounded-2xl border border-[#ffd78b]/30 bg-[#ffffff14] px-5 py-4 text-sm">
              <p className="font-semibold">Cart Items: {cartCount}</p>
              <p className="mt-1 text-[#ffe4b3]">Subtotal: Rs. {cartTotal.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1400px] gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#4f2d00] sm:text-3xl">Featured Stones</h2>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a4e1a]">
              Ready To Purchase
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {stoneProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-[#7e4f00]/20 bg-white/60 shadow-lg backdrop-blur"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-56 w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#7e1400] px-3 py-1 text-xs font-bold text-[#ffe8b8]">
                    {product.tag}
                  </span>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8d5b1d]">{product.subtitle}</p>
                  <h3 className="mt-1 text-xl font-bold text-[#4f2d00]">{product.name}</h3>

                  <div className="mt-2 flex items-center gap-2 text-sm text-[#6d4305]">
                    <span>{product.rating} / 5</span>
                    <span className="h-1 w-1 rounded-full bg-[#9d6b22]"></span>
                    <span>{product.reviews} reviews</span>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <p className="text-2xl font-extrabold text-[#7a1300]">Rs. {product.price.toLocaleString('en-IN')}</p>
                    <p className="text-sm text-[#9a7a49] line-through">Rs. {product.oldPrice.toLocaleString('en-IN')}</p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-[#6d4305]">
                    <span className="rounded-full border border-[#7e4f00]/20 bg-[#fff2cd] px-2.5 py-1">{product.carat}</span>
                    <span className="rounded-full border border-[#7e4f00]/20 bg-[#fff2cd] px-2.5 py-1">{product.certificate}</span>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="rounded-lg border border-[#7a1300]/40 bg-white px-3 py-2 text-sm font-semibold text-[#7a1300] transition hover:bg-[#fff1cf]"
                    >
                      Add to Cart
                    </button>
                    <Link
                      to="/booking"
                      className="rounded-lg bg-gradient-to-r from-[#7a1300] to-[#a33a06] px-3 py-2 text-center text-sm font-semibold text-[#ffe9b3] transition hover:brightness-110"
                    >
                      Buy Now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4 rounded-2xl border border-[#7e4f00]/20 bg-white/60 p-5 shadow-lg backdrop-blur">
            <h3 className="text-xl font-bold text-[#4f2d00]">Your Cart</h3>

            {cart.length === 0 ? (
              <p className="rounded-lg border border-dashed border-[#7e4f00]/30 bg-[#fff4d7] px-3 py-3 text-sm text-[#6d4305]">
                No stones added yet. Choose a stone and click Add to Cart.
              </p>
            ) : (
              <div className="space-y-2.5">
                {cart.map((item) => (
                  <div key={item.id} className="rounded-lg border border-[#7e4f00]/15 bg-[#fff4d7] px-3 py-2.5 text-sm">
                    <p className="font-semibold text-[#5a3200]">{item.name}</p>
                    <p className="text-[#7b5520]">Qty: {item.qty}</p>
                    <p className="font-bold text-[#7a1300]">Rs. {(item.qty * item.price).toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-[#7e4f00]/20 bg-[#fff0c8] px-4 py-3">
              <p className="text-sm font-semibold text-[#6d4305]">Estimated Total</p>
              <p className="mt-1 text-2xl font-extrabold text-[#7a1300]">Rs. {cartTotal.toLocaleString('en-IN')}</p>
            </div>

            <Link
              to="/booking"
              className="block rounded-xl bg-gradient-to-r from-[#7a1300] to-[#a33a06] px-4 py-3 text-center text-sm font-semibold text-[#ffe9b3] transition hover:brightness-110"
            >
              Proceed to Checkout
            </Link>

            <p className="text-xs text-[#7a5a2a]">
              Note: Gemstones should ideally be purchased after kundli verification for best results.
            </p>
          </div>
        </aside>
      </section>
    </div>
  )
}

export default Stones
