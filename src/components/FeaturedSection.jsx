import React from "react";
import FeaturedItem from "./FeaturedItem";

function FeaturedSection({ featuredList }) {
  return (
    <section>
      <h2>찜한 맛집</h2>
      <div style={{ display: "flex", gap: "16px" }}>
        {featuredList.map((item) => (
          <FeaturedItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedSection;
