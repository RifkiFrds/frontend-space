import Table from "../../../components/table";
import { useLoaderData } from "react-router-dom";

const Home = () => {
  const employee = useLoaderData()
  return (
        <div>   
            <Table data={employee} />
        </div>
    );  
}
export default Home;


