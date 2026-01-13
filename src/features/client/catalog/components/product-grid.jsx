export default function ProductGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: 10 }).map((_, index) => (
        <div key={index} className="bg-white rounded-md shadow-md p-4">
          <div className="h-48 bg-gray-200 rounded-md mb-4"></div>
          <h3 className="text-lg font-semibold mb-2">Product {index + 1}</h3>
          <p className="text-gray-600">Description of product {index + 1}</p>
        </div>
      ))}
    </div>
  );
}
