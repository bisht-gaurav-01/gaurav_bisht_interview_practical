import "./accordian.css";
import DownSvg from "./downSvg";
import RightSvg from "./rightSvg";

const Accordian = (props) => {
  const { data, handleClick, showAcc } = props;

  return (
    <>
      <div>
        {" "}
        {data.map((ele, index) => {
          return (
            <div className="accordion-item" onClick={() => handleClick(index)}>
              <button
                className={`accordion-header ${
                  showAcc === index ? "active" : ""
                }`}
              >
                {" "}
                <b> {ele?.title} </b>
                <span className={`accordion-icon `}>
                  {showAcc !== index ? <RightSvg /> : <DownSvg />}
                </span>{" "}
              </button>
              <div
                className={`accordion-content ${
                  showAcc === index ? "active" : ""
                } `}
              >
                {ele?.content}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default Accordian;
