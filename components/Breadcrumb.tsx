"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

export function Breadcrumb() {
  const pathname = usePathname()

  const generateBreadcrumbs = () => {
    const segments = pathname.split("/").filter(Boolean)
    const breadcrumbs = [{ name: "Dashboard", href: "/" }]

    let currentPath = ""
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`

      let name = segment
      if (segment === "produtos") {
        name = "Produtos"
      } else if (segment === "novo") {
        name = "Novo Produto"
      } else if (segment === "editar") {
        name = "Editar Produto"
      } else if (!isNaN(Number(segment))) {
        // Skip numeric IDs in breadcrumb display
        return
      }

      breadcrumbs.push({
        name,
        href: currentPath,
      })
    })

    return breadcrumbs
  }

  const breadcrumbs = generateBreadcrumbs()

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground mb-6">
      {breadcrumbs.map((breadcrumb, index) => (
        <div key={breadcrumb.href} className="flex items-center">
          {index === 0 && <Home className="h-4 w-4 mr-1" />}
          {index < breadcrumbs.length - 1 ? (
            <Link href={breadcrumb.href} className="hover:text-foreground transition-colors">
              {breadcrumb.name}
            </Link>
          ) : (
            <span className="text-foreground font-medium">{breadcrumb.name}</span>
          )}
          {index < breadcrumbs.length - 1 && <ChevronRight className="h-4 w-4 mx-2" />}
        </div>
      ))}
    </nav>
  )
}
