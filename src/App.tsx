import { useEffect, useState } from "react";

function App() {
  const [productsData, setProductsData] = useState<any>();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products?limit=500");

      setProductsData(res);
    } catch (e: any) {}
  };

  const renderPagination = () => {
    return <></>;
  };

  const showProductListing = () => {
    return <div>{productsData?.map((pDatum: any) => pDatum.title)}</div>;
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Products</h1>
        {renderPagination()}
        {showProductListing()}
      </header>
    </div>
  );
}

export default App;
