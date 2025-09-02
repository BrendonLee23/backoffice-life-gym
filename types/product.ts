export interface Product {
  id: string | number
  name: string
  description: string
  price: number
  stock: number
}

export interface CreateProductData {
  name: string
  description: string
  price: number
  stock: number
}

export interface UpdateProductData extends CreateProductData {
  id: string | number
}
