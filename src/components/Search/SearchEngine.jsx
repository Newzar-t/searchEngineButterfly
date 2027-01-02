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

  const formRef = useRef();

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
    window.addEventListener("keyup", (event) => {
      event.preventDefault();
    });
  }, []);

  useEffect(() => {
    console.log(butterflysRequested);
  }, [butterflysInfos, butterflysRequested]);

  return (
    <form
      className="search-area"
      onSubmit={(event) => HandleSubmit(event)}
      ref={formRef}
    >
      <div className="select-group">
        <span className="select-span">
          <svg
            width="20"
            height="19"
            viewBox="0 0 20 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.22 0C17.22 0 12.22 -4.76837e-07 10 7.82C7.78 -4.76837e-07 2.78 0 2.78 0C1.25 0 0 1.25 0 2.79V7.26C0 10.07 1.88 12.43 4.44 13.17C3.77 13.78 3.34 14.66 3.34 15.65C3.34 17.5 4.83 19 6.67 19C8.51 19 10 16 10 13C10 16 11.49 19 13.33 19C15.17 19 16.66 17.5 16.66 15.65C16.66 14.67 16.23 13.79 15.56 13.17C18.12 12.44 20 10.07 20 7.26V2.79C20 1.25 18.76 0 17.22 0Z"
              fill="white"
            />
          </svg>
          <label htmlFor="species" name="species">
            families
          </label>
        </span>
        <Dropdown
          id={"selectSpecies"}
          queryName={"queryFamilies"}
          label={"family"}
          placeholder={"Choose a family"}
          options={families}
        />
      </div>

      <div className="select-group">
        <span className="select-span">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 20C12.6522 20 15.1957 18.9464 17.0711 17.0711C18.9464 15.1957 20 12.6522 20 10C20 7.34784 18.9464 4.8043 17.0711 2.92893C15.1957 1.05357 12.6522 0 10 0C7.34784 0 4.8043 1.05357 2.92893 2.92893C1.05357 4.8043 0 7.34784 0 10C0 12.6522 1.05357 15.1957 2.92893 17.0711C4.8043 18.9464 7.34784 20 10 20ZM8.14844 13.957L6.625 13.4297C6.37109 13.3437 6.09375 13.3398 5.83984 13.418L5.24219 13.6094C4.51953 13.8398 3.73828 13.5156 3.38672 12.8477L3.25781 12.6055C2.84375 11.8203 3.16797 10.8477 3.96875 10.4688L5.34766 9.8125C5.4375 9.76953 5.51953 9.70312 5.57812 9.625L5.78516 9.35156C6.06641 8.97656 6.51172 8.75391 6.98047 8.75391C7.44922 8.75391 7.89453 8.97656 8.17578 9.35156L8.35547 9.58984C8.43359 9.69141 8.54688 9.76562 8.67188 9.78906C8.97656 9.85156 9.28516 9.73047 9.46875 9.48047L9.875 8.92578C9.95312 8.81641 10.082 8.75391 10.2148 8.75391C10.3867 8.75391 10.543 8.85938 10.6055 9.01953L11 10.0312C11.1094 10.3125 11.2617 10.5781 11.4492 10.8203L12.1484 11.7109C12.375 12 12.5 12.3594 12.5 12.7266C12.5 13.0937 12.375 13.4531 12.1484 13.7422L11.6797 14.3438C11.3555 14.7578 10.8594 15 10.3359 15C10.0078 15 9.6875 14.9062 9.41016 14.7266L8.41797 14.0859C8.33203 14.0312 8.24219 13.9883 8.14844 13.9531V13.957ZM10.6953 5.56641L11.5625 6.43359C11.957 6.82812 11.6758 7.5 11.1211 7.5H9.95312C9.73438 7.5 9.51953 7.45313 9.32031 7.36719L7.64844 6.625C7.08984 6.37891 7.18359 5.55859 7.78125 5.44141L9.28516 5.14062C9.79688 5.03906 10.3281 5.19922 10.6953 5.56641ZM9.6875 16.875C9.6875 16.5312 9.96875 16.25 10.3125 16.25H10.9375C11.2812 16.25 11.5625 16.5312 11.5625 16.875C11.5625 17.2188 11.2812 17.5 10.9375 17.5H10.3125C9.96875 17.5 9.6875 17.2188 9.6875 16.875ZM16.8438 11.6758L17.1562 12.6133C17.2656 12.9414 17.0898 13.293 16.7617 13.4023C16.4336 13.5117 16.082 13.3359 15.9727 13.0078L15.6602 12.0703C15.5508 11.7422 15.7266 11.3906 16.0547 11.2812C16.3828 11.1719 16.7344 11.3477 16.8438 11.6758ZM16.0664 14.8164L14.8164 16.0664C14.5742 16.3086 14.1758 16.3086 13.9336 16.0664C13.6914 15.8242 13.6914 15.4258 13.9336 15.1836L15.1836 13.9336C15.4258 13.6914 15.8242 13.6914 16.0664 13.9336C16.3086 14.1758 16.3086 14.5742 16.0664 14.8164Z"
              fill="white"
            />
          </svg>
          <label htmlFor="Place" name="Place">
            Place
          </label>
        </span>
        <Dropdown
          id={"selectPlace"}
          label={"Place"}
          queryName={"queryPlaces"}
          placeholder={"Choose a place"}
          options={places}
        />
      </div>

      <div className="select-group">
        <span className="select-span">
          <svg
            width="22"
            height="19"
            viewBox="0 0 22 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.1071 9.13378H13.048C13.8456 9.13378 14.3084 8.23596 13.8554 7.58479L8.85341 0.421916C8.76267 0.291653 8.64188 0.185271 8.50131 0.111815C8.36073 0.0383587 8.20454 0 8.046 0C7.88746 0 7.73126 0.0383587 7.59069 0.111815C7.45012 0.185271 7.32932 0.291653 7.23858 0.421916L2.23655 7.58479C1.7836 8.23596 2.24639 9.13378 3.04396 9.13378H2.98488L0.158927 13.5341C-0.264473 14.1853 0.20816 15.0535 0.986036 15.0535H6.07669V17.0268C6.07669 18.112 6.96288 19 8.046 19C9.12912 19 10.0153 18.112 10.0153 17.0268V15.0535H15.106C15.8838 15.0535 16.3565 14.1853 15.9331 13.5341L13.1071 9.13378Z"
              fill="white"
            />
            <path
              d="M21.8411 13.5341L19.0151 9.13378H18.956C19.7536 9.13378 20.2164 8.23596 19.7635 7.58479L14.7614 0.421916C14.6707 0.291653 14.5499 0.185271 14.4093 0.111815C14.2687 0.0383587 14.1125 0 13.954 0C13.7955 0 13.6393 0.0383587 13.4987 0.111815C13.3581 0.185271 13.2373 0.291653 13.1466 0.421916L11.6007 2.63195L14.663 7.01255C14.9203 7.38045 15.0449 7.82519 15.0162 8.27353C14.9876 8.72187 14.8074 9.14706 14.5054 9.4791L16.7603 13.0013C17.1541 13.613 17.1738 14.3826 16.8292 15.014C16.8193 15.0338 16.8095 15.0436 16.7997 15.0535H21.014C21.7918 15.0535 22.2645 14.1853 21.8411 13.5341ZM11.9847 17.0268C11.9847 18.112 12.8709 19 13.954 19C15.0371 19 15.9233 18.112 15.9233 17.0268V16.0401H11.9847V17.0268Z"
              fill="white"
            />
          </svg>

          <label htmlFor="habitats" name="habitats">
            habitats
          </label>
        </span>
        <Dropdown
          id={"selectHabitats"}
          label={"habitats"}
          queryName={"queryHabitats"}
          placeholder={"Habitats"}
          options={habitats}
        />
      </div>

      <input type="submit" name="Search" />
    </form>
  );
}

export default SearchEngine;
