export default function CatalogLayout({ children }: LayoutProps<'/catalog'>) {
  return (
    <div className="flex flex-col flex-1 py-12 px-8">
      <h1 className="text-2xl font-bold mb-16">Каталог</h1>
      {children}
    </div>
  )
}
