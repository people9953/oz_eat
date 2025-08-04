import React from "react";
import FeaturedItem from "./FeaturedItem"; // FeaturedItem 컴포넌트 임포트 경로 확인

function FeaturedSection({ featuredList }) {
  return (
    <section>
      <h2>추천 섹션</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {featuredList.map((item) => (
          // 🚨 여기에서 FeaturedItem에 'item' prop을 올바르게 전달하는지 확인
          <FeaturedItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedSection;
