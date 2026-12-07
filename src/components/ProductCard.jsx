// export default function ProductCard({ product }) {
//   return (
//     <div
//       style={{
//         border: "1px solid #ccc",
//         padding: "12px",
//         borderRadius: "8px",
//       }}
//     >
//       <img
//         src={product.image}
//         alt={product.title}
//         style={{ height: "120px", objectFit: "contain", width: "100%" }}
//       />
//       <h4 style={{ fontSize: "1rem", marginTop: "10px" }}>{product.title}</h4>
//       <p style={{ fontWeight: "bold" }}>${product.price}</p>
//       <small style={{ color: "#666" }}>{product.category}</small>
//     </div>
//   );
// }


export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        className="product-image"
        src={product.image}
        alt={product.title}
      />

      <h4>{product.title}</h4>

      <p className="product-price">${product.price}</p>

      <small className="product-category">
        {product.category}
      </small>
    </div>
  );
}
