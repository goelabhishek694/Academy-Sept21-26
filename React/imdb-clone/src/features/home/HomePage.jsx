import Banner from "./Banner";

function HomePage() {
  return (
    <div className="text-white text-center p-20">
      <Banner/>
      <h1 className="text-4xl font-bold">Home Page</h1>
      <p className="text-gray-400 mt-4">Movies will appear here</p>
    </div>
  );
}
export default HomePage;