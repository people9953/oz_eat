import React from "react";
import RestaurantItem from "./RestaurantItem";

function RestaurantListSection({ restaurantList }) {
  return (
    <section style={{ marginTop: "40px" }}>
      <h2>맛집 목록</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
        }}
      >
        {restaurantList.map((item) => (
          <RestaurantItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default RestaurantListSection;
