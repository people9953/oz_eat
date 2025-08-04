import React from "react";

function FeaturedSection({ featuredList }) {
  return (
    <section>
      <h2>추천 섹션</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {featuredList.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{item.name}</h3>
            {/* 🚨 여기에서 item.imageUrl을 <img> 태그의 src로 직접 사용합니다. */}
            <img
              src={item.imageUrl} // item 객체의 imageUrl 속성을 사용
              alt={item.name}
              style={{
                width: "150px",
                height: "150px",
                objectFit: "cover",
                borderRadius: "4px",
              }}
              // 이미지가 로드되지 않을 경우를 대비한 onerror 핸들러 (선택 사항)
              onError={(e) => {
                e.target.onerror = null; // 무한 루프 방지
                e.target.src =
                  "https://placehold.co/150x150/cccccc/333333?text=No+Image"; // 대체 이미지
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedSection;
