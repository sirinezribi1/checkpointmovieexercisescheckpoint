import React from "react";
import Movie from "./Movie";

const MoviesList = ({ data }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "15px",
        alignItems: "center",
        alignSelf: "center",
      }}
    >
      {data.length === 0 ? (
        <p>not found</p>
      ) : (
        data.map((el, index) => <Movie el={el} key={index} />)
      )}
    </div>
  );
};

export default MoviesList;
