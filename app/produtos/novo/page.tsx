import ProductForm from "@/components/ProductForm"

export default function NewProductPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Novo Produto</h1>
        <p className="text-muted-foreground mt-1">Adicione um novo produto ao catálogo</p>
      </div>
      <ProductForm />
    </div>
  )
}
