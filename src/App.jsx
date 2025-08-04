import React, { useState, useEffect } from "react";
import FeaturedSection from "./components/FeaturedSection";
import RestaurantListSection from "./components/RestaurantListSection";

const API_BASE_URL = "http://localhost:3000/api/v1";

const BASE_IMAGE_URL = "http://localhost:3000";

function App() {
  const [featuredData, setFeaturedData] = useState([]);
  const [restaurantsData, setRestaurantsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const sampleFeaturedList = [
      {
        id: 101,
        name: "인생 맛집",
        imageUrl: `${BASE_IMAGE_URL}/featured1.jpg`, // 백엔드 images 폴더에 있는 이미지 파일명으로 변경
      },
      {
        id: 102,
        name: "강력 추천",
        imageUrl: `${BASE_IMAGE_URL}/featured2.png`, // 백엔드 images 폴더에 있는 이미지 파일명으로 변경
      },
      {
        id: 103,
        name: "오늘의 메뉴",
        imageUrl: `${BASE_IMAGE_URL}/featured3.gif`, // 백엔드 images 폴더에 있는 이미지 파일명으로 변경
      },
      {
        id: 104,
        name: "동네 최고",
        imageUrl: `${BASE_IMAGE_URL}/featured4.jpeg`, // 백엔드 images 폴더에 있는 이미지 파일명으로 변경
      },
    ];
    setFeaturedData(sampleFeaturedList);

    const fetchRestaurants = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/places`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const processedData = data.map((item) => ({
          ...item,
          imageUrl:
            item.imageUrl &&
            typeof item.imageUrl === "string" &&
            item.imageUrl.startsWith("/")
              ? `${BASE_IMAGE_URL}${item.imageUrl}`
              : item.imageUrl ||
                "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjQ0NDQ0NDIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzMzMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuydtOuvuOyngCDsl4bsnYw8L3RleHQ+PC9zdmc+", // 기본 이미지 제공
        }));

        setRestaurantsData(processedData);
      } catch (e) {
        console.error("맛집 데이터를 불러오는 데 실패했습니다:", e);
        setError("맛집 정보를 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        데이터 로딩 중...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
        에러 발생: {error}
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>오즈 먹스팀</h1>

      <FeaturedSection featuredList={featuredData} />

      <RestaurantListSection restaurantList={restaurantsData} />
    </div>
  );
}

export default App;
