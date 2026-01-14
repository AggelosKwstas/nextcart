export default function ProductPage({ params }) {
  const { slug, productSlug } = params;
  return (
    <div>
      <h1>
        Product Page {slug} {productSlug}
      </h1>
    </div>
  );
}
