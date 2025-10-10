import axios from "axios";
import { useEffect, useState } from "react";


const useApps = () => {
  const [appData, setAppData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios('../appdata.json')
      .then((res) => setAppData(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { appData, loading, error };
};


export const useLoading = () => {
  const [loading, setLoading] = useState(false);
  return { loading, setLoading };
};

export default useApps;
