import EmployeeList from "../component/EmployeeList";

const Home = () => {
  return (
    <section id="center">
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-blue-500">
          Frontend Technical Test
        </h1>
        <EmployeeList />
      </div>
    </section>
  );
};

export default Home;
