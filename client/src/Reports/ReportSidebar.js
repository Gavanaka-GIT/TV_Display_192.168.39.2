import { useEffect } from 'react';
import { SidebarComponent } from '@syncfusion/ej2-react-navigations';

import "./ReportSidebar.css";

var g_Sidebar_Obj = null;
const ReportSidebar = (props) => {

  // console.log("Reports", props.isReportsSidebar);

  useEffect(() => {
    g_Sidebar_Obj.toggle();
  }, [props.isReportsSidebar]);

  useEffect(() => {
    g_Sidebar_Obj.toggle();
  }, []);

  const onCreateHandler = () => {
    g_Sidebar_Obj.element.style.visibility = "";
  }

  const onClickTVReport = () => {
    props.tvSelected();
    g_Sidebar_Obj.hide();
  }

  const onClickTVReportLine = () =>{
    props.tvSelectedLine();
    g_Sidebar_Obj.hide();
  }

  const onClickFactory = () => {
    props.factorySelected();
    g_Sidebar_Obj.hide();
  }

  const onClickLine = () => {
    props.lineSelected();
    g_Sidebar_Obj.hide();
  }

  const onClickProcess = () => {
    props.processSelected();
    g_Sidebar_Obj.hide();
  }

  const onClickDownTime = () => {
    props.downTimeSelected();
    g_Sidebar_Obj.hide();
  }

  const onClickMotionAnalysis = () =>{
    props.motionAnalysisSelected();
    g_Sidebar_Obj.hide();
  }

  const onClickWhiteBoard = () =>{
    props.whiteBoardSelected();
    g_Sidebar_Obj.hide();
  }

  const onClickLineEff = () => {
    props.LineEffReport();
    g_Sidebar_Obj.hide();
  }
  return (
    <SidebarComponent
      id="reports-sidebar"
      ref={Sidebar => g_Sidebar_Obj = Sidebar}
      style={{ visibility: "hidden" }}
      closeOnDocumentClick={true}
      created={onCreateHandler}
      showBackdrop={true}
      type="Over"
      position="Left"
      width="280px">
      <div className="title"> Reports </div>
      <ul>
        <li>
          <span className="sub-title" onClick={onClickTVReport}> TV Report </span>
        </li>
        <li>
          <span className="sub-title" />
        </li>
        <li>
          <span className="sub-title" onClick={onClickTVReportLine}> TV Report - Line </span>
        </li>
        <li>
          <span className="sub-title" />
        </li>
        {/* <li>
          <span className="sub-title" onClick={onClickFactory}> Factory production status </span>
        </li>
        <li>
          <span className="sub-title" />
        </li>
        <li>
          <span className="sub-title" onClick={onClickLine}> Line production status </span>
        </li>
        <li>
          <span className="sub-title" />
        </li>
        <li>
          <span className="sub-title" onClick={onClickProcess}> Process production status </span>
        </li>
        <li>
          <span className="sub-title" />
        </li>
        <li>
          <span className="sub-title" onClick={onClickDownTime}> Dashboard </span>
        </li>
        <li>
          <span className="sub-title" />
        </li>
        <li>
          <span className="sub-title" onClick={onClickMotionAnalysis}> Motion Analysis </span>
        </li>
        <li>
          <span className="sub-title" />
        </li>
        <li>
          <span className="sub-title" onClick={onClickWhiteBoard}> Hourly Status - White Board </span>
        </li>
        <li>
          <span className="sub-title" />
        </li>
        <li>
          <span className="sub-title" onClick={onClickLineEff}> Line Efficiency Report </span>
        </li> */}
      </ul>
    </SidebarComponent>
  )
}
export default ReportSidebar;
