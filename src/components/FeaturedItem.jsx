import React from "react";

function FeaturedItem({ item }) {
  return (
    <div style={{ width: "150px", height: "150px", backgroundColor: "#ddd" }}>
      <img
        src={item.imageUrl}
        alt={item.name}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <p>{item.name}</p>
    </div>
  );
}

export default FeaturedItem;
