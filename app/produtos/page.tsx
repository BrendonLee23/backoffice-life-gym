import ProductList from "@/components/ProductList"

export default function ProductsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Produtos</h1>
          <p className="text-muted-foreground mt-1">Gerencie o catálogo de produtos da LifeGym</p>
        </div>
      </div>
      <ProductList />
    </div>
  )
}
