import "./Loader.css";

const Loader = () => {
  return (
    <div className="loader_wrapper">
      <div className="lds-ring">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </div>
  );
};

export default Loader;
