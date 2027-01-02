import { Html } from "@react-three/drei";
import GetUserRequest from "../Search/GetUserRequest";
import useButterflys from "../Search/GetResults";
import { useEffect, useState } from "react";

export default function RequestList() {
  const family = GetUserRequest((state) => state.family);
  const place = GetUserRequest((state) => state.place);
  const habitat = GetUserRequest((state) => state.habitat);

  const [request, isRequest] = useState(false);

  const [userRequest, setUserRequest] = useState([]);

  const butterflysRequested = useButterflys(
    (state) => state.butterflysRequested,
  );

  useEffect(() => {
    setUserRequest([family, place, habitat]);
    if (family !== undefined || place !== undefined || habitat !== undefined) {
      isRequest(true);
    }
  }, [butterflysRequested]);
  return (
    <section className="results-container">
      <div className="request-container">
        {request ? (
          <>
            <h2>{butterflysRequested.length} result(s)</h2>
            <br></br>
            <h3>
              {family} in {place} in {habitat}
            </h3>
          </>
        ) : (
          <h2></h2>
        )}
      </div>
    </section>
  );
}
