import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Searchbar from "./components/SearchBar/Searchbar";
import Cards from "./components/Cards/Cards";
import axios from "axios";

function App() {
  const [country, setCountry] = useState("");
  const [result, setResult] = useState([]);
  const [region,setRegion] =useState('all');

  useEffect(() => {
  
      fetchDefault();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchData();
  };

  const fetchData = () => {
    if (!country) {
      fetchDefault();
      return;
    }

    axios
      .get(
        `https://restcountries.com/v3.1/name/${country}?fields=name,flags,region,capital,population`
      )
      .then((res) => {
        setResult(res.data);
        console.log(res.data);
        setCountry("");
        localStorage.setItem("countries", JSON.stringify(res.data)); 
      })
      .catch((err) => {
        console.error("Error fetching country:", err);
        alert("Country not found!");
      });
  };

  const fetchDefault = () => {
    axios
      .get(
        "https://restcountries.com/v3.1/all?fields=name,flags,region,capital,population"
      )
      .then((res) => {
        const defaultCountries = res.data.slice(0, 12);
        setResult(defaultCountries);
        localStorage.setItem("countries", JSON.stringify(defaultCountries));
      })
      .catch((err) => {
        console.error("Error fetching default countries:", err);
      });
  };

  const HandleFilter=(selectedRegion)=>{
      setRegion(selectedRegion);
      if(selectedRegion ==="all"){
        fetchDefault();
        return;
      }
      axios.get( `https://restcountries.com/v3.1/region/${selectedRegion}?fields=name,flags,region,capital,population`).then((res)=>{
        setResult(res.data);
        localStorage.setItem("countries",JSON.stringify(res.data))
      }).catch(()=>
      {
        console.log(err);
      })
  }

  return (
    <div className="bg-[#1f2937] min-h-screen">
      <Navbar />
      <Searchbar
        setCountry={setCountry}
        handleSubmit={handleSubmit}
        country={country}
        HandleFilter={HandleFilter}
      />
      <Cards result={result} />
    </div>
  );
}

export default App;
