import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import type { Product, CreateProductData, UpdateProductData } from "@/types/product"

const API_BASE_URL = "http://localhost:3000/produtos"

// GET all products
export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async (): Promise<Product[]> => {
      const response = await fetch(API_BASE_URL)
      if (!response.ok) {
        throw new Error("Erro ao buscar produtos")
      }
      return response.json()
    },
  })
}

// GET single product by id
export function useProduct(id: string | number) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async (): Promise<Product> => {
      const response = await fetch(`${API_BASE_URL}/${id}`)
      if (!response.ok) {
        throw new Error("Erro ao buscar produto")
      }
      return response.json()
    },
    enabled: !!id,
  })
}

// POST create new product
export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (productData: CreateProductData): Promise<Product> => {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      })

      if (!response.ok) {
        throw new Error("Erro ao criar produto")
      }

      return response.json()
    },
    onSuccess: () => {
      // Invalidate and refetch products list
      queryClient.invalidateQueries({ queryKey: ["products"] })
    },
  })
}

// PUT update product by id
export function useUpdateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (productData: UpdateProductData): Promise<Product> => {
      const response = await fetch(`${API_BASE_URL}/${productData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: productData.name,
          description: productData.description,
          price: productData.price,
          stock: productData.stock,
        }),
      })

      if (!response.ok) {
        throw new Error("Erro ao atualizar produto")
      }

      return response.json()
    },
    onSuccess: (updatedProduct) => {
      // Invalidate and refetch products list
      queryClient.invalidateQueries({ queryKey: ["products"] })
      // Update the specific product in cache
      queryClient.setQueryData(["product", updatedProduct.id], updatedProduct)
    },
  })
}

// DELETE product by id
export function useDeleteProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string | number): Promise<void> => {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Erro ao excluir produto")
      }
    },
    onSuccess: (_, deletedId) => {
      // Invalidate and refetch products list
      queryClient.invalidateQueries({ queryKey: ["products"] })
      // Remove the specific product from cache
      queryClient.removeQueries({ queryKey: ["product", deletedId] })
    },
  })
}
