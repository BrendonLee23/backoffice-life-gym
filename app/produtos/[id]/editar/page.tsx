import ProductForm from "@/components/ProductForm"

interface EditProductPageProps {
  params: {
    id: string
  }
}

export default function EditProductPage({ params }: EditProductPageProps) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Editar Produto</h1>
        <p className="text-muted-foreground mt-1">Modifique as informações do produto</p>
      </div>
      <ProductForm productId={params.id} />
    </div>
  )
}
