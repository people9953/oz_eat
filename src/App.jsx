import React, { useState, useEffect } from "react";
import FeaturedSection from "./components/FeaturedSection";

// 예시 데이터 (실제로는 API에서 받아올 수도 있음)
const sampleFeaturedList = [
  { id: 1, name: "맛집 A", imageUrl: "/images/restaurantA.jpg" },
  { id: 2, name: "맛집 B", imageUrl: "/images/restaurantB.jpg" },
  { id: 3, name: "맛집 C", imageUrl: "/images/restaurantC.jpg" },
  { id: 4, name: "맛집 D", imageUrl: "/images/restaurantD.jpg" },
];

function App() {
  const [featuredList, setFeaturedList] = useState([]);

  useEffect(() => {
    // 실제 API 호출 대신 예시 데이터 세팅
    setFeaturedList(sampleFeaturedList);
  }, []);

  return (
    <div>
      <FeaturedSection featuredList={featuredList} />
    </div>
  );
}

export default App;
