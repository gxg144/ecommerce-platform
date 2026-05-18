interface Product {
  id: string
  name: string
  price: number
  images: string[]
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="border rounded-xl p-4 hover:shadow-lg">
      <img
        src={product.images[0]}
        alt={product.name}
        className="w-full h-48 object-cover rounded"
      />

      <h3 className="mt-3 font-semibold">
        {product.name}
      </h3>

      <p className="text-gray-500">
        ${product.price}
      </p>
    </div>
  )
}