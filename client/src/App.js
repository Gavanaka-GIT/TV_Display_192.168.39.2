import React, { useState, useContext, useEffect, Fragment } from "react";
import logo from './logo.svg';
import './App.css';
import { registerLicense } from "@syncfusion/ej2-base";
import { createSpinner, showSpinner, hideSpinner } from "@syncfusion/ej2-popups";
import LoginInputs from "./LoginInputs/LoginInputs";
import CtxTVScreen from "./Interface/TV-Screen-Context";
import TVDisplayGrid from "./TVDisplay/TVDisplayGrid";
import TVDisplayGridLine from "./TVDisplayLine/TVDisplayGridLine"
import useWindowDimensions from "./Hooks/useWindowDimensions";
import { funGetCompanyList, testApi } from "./HelpFunctions/ServerCommn";
import ReportSidebar from "./Reports/ReportSidebar";
import UnderDevelopment from "./Reports/UnderDevelopment";
import FloorReport from "./Reports/FloorReport";
import moment from "moment";
import LineProdBarChart from "./Reports/lineProdBarChart";
import DownTimeReport from "./Reports/downTimeReport";
import ProcessWiseReport from "./Reports/ProcessWiseReport";
import MotionAnalysisReport from "./Reports/MotionAnalysis";
import WhiteBoardGrid from "./Reports/WhiteBoard";
// import LineEfficiencyReport from "./TVLineEffReports/LineEfficiencyReport";
import LineEfficiencyReport from "./TVLineEffReports/LineEffRepUpd";

registerLicense("ORg4AjUWIQA/Gnt2VFhhQlJBfV5AQmBIYVp/TGpJfl96cVxMZVVBJAtUQF1hSn5XdExjXXpecnRXT2lV");


