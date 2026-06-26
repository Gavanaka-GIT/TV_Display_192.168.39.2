import React from "react";
import useWindowDimensions from "../Hooks/useWindowDimensions";

const UnderDevelopment = (props) => {
  const { width } = useWindowDimensions();
  const OnExitClickHandler = () => {
    props.onClickHandlerExitBtnReports();
  }
  return (
    <div style={{ paddingLeft: width / 4, marginTop: "50px" }}>
      <div>Report Under Development </div>
      <button onClick={OnExitClickHandler} style={{ width: "60px", height:"30px" }}>Exit</button>
    </div>
  )
}
export default UnderDevelopment;