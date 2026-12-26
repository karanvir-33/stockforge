import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
  let products = [
    {
      imageUrl: "media/images/stockforgeWeb.png",
      productName: "StockForge Web",
      productDescription:
        "Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the StockForge experience seamlessly on your Android and iOS devices.",
    },
    {
      imageUrl: "media/images/forgeConsole.png",
      productName: "Portfolio Hub",
      productDescription:
        "The central dashboard for your StockForge account. Gain insights into your trades and investments with in-depth reports and visualisations.",
    },
    {
      imageUrl: "media/images/stockforgeFunds.png",
      productName: "Funds & ETFs",
      productDescription:
        "Buy mutual funds and ETFs online, commission-free, held directly in your investment account. Enjoy the investment experience on your Android and iOS devices.",
    },
    {
      imageUrl: "media/images/forgeConnectApi.png",
      productName: "StockForge API",
      productDescription:
        "Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.",
    },
    {
      imageUrl: "media/images/forgeAcademy.png",
      productName: "Learn Mobile",
      productDescription:
        "An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.",
    },
  ];

  return (
    <>
      <Hero />

      {products.map((product, index) => {
        if (index % 2 == 0) {
          return (
            <div
              className="container px-3 md:px-5 mb-4 md:mb-5"
              key={product.productName}
            >
              <LeftSection
                imageUrl={product.imageUrl}
                productName={product.productName}
                productDescription={product.productDescription}
              />
            </div>
          );
        } else {
          return (
            <div
              className="container px-3 md:px-5 mb-4 md:mb-5"
              key={product.productName}
            >
              <RightSection
                imageUrl={product.imageUrl}
                productName={product.productName}
                productDescription={product.productDescription}
              />
            </div>
          );
        }
      })}

      <p className="container px-3 text-center mt-4 md:mt-5 mb-4 md:mb-5">
        Want to know more about our technology stack? Check out the
        StockForge.tech blog.
      </p>

      <Universe />
    </>
  );
}

export default ProductPage;
