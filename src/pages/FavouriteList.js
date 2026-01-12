import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteList() {
  const { favourites, removeFromFavourite } =
    useContext(StudentContext);

  return (
    <div className="container">
      <h2>Favourite Students</h2>

      {favourites.length === 0 && (
        <p className="empty-msg">No favourite students added yet</p>
      )}

      {favourites.map((student) => (
        <div key={student.id} className="card">
          <span>{student.name}</span>
          <button className="btn-remove" onClick={() => removeFromFavourite(student.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default FavouriteList;
