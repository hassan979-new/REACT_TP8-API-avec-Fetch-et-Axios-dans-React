import { useState, useEffect } from "react";
import axios from "axios";

function AxiosData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);

  const chargerUsers = () => {
    setLoading(true);
    setError(null);

    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUsers(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    chargerUsers();
  }, []);

  if (loading) return <p>Chargement en cours...</p>;

  if (error) return <p>Erreur : {error}</p>;

  return (
    <div>
      <h2>Utilisateurs chargés avec axios</h2>

      <button onClick={chargerUsers}>
        Recharger les données
      </button>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            Name: {user.name} - Email: {user.email} - City: {user.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AxiosData;