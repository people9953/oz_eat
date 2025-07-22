import React from "react";

function RestaurantItem({ item }) {
  return (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: "8px",
        overflow: "hidden",
        padding: "10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100px",
          backgroundColor: "#f0f0f0",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "4px",
            }}
          />
        ) : (
          <span style={{ color: "#888" }}>이미지 없음</span>
        )}
      </div>

      <h3
        style={{ margin: "0 0 4px 0", fontSize: "1.1em", textAlign: "center" }}
      >
        {item.name}
      </h3>
      {item.description && (
        <p
          style={{
            margin: "0",
            fontSize: "0.9em",
            color: "#666",
            textAlign: "center",
          }}
        >
          {item.description}
        </p>
      )}
    </div>
  );
}

export default RestaurantItem;
