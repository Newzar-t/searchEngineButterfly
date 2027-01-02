import { useEffect } from "react";
import useButterflys from "../Search/GetResults";
import useClickedButterfly from "../BiomeManager/SaveClickButterlfy";
import { useState } from "react";
import { Html } from "@react-three/drei";

export default function PopUp() {
  const butterflysRequested = useButterflys(
    (state) => state.butterflysRequested,
  );
  const clickedButterfly = useClickedButterfly(
    (state) => state.clickedButterfly,
  );

  const [info, setInfo] = useState();

  useEffect(() => {
    console.log(clickedButterfly);
    if (clickedButterfly !== null) {
      setInfo(clickedButterfly.name);
    } else setInfo(" ");
  }, [clickedButterfly]);

  return (
    <section className="pop-up-container">
      <h2>Currently showing</h2>
      <h3 className="butterfly-name">{info}</h3>
    </section>
  );
}
