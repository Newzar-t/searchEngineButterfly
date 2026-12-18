
import useButterflys from "../Search/GetResults";
import { useEffect, useState } from "react";

function BiomeManager() {
  const [datas, setDatas] = useState([]);
  const [loading, isLoading] = useState(true);
  const butterflysInfos = useButterflys((state) => state.butterflysInfos);

  useEffect(() => {
    async function requestDatas() {
      try {
        const response = await fetch("/public/butterfly.json");
        const data = await response.json();
        setDatas(data);
      } catch {
        console.log("data not arrived");
      } finally {
        isLoading(false);
      }
    }

    requestDatas();

    if (loading) {
      console.log("waiting");
    } else {
      datas.forEach((data) => {
        butterflysInfos.push(data);
      });
    }
  }, [loading]);

  return;
}

export default BiomeManager;
