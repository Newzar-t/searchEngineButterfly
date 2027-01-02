import { Html } from "@react-three/drei";
import GetUserRequest from "../Search/GetUserRequest";
import useButterflys from "../Search/GetResults";
import { useEffect, useState } from "react";

export default function RequestList() {
  const family = GetUserRequest((state) => state.family);
  const place = GetUserRequest((state) => state.place);
  const habitat = GetUserRequest((state) => state.habitat);

  const [userRequest, setUserRequest] = useState([]);

  const butterflysRequested = useButterflys(
    (state) => state.butterflysRequested,
  );

  useEffect(() => {
    setUserRequest([family, place, habitat]);
    console.log(userRequest);
  }, [butterflysRequested]);
  return (
    <section className="results-container">
      <div className="request-container">
        <h2>Results of</h2>
      </div>
      <div className="request-list-container"></div>
    </section>
  );
}
