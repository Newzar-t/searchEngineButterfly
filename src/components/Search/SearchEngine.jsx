import { useEffect, useRef } from "react";
import Dropdown from "./Dropdown";
import useButterflys from "./GetResults";
import GetUserRequest from "./GetUserRequest";

const places = [
  { name: "Europe" },
  { name: "Asia" },
  { name: "Africa" },
  { name: "North America" },
  { name: "South America" },
  { name: "Oceania" },
];

const families = [
  { name: "Papilionidae" },
  { name: "Pieridae" },
  { name: "Nymphalidae" },
  { name: "Lycaenidae" },
  { name: "Riodinidae" },
  { name: "Hesperiidae" },
  { name: "Saturniidae" },
  { name: "Sphingidae" },
  { name: "Erebidae" },
  { name: "Geometridae" },
  { name: "Noctuidae" },
  { name: "Lasiocampidae" },
];

const habitats = [
  { name: "meadow" },
  { name: "dry grassland" },
  { name: "forest" },
  { name: "forest edge" },
  { name: "wetland" },
  { name: "mountain" },
  { name: "garden" },
  { name: "tropical forest" },
];

function SearchEngine() {
  /*   const [newRequest, setNewRequest] = useState([]); */
  const butterflysInfos = useButterflys((state) => state.butterflysInfos);
  const butterflysRequested = useButterflys(
    (state) => state.butterflysRequested,
  );

  const setButterflysRequested = useButterflys(
    (state) => state.setButterflysRequested,
  );

  const setPlace = GetUserRequest((state) => state.setPlace);
  const setFamily = GetUserRequest((state) => state.setFamily);
  const setHabitat = GetUserRequest((state) => state.setHabitat);

  function HandleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const queryPlaces = formData.get("queryPlaces");
    const queryFamilies = formData.get("queryFamilies");
    const queryHabitats = formData.get("queryHabitats");
    const globalQuery = {
      queryPlaces,
      queryFamilies,
      queryHabitats,
    };

    setButterflysRequested(
      butterflysInfos.filter(
        (item) =>
          item.places.includes(globalQuery.queryPlaces) &&
          item.families.includes(globalQuery.queryFamilies) &&
          item.habitats.includes(globalQuery.queryHabitats),
      ),
    );

    setPlace(queryPlaces);
    setFamily(queryFamilies);
    setHabitat(queryHabitats);
  }

  useEffect(() => {
    console.log(butterflysRequested);
  }, [butterflysInfos, butterflysRequested]);

  return (
    <form className="search-area" onSubmit={(event) => HandleSubmit(event)}>
      <label htmlFor="species" name="species">
        families
      </label>
      <Dropdown
        id={"selectSpecies"}
        queryName={"queryFamilies"}
        label={"family"}
        placeholder={"Choose a family"}
        options={families}
      />

      <label htmlFor="Place" name="Place">
        Place
      </label>
      <Dropdown
        id={"selectPlace"}
        label={"Place"}
        queryName={"queryPlaces"}
        placeholder={"Choose a place"}
        options={places}
      />

      <label htmlFor="habitats" name="habitats">
        habitats
      </label>
      <Dropdown
        id={"selectHabitats"}
        label={"habitats"}
        queryName={"queryHabitats"}
        placeholder={"Habitats"}
        options={habitats}
      />

      <input type="submit" name="Search" />
    </form>
  );
}

export default SearchEngine;
