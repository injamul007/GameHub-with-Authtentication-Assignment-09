import React, { useEffect, useState } from 'react';
import axios from 'axios';

const useGames = () => {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=> {
    setLoading(true)

    setTimeout(()=> {
      axios("../gameData.json")
      .then((data) => setGames(data.data))
      .catch(err => setError(err))
      .finally(()=> setLoading(false))
    },500);
  },[]);


  return {games, loading, error};
};

export default useGames;