function App() {
  const tvScreenCtx = useContext(CtxTVScreen);
  const ctxTVScreen = useContext(CtxTVScreen);

  const { height, width } = useWindowDimensions();
  
  const [isLoggedIn, setIsLoggedIn] = useState(+ctxTVScreen.isLoggedIn);
  const [isReportsSidebar, setIsReportsSidebar] = useState(false);
  const [isTV, setIsTv] = useState(true);
  const [isTVLine, setIsTVLine] = useState(false);
  const [isFactory, setIsFactory] = useState(false);
  const [isLine, setIsLine] = useState(false);
  const [isProcess, setIsProcess] = useState(false);
  const [isDownTime, setIsDownTime] = useState(false);
  const [isMotionAnalyis, setIsMotionAnalyis] = useState(false);
  const [isWhiteBoard, setIsWhiteBoard] = useState(false);
  const [isLineEff, setIsLineEff] = useState(false);

  // useEffect(() => {
  //   let endTime = moment().format("HH:mm");
  //   let testData = {
  //     "MACHINEID": 555,
  //     "DATE": "25:06:2023",
  //     "OPERATORID": 4087631785,
  //     "STARTTIME": endTime,
  //     "ENDTIME": endTime,
  //     "MODE": 21,
  //     "RAWSTITCHCOUNT": 99000,
  //     "INLSTITCHCOUNT": 84000,
  //     "INLRUNTIME": 220,
  //     "INLSTOPTIME": 80,
  //     "PICKDISPOSETIME": 60,
  //     "MANUALSTITCHESPERPIECE": 2000,
  //     "MANUALPIECECOUNT": 10,
  //     "AUTOSTITCHESPERPIECE": 2500,
  //     "AUTOPIECECOUNT": 15,
  //     "CUTTERCOUNT": 123,
  //     "DUMMYDATA1": 123,
  //     "DUMMYDATA2": 123
  //   }
  //   testApi(testData);
  // }, [])

  useEffect(() => {
    if (ctxTVScreen.isLoggedIn === null) setIsLoggedIn(0);
    else setIsLoggedIn(+ctxTVScreen.isLoggedIn);

    if (+ctxTVScreen.isLoggedIn && ctxTVScreen.companyList.length === 0) {
      funGetCompanyList(ctxTVScreen.userName, ctxTVScreen.serverIp)
        .then(result => {
          // console.log(result);
          if (result.result === "success") {
            tvScreenCtx.setCompanyList(result.prodUnit);
          } else {
            alert("Company: Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [ctxTVScreen.isLoggedIn])

  useEffect(() => {
    // Specify the target for the spinner to show
    createSpinner({ target: document.getElementById("root"), type: 'Bootstrap' });
  }, []);

  const onExitBtn = () => {
    setIsLoggedIn(0);
    tvScreenCtx.updateUsrName({ UserName: null, isLoggedIn: "0", ServerIp: ctxTVScreen.serverIp });
  }

  const onClickReportsBtn = () => {
    setIsReportsSidebar(!isReportsSidebar);
    // console.log(isReportsSidebar);
  }

  const onClickHandlerExitBtnReports = () => {
    setIsTv(true);
    setIsTVLine(false);
    setIsFactory(false);
    setIsLine(false);
    setIsProcess(false);
    setIsDownTime(false);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(false);
    setIsLineEff(false);
  }

  const tvSelected = () => {
    setIsTv(true);
    setIsTVLine(false);
    setIsFactory(false);
    setIsLine(false);
    setIsProcess(false);
    setIsDownTime(false);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(false);
    setIsLineEff(false);
  }
  
  const tvSelectedLine = () => {
    setIsTv(false);
    setIsTVLine(true);
    setIsFactory(false);
    setIsLine(false);
    setIsProcess(false);
    setIsDownTime(false);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(false);
    setIsLineEff(false);
  }

  const factorySelected = () => {
    setIsTv(false);
    setIsTVLine(false);
    setIsFactory(true);
    setIsLine(false);
    setIsProcess(false);
    setIsDownTime(false);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(false);
    setIsLineEff(false);
  }

  const lineSelected = () => {
    setIsTv(false);
    setIsTVLine(false);
    setIsFactory(false);
    setIsLine(true);
    setIsProcess(false);
    setIsDownTime(false);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(false);
    setIsLineEff(false);
  }

  const processSelected = () => {
    setIsTv(false);
    setIsTVLine(false);
    setIsFactory(false);
    setIsLine(false);
    setIsProcess(true);
    setIsDownTime(false);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(false);
    setIsLineEff(false);
  }

  const downTimeSelected = () => {
    setIsTv(false);
    setIsTVLine(false);
    setIsFactory(false);
    setIsLine(false);
    setIsProcess(false);
    setIsDownTime(true);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(false);
    setIsLineEff(false);
  }

  const motionAnalysisSelected = () => {
    setIsTv(false);
    setIsTVLine(false);
    setIsFactory(false);
    setIsLine(false);
    setIsProcess(false);
    setIsDownTime(false);
    setIsMotionAnalyis(true);
    setIsWhiteBoard(false);
    setIsLineEff(false);
  }

  const whiteBoardSelected = () => {
    setIsTv(false);
    setIsTVLine(false);
    setIsFactory(false);
    setIsLine(false);
    setIsProcess(false);
    setIsDownTime(false);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(true);
    setIsLineEff(false);
  }

  const LineEffReport = () => {
    setIsTv(false);
    setIsTVLine(false);
    setIsFactory(false);
    setIsLine(false);
    setIsProcess(false);
    setIsDownTime(false);
    setIsMotionAnalyis(false);
    setIsWhiteBoard(false);
    setIsLineEff(true);
  }

  return (
    <div className="App" >
      {!isLoggedIn && (
        <LoginInputs />
      )}
      {isLoggedIn ? (
        <Fragment>
          <ReportSidebar
            isReportsSidebar={isReportsSidebar}
            factorySelected={factorySelected}
            lineSelected={lineSelected}
            processSelected={processSelected}
            downTimeSelected={downTimeSelected}
            motionAnalysisSelected={motionAnalysisSelected}
            whiteBoardSelected={whiteBoardSelected}
            tvSelected={tvSelected}
            tvSelectedLine={tvSelectedLine}
            LineEffReport={LineEffReport}
            
          />
          {isTV && (<TVDisplayGrid height={height} width={width} onExitBtn={onExitBtn} onClickReportsBtn={onClickReportsBtn}/>)}
          {isTVLine && (<TVDisplayGridLine height={height} width={width} onExitBtn={onExitBtn} onClickReportsBtn={onClickReportsBtn}/>)}
          {isFactory && (<FloorReport onClickHandlerExitBtnReports={onClickHandlerExitBtnReports} />)}
          {isLine && (<LineProdBarChart onClickHandlerExitBtnReports={onClickHandlerExitBtnReports} />)}
          {isDownTime && (<DownTimeReport onClickHandlerExitBtnReports={onClickHandlerExitBtnReports} />)}
          {(isProcess) && (<ProcessWiseReport onClickHandlerExitBtnReports={onClickHandlerExitBtnReports} />)}
          {(isMotionAnalyis && (<MotionAnalysisReport onClickHandlerExitBtnReports={onClickHandlerExitBtnReports} />))}
          {(isWhiteBoard && (<WhiteBoardGrid onClickHandlerExitBtnReports={onClickHandlerExitBtnReports} />))}
          {(isLineEff && (<LineEfficiencyReport onClickHandlerExitBtnReports={onClickHandlerExitBtnReports}/>))}
        </Fragment>
      ) : ""}
    </div>
  );
}

export default App;
