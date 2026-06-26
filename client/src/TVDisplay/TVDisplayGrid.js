import React, { useContext, useState, useEffect, useRef, Fragment } from "react";
import moment from "moment";
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, Resize, dataBound, Cell } from "@syncfusion/ej2-react-grids";
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns"
import CtxTVScreen from "../Interface/TV-Screen-Context";
import { funGetFloorDetails, funGetLineDetails, funGetLineProdStatus, funGetProdUnitDetails, funGetShiftDetails, funGetLineEffRepDetails } from "../HelpFunctions/ServerCommn";
// import { funGetLineDetailsline, funGetLineEffRepDetails, funGetProdUnitDetails, funGetShiftDetails } from "../HelpFunctions/ServerCommn";
import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import useWindowDimensions from "../Hooks/useWindowDimensions";

import "./TVDisplayGrid.css";
import ReportSidebar from "../Reports/ReportSidebar";
import TVDownTimeRpt from "./TVDownTimeRpt";
import LineEfficiencyReport from "../TVLineEffReports/LineEffRepUpd"

var cycleTimer = null;
var cycleTimer2 = null;
var refreshTimer = null;
var g_TVDispGrid_Ref = null;

let flagBlack = true;

const TVDisplayGrid = (props) => {
  const tvScreenCtx = useContext(CtxTVScreen);

  const { width } = useWindowDimensions();

  const [isShiftReport, setIsShiftReport] = useState(false);
  const [tvDispSourceData, setTVDispSourceData] = useState([]);
  const [tvDispData, setTVDispData] = useState([]);
  const [companyList, setCompanyList] = useState(tvScreenCtx.companyList);
  const [selCompany, setSelCompany] = useState(null);
  const [prodUnitList, setProdUnitList] = useState(tvScreenCtx.prodUnit);
  const [selProdUnit, setSelProdUnit] = useState(null);
  const [floorList, setFloorList] = useState([]);
  const [selFloor, setSelFloor] = useState(null);
  const [lineNames, setLineNames] = useState([]);
  const [selLine, setSelLine] = useState(null);
  const [shifts, setShifts] = useState([]);
  const [selShift, setSelShift] = useState(null);
  const [sliceValue, setSliceValue] = useState(6);
  const [h1Visible, setH1Visible] = useState(true);
  const [h2Visible, setH2Visible] = useState(true);
  const [h3Visible, setH3Visible] = useState(true);
  const [h4Visible, setH4Visible] = useState(true);
  const [h5Visible, setH5Visible] = useState(false);
  const [h6Visible, setH6Visible] = useState(false);
  const [h7Visible, setH7Visible] = useState(false);
  const [h8Visible, setH8Visible] = useState(false);
  const [h9Visible, setH9Visible] = useState(false);
  const [h10Visible, setH10Visible] = useState(false);
  const [h11Visible, setH11Visible] = useState(false);
  const [h12Visible, setH12Visible] = useState(false);
  const [isFullReport, setIsFullReport] = useState(false);
  const [isBlackReport, setIsBlackReport] = useState(false);
  const [isH5Null, setIsH5Null] = useState(true);
  const [isH9Null, setIsH9Null] = useState(true);
  const [playBtnIcon, setPlayBtnIcon] = useState("e-icons e-large e-play");
  const [selHeadTxt, setSelHeadTxt] = useState(null);
  const [selDeviceNo, setSelDeviceNo] = useState(null);
  const [isDownTimeRpt, setIsDownTimeRpt] = useState(false);
  const [boolChk, setBoolChk] = useState(false);

  const [totalData, setTotalData] = useState([]);
  const [storeData, setStoreData] = useState()

  const tvDispSourceDataRef = useRef(tvDispSourceData);
  const sliceValueRef = useRef(sliceValue);
  const h1VisibleRef = useRef(h1Visible);
  const h2VisibleRef = useRef(h2Visible);
  const h3VisibleRef = useRef(h3Visible);
  const h4VisibleRef = useRef(h4Visible);
  const h5VisibleRef = useRef(h5Visible);
  const h6VisibleRef = useRef(h6Visible);
  const h7VisibleRef = useRef(h7Visible);
  const h8VisibleRef = useRef(h8Visible);
  const h9VisibleRef = useRef(h9Visible);
  const h10VisibleRef = useRef(h10Visible);
  const h11VisibleRef = useRef(h11Visible);
  const h12VisibleRef = useRef(h12Visible);
  const isH5NullRef = useRef(isH5Null);
  const isH9NullRef = useRef(isH9Null);
  const isFullReportRef = useRef(isFullReport);
  const isShiftReportRef = useRef(isShiftReport);
  const tvDispDataRef = useRef(tvDispData);
  const showGroupRef = useRef("group1");
  const groupCntRef = useRef(1);
  const showGroupCntRef = useRef(1);

  const hourSetRef = useRef(1);



  useEffect(() => {
    if (tvScreenCtx.companyList.length > 0) {
      setCompanyList(tvScreenCtx.companyList);
      setSelCompany(tvScreenCtx.companyList[0].COMPANYID);
    }
  }, [tvScreenCtx.companyList]);

  useEffect(() => {
    if (selCompany !== null) {
      funGetProdUnitDetails(tvScreenCtx.userName, selCompany, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            setProdUnitList(result.prodUnit);
            setSelProdUnit(result.prodUnit[0].UNITNAME);
          } else {
            alert("Prod Unit: Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selCompany]);

  useEffect(() => {
    if (selProdUnit !== null) {
      funGetFloorDetails(selProdUnit, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            setFloorList(result.floors);
            setSelFloor(result.floors[0].FLOOR);
          } else {
            alert("Line: Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selProdUnit]);

  useEffect(() => {
    if (selFloor !== null) {
      funGetLineDetails(selProdUnit, selFloor, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            setLineNames(result.lines);
            setSelLine(result.lines[0].LINE);
          } else {
            alert("Line: Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selFloor]);

  useEffect(() => {
    if (selLine !== null) {
      funGetShiftDetails(selLine, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            setShifts(result.shifts);
            setSelShift(result.shifts[0].SHIFT);
          } else {
            alert("Shift: Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selLine]);


  useEffect(() => {
    // console.log("===> ",isBlackReport, flagBlack, selCompany, selProdUnit, selLine, selShift)
    if (flagBlack === true && selCompany && selProdUnit && selLine && selShift) {
      funGetLineEffRepDetails(selCompany, selProdUnit, selLine, selShift, tvScreenCtx.serverIp).then((result) => {
        // console.log("resultBlack => ", result);
        //Commented by Kamal if (refreshTimer !== null) clearInterval(refreshTimer);

        setTotalData(result.lineEffDetails);
        // console.log("resultBlack2 => ", result.lineEffDetails);

        let stateData = [
          { title: "REWORK", value: 0, columnColors: 'yellow' },
          { title: "REJECTION", value: result.lineEffDetails[0]?.REJQTY || '0', columnColors: 'red' },
          { title: "GOOD", value: result.lineEffDetails[0]?.GQTY || '0', columnColors: 'green' },
          { title: "PCS CHECKED", value: result.lineEffDetails[0]?.TOTQTY || '0', columnColors: 'blue' }
        ];

        setStoreData([...stateData].sort((a, b) => a.value - b.value))
      }).catch((e) => {
        alert(e.message);
      });
    }
  }, [boolChk]);

  const safeTotalData = totalData?.[0] ? totalData : [];

  const cycleTimerHandler = () => {
    var stateSliceValue = sliceValueRef.current;
    var stateTVdispData = tvDispDataRef.current;
    // var stateSliceValue = sliceValueRef.current + 6;
    // var stateTVdispData = tvDispSourceDataRef.current.slice(sliceValueRef.current, stateSliceValue);
    // if (stateSliceValue >= tvDispSourceDataRef.current.length) stateSliceValue = 0;
    // console.log(isH9NullRef.current, isH5NullRef.current, showGroupRef.current);
    // console.log("check => ", isH9NullRef.current);
    if (isH9NullRef.current == true) {
      // console.log("check ====>", isH5NullRef.current)
      if (isH5NullRef.current == true) {
        switch (showGroupRef.current) {
          case "group1": {
            if (cycleTimer) {
              clearInterval(cycleTimer);
              cycleTimer = null;
            }           
            cycleTimer = setInterval(cycleTimerHandler, 15000);
            // h1VisibleRef.current = true;
            // h2VisibleRef.current = true;
            // h3VisibleRef.current = true;
            // h4VisibleRef.current = true;
            // h5VisibleRef.current = false;
            // h6VisibleRef.current = false;
            // h7VisibleRef.current = false;
            // h8VisibleRef.current = false;
            // h9VisibleRef.current = false;
            // h10VisibleRef.current = false;
            // h11VisibleRef.current = false;
            // h12VisibleRef.current = false;
            setH1Visible(true);
            setH2Visible(true);
            setH3Visible(true);
            setH4Visible(true);
            setH5Visible(false);
            setH6Visible(false);
            setH7Visible(false);
            setH8Visible(false);
            setH9Visible(false);
            setH10Visible(false);
            setH11Visible(false);
            setH12Visible(false);
            isFullReportRef.current = false;
            isShiftReportRef.current = false;
            setIsFullReport(false);
            setIsShiftReport(false);
            setIsBlackReport(false);
            // console.log(showGroupCntRef.current, groupCntRef.current);
            // console.log("check 1")
            showGroupCntRef.current++;
            if (showGroupCntRef.current < groupCntRef.current) showGroupRef.current = "group1"
            else showGroupRef.current = "group4"

            // console.log(showGroupCntRef.current, showGroupRef.current)
            stateSliceValue = sliceValueRef.current + 6;
            // console.log(sliceValueRef.current, stateSliceValue);
            stateTVdispData = tvDispSourceDataRef.current.slice(sliceValueRef.current, stateSliceValue);
            // stateTVdispData = stateTVdispData.filter((item) => item.SEATNO !== 999);
            // console.log(stateSliceValue, tvDispSourceDataRef.current.length);
            if (stateSliceValue >= tvDispSourceDataRef.current.length - 1) stateSliceValue = 0;
          } break;
          case "group4": {
            // console.log("check 2")
            let tempFilter = tvDispSourceDataRef.current.filter((item) => item.H9 != null)
            if (tempFilter.length > 0) {
              isShiftReportRef.current = false;
              isFullReportRef.current = true;
              setIsFullReport(true);
              setIsShiftReport(false);
              setIsBlackReport(false)
            } else {
              isShiftReportRef.current = true;
              isFullReportRef.current = false;
              setIsFullReport(false);
              setIsShiftReport(true);
              setIsBlackReport(false)
            }
            showGroupRef.current = "group5"
          } break;
          case "group5": {
            // console.log("check 3")
            setBoolChk(prev => !prev);
            // console.log("group5")
            let tempFilter = tvDispSourceDataRef.current.filter((item) => item.H9 != null)
            if (tempFilter.length > 0) {
              isShiftReportRef.current = false;
              isFullReportRef.current = true;
              setIsFullReport(true);
              setIsShiftReport(false);
              setIsBlackReport(false)
            } else {
              isShiftReportRef.current = true;
              isFullReportRef.current = false;
              setIsFullReport(false);
              setIsShiftReport(true);
              setIsBlackReport(false)
            }

            showGroupRef.current = "group6"
            // showGroupCntRef.current = 0;
          } break;
          case "group6": {
            // console.log("check 4")
            // console.log("group6")            
            setIsFullReport(false);
            setIsShiftReport(false);
            setIsBlackReport(true);
            isShiftReportRef.current = false;
            isFullReportRef.current = false;
            if (cycleTimer) {
              clearInterval(cycleTimer);
              cycleTimer = null;
            }
            cycleTimer = setInterval(cycleTimerHandler, 120000);
            // console.log("check 1")
            showGroupRef.current = "group1"
            showGroupCntRef.current = 0;
          } break;
        }
      } else {
        switch (showGroupRef.current) {

          case "group1": {
            // console.log("check 5")
            if (cycleTimer) {
              clearInterval(cycleTimer);
              cycleTimer = null;
            }           
            cycleTimer = setInterval(cycleTimerHandler, 15000);
            // h1VisibleRef.current = true;
            // h2VisibleRef.current = true;
            // h3VisibleRef.current = true;
            // h4VisibleRef.current = true;
            // h5VisibleRef.current = false;
            // h6VisibleRef.current = false;
            // h7VisibleRef.current = false;
            // h8VisibleRef.current = false;
            // h9VisibleRef.current = false;
            // h10VisibleRef.current = false;
            // h11VisibleRef.current = false;
            // h12VisibleRef.current = false;
            setH1Visible(true);
            setH2Visible(true);
            setH3Visible(true);
            setH4Visible(true);
            setH5Visible(false);
            setH6Visible(false);
            setH7Visible(false);
            setH8Visible(false);
            setH9Visible(false);
            setH10Visible(false);
            setH11Visible(false);
            setH12Visible(false);
            isFullReportRef.current = false;
            isShiftReportRef.current = false;
            setIsFullReport(false);
            setIsShiftReport(false);
            setIsBlackReport(false)
            showGroupRef.current = "group2"
            stateSliceValue = sliceValueRef.current + 6;
            stateTVdispData = tvDispSourceDataRef.current.slice(sliceValueRef.current, stateSliceValue);
            // stateTVdispData = stateTVdispData.filter((item) => item.SEATNO !== 999);
            // console.log(stateSliceValue, tvDispSourceDataRef.current.length);
            if (stateSliceValue >= tvDispSourceDataRef.current.length - 1) stateSliceValue = 0;
            // console.log(stateTVdispData);
          } break;
          case "group2": {
            // console.log("check 6")
            // h1VisibleRef.current = false;
            // h2VisibleRef.current = false;
            // h3VisibleRef.current = false;
            // h4VisibleRef.current = false;
            // h5VisibleRef.current = true;
            // h6VisibleRef.current = true;
            // h7VisibleRef.current = true;
            // h8VisibleRef.current = true;
            // h9VisibleRef.current = false;
            // h10VisibleRef.current = false;
            // h11VisibleRef.current = false;
            // h12VisibleRef.current = false;
            setH1Visible(false);
            setH2Visible(false);
            setH3Visible(false);
            setH4Visible(false);
            setH5Visible(true);
            setH6Visible(true);
            setH7Visible(true);
            setH8Visible(true);
            setH9Visible(false);
            setH10Visible(false);
            setH11Visible(false);
            setH12Visible(false);
            showGroupCntRef.current++;
            if (showGroupCntRef.current < groupCntRef.current) showGroupRef.current = "group1"
            else showGroupRef.current = "group4"
            // console.log(stateTVdispData);
          } break;
          case "group4": {
            // console.log("check 7")
            // console.log("Group4");
            let tempFilter = tvDispSourceDataRef.current.filter((item) => item.H9 != null)
            if (tempFilter.length > 0) {
              isShiftReportRef.current = false;
              isFullReportRef.current = true;
              setIsFullReport(true);
              setIsShiftReport(false);
              setIsBlackReport(false)
            } else {
              isShiftReportRef.current = true;
              isFullReportRef.current = false;
              setIsFullReport(false);
              setIsShiftReport(true);
              setIsBlackReport(false)
            }
            showGroupRef.current = "group5"
          } break;
          case "group5": {
            // console.log("check 8")
            setBoolChk(prev => !prev);
            // console.log("group5")
            // console.log("Group5");
            let tempFilter = tvDispSourceDataRef.current.filter((item) => item.H9 != null)
            if (tempFilter.length > 0) {
              isShiftReportRef.current = false;
              isFullReportRef.current = true;
              setIsFullReport(true);
              setIsShiftReport(false);
              setIsBlackReport(false)
            } else {
              isShiftReportRef.current = true;
              isFullReportRef.current = false;
              setIsFullReport(false);
              setIsShiftReport(true);
              setIsBlackReport(false)
            }
            // showGroupCntRef.current = 0; 

            showGroupRef.current = "group6"
          } break;
          case "group6": {
            // console.log("check 9")
            // console.log("group6")

            setIsFullReport(false);
            setIsShiftReport(false);
            setIsBlackReport(true);
            isShiftReportRef.current = false;
            isFullReportRef.current = false;
            if (cycleTimer) {
              clearInterval(cycleTimer);
              cycleTimer = null;
            }
            cycleTimer = setInterval(cycleTimerHandler, 120000);
            console.log("check 2")
            showGroupRef.current = "group1"
            showGroupCntRef.current = 0;
          } break;
        }
      }
    } else {
      switch (showGroupRef.current) {
        case "group1": {
          // console.log("check 10")
          if (cycleTimer) {
            clearInterval(cycleTimer);
            cycleTimer = null;
          }          
          cycleTimer = setInterval(cycleTimerHandler, 15000);
          // h1VisibleRef.current = true;
          // h2VisibleRef.current = true;
          // h3VisibleRef.current = true;
          // h4VisibleRef.current = true;
          // h5VisibleRef.current = false;
          // h6VisibleRef.current = false;
          // h7VisibleRef.current = false;
          // h8VisibleRef.current = false;
          // h9VisibleRef.current = false;
          // h10VisibleRef.current = false;
          // h11VisibleRef.current = false;
          // h12VisibleRef.current = false;
          setH1Visible(true);
          setH2Visible(true);
          setH3Visible(true);
          setH4Visible(true);
          setH5Visible(false);
          setH6Visible(false);
          setH7Visible(false);
          setH8Visible(false);
          setH9Visible(false);
          setH10Visible(false);
          setH11Visible(false);
          setH12Visible(false);
          isFullReportRef.current = false;
          isShiftReportRef.current = false;
          setIsFullReport(false);
          setIsShiftReport(false);
          showGroupRef.current = "group2"
          stateSliceValue = sliceValueRef.current + 6;
          stateTVdispData = tvDispSourceDataRef.current.slice(sliceValueRef.current, stateSliceValue);
          // stateTVdispData = stateTVdispData.filter((item) => item.SEATNO !== 999);
          // console.log(stateSliceValue, tvDispSourceDataRef.current.length);
          if (stateSliceValue >= tvDispSourceDataRef.current.length - 1) stateSliceValue = 0;
        } break;
        case "group2": {
          // console.log("check 11")
          // h1VisibleRef.current = false;
          // h2VisibleRef.current = false;
          // h3VisibleRef.current = false;
          // h4VisibleRef.current = false;
          // h5VisibleRef.current = true;
          // h6VisibleRef.current = true;
          // h7VisibleRef.current = true;
          // h8VisibleRef.current = true;
          // h9VisibleRef.current = false;
          // h10VisibleRef.current = false;
          // h11VisibleRef.current = false;
          // h12VisibleRef.current = false;
          setH1Visible(false);
          setH2Visible(false);
          setH3Visible(false);
          setH4Visible(false);
          setH5Visible(true);
          setH6Visible(true);
          setH7Visible(true);
          setH8Visible(true);
          setH9Visible(false);
          setH10Visible(false);
          setH11Visible(false);
          setH12Visible(false);
          showGroupRef.current = "group3"
        } break;
        case "group3": {
          // console.log("check 12")
          // h1VisibleRef.current = false;
          // h2VisibleRef.current = false;
          // h3VisibleRef.current = false;
          // h4VisibleRef.current = false;
          // h5VisibleRef.current = false;
          // h6VisibleRef.current = false;
          // h7VisibleRef.current = true;
          // h8VisibleRef.current = true;
          // h9VisibleRef.current = true;
          // h10VisibleRef.current = true;
          // h11VisibleRef.current = false;
          // h12VisibleRef.current = false;
          setH1Visible(false);
          setH2Visible(false);
          setH3Visible(false);
          setH4Visible(false);
          setH5Visible(false);
          setH6Visible(false);
          setH7Visible(true);
          setH8Visible(true);
          setH9Visible(true);
          setH10Visible(true);
          setH11Visible(false);
          setH12Visible(false);
          showGroupCntRef.current++;
          if (showGroupCntRef.current < groupCntRef.current) showGroupRef.current = "group1"
          else showGroupRef.current = "group4"
          // console.log(groupCntRef.current, showGroupCntRef.current);
        } break;
        case "group4": {
          // console.log("check 13")
          let tempFilter = tvDispSourceDataRef.current.filter((item) => item.H9 != null)
          if (tempFilter.length > 0) {
            isShiftReportRef.current = false;
            isFullReportRef.current = true;
            setIsFullReport(true);
            setIsShiftReport(false);
          } else {
            isShiftReportRef.current = true;
            isFullReportRef.current = false;
            setIsFullReport(false);
            setIsShiftReport(true);
          }
          showGroupRef.current = "group5"
        } break;
        case "group5": {
          // console.log("check 14")  
          setBoolChk(prev => !prev);
          // console.log("group5")        
          let tempFilter = tvDispSourceDataRef.current.filter((item) => item.H9 != null)
          if (tempFilter.length > 0) {
            isShiftReportRef.current = false;
            isFullReportRef.current = true;
            setIsFullReport(true);
            setIsShiftReport(false);
          } else {
            isShiftReportRef.current = true;
            isFullReportRef.current = false;
            setIsFullReport(false);
            setIsShiftReport(true);
          }
          showGroupRef.current = "group6"
          // showGroupCntRef.current = 0;
        } break;
        case "group6": {
          // console.log("check 15")
          // console.log("group6")
          setIsFullReport(false);
          setIsShiftReport(false);
          setIsBlackReport(true);
          isShiftReportRef.current = false;
          isFullReportRef.current = false;
          if (cycleTimer) {
            clearInterval(cycleTimer);
            cycleTimer = null;
          }
          cycleTimer = setInterval(cycleTimerHandler, 120000);
          // console.log("check 3")
          showGroupRef.current = "group1"
          showGroupCntRef.current = 0;
          //Commented by Kamal if (cycleTimer) {
          //Commented by Kamal clearInterval(cycleTimer);
          //Commented by Kamal }
        } break;
      }
    }
    sliceValueRef.current = stateSliceValue;
    setSliceValue(stateSliceValue);
    setTVDispData(stateTVdispData);
    tvDispDataRef.current = stateTVdispData;
  };

  useEffect(() => {
    if (g_TVDispGrid_Ref !== null) g_TVDispGrid_Ref.refresh();
  }, [h1Visible, tvDispData, h5Visible, h9Visible]);

  const refreshTimerHandler = () => {
    // console.log("check 1 = ", selProdUnit, selLine, selShift, tvScreenCtx.serverIp)
    funGetLineProdStatus(selProdUnit, selLine, selShift, tvScreenCtx.serverIp)
      .then(result => {
        // console.log("resultChk1 => ", result)
        if (result.result === "success") {
          result.prodStatus.map((item) => {
            if (item.DSAM !== null) item.DSAM = item.DSAM.toFixed(2);
            else item.DSAM = 0;
            if (item.EFF !== null) item.EFF = item.EFF.toFixed(0);
            else item.EFF = 0;
            if (item.SEATNO === 999) {
              if (item.H1 != null) item.H1 = item.H1.toFixed(1);
              if (item.H2 != null) item.H2 = item.H2.toFixed(1);
              if (item.H3 != null) item.H3 = item.H3.toFixed(1);
              if (item.H4 != null) item.H4 = item.H4.toFixed(1);
              if (item.H5 != null) item.H5 = item.H5.toFixed(1);
              if (item.H6 != null) item.H6 = item.H6.toFixed(1);
              if (item.H7 != null) item.H7 = item.H7.toFixed(1);
              if (item.H8 != null) item.H8 = item.H8.toFixed(1);
              if (item.H9 != null) item.H9 = item.H9.toFixed(1);
              if (item.H10 != null) item.H10 = item.H10.toFixed(1);
              if (item.H11 != null) item.H11 = item.H11.toFixed(1);
              if (item.H12 != null) item.H12 = item.H12.toFixed(1);
            }
          });
          if (cycleTimer !== null) clearInterval(cycleTimer);
          if (refreshTimer !== null) clearInterval(refreshTimer);
          refreshTimer = setInterval(refreshTimerHandler, 360000);
          cycleTimer = setInterval(cycleTimerHandler, 15000);
          let stateTVdispData = result.prodStatus.slice(0, 6);
          let tempFilter = result.prodStatus.filter((item) => item.H5 != null)
          if (tempFilter.length > 0) {
            let tempFilter = result.prodStatus.filter((item) => item.H9 != null)
            if (tempFilter.length > 0) {
              setIsH9Null(false);
              isH9NullRef.current = false;
            } else {
              setIsH9Null(true);
              isH9NullRef.current = true;
              setIsH5Null(false);
              isH5NullRef.current = false;
            }
            showGroupRef.current = "group2"
            showGroupCntRef.current = 0;
          } else {
            setIsH9Null(true);
            isH9NullRef.current = true;
            setIsH5Null(true);
            isH5NullRef.current = true;
            showGroupRef.current = "group1"
            showGroupCntRef.current = 1;
          }
          // h1VisibleRef.current = true;
          // h2VisibleRef.current = true;
          // h3VisibleRef.current = true;
          // h4VisibleRef.current = true;
          // h5VisibleRef.current = false;
          // h6VisibleRef.current = false;
          // h7VisibleRef.current = false;
          // h8VisibleRef.current = false;
          // h9VisibleRef.current = false;
          // h10VisibleRef.current = false;
          // h11VisibleRef.current = false;
          // h12VisibleRef.current = false;
          setH1Visible(true);
          setH2Visible(true);
          setH3Visible(true);
          setH4Visible(true);
          setH5Visible(false);
          setH6Visible(false);
          setH7Visible(false);
          setH8Visible(false);
          setH9Visible(false);
          setH10Visible(false);
          setH11Visible(false);
          setH12Visible(false);
          setSliceValue(6);
          sliceValueRef.current = 6;
          setTVDispData(stateTVdispData);
          tvDispDataRef.current = stateTVdispData;
          // console.log("=======**",result.prodStatus);
          setTVDispSourceData(result.prodStatus);
          tvDispSourceDataRef.current = result.prodStatus;
          groupCntRef.current = Math.ceil(+(result.prodStatus.length / 6).toFixed(2));
        } else {
          alert("Communication issue. Please refresh or contact Administrator")
          setTVDispData([]);
          tvDispDataRef.current = [];
          setTVDispSourceData([]);
          tvDispSourceDataRef.current = [];
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }

  useEffect(() => {
    if (selLine !== null && selShift !== null) {
      // console.log("check 2 = ", selProdUnit, selLine, selShift, tvScreenCtx.serverIp)
      funGetLineProdStatus(selProdUnit, selLine, selShift, tvScreenCtx.serverIp)
        .then(result => {
          // console.log("resultChk2 => ", result)
          if (result.result === "success") {
            result.prodStatus.map((item) => {
              if (item.DSAM !== null) item.DSAM = item.DSAM.toFixed(2);
              else item.DSAM = 0;
              if (item.EFF !== null) item.EFF = item.EFF.toFixed(0);
              else item.EFF = 0;
              if (item.SEATNO === 999) {
                if (item.H1 != null) item.H1 = item.H1.toFixed(1);
                if (item.H2 != null) item.H2 = item.H2.toFixed(1);
                if (item.H3 != null) item.H3 = item.H3.toFixed(1);
                if (item.H4 != null) item.H4 = item.H4.toFixed(1);
                if (item.H5 != null) item.H5 = item.H5.toFixed(1);
                if (item.H6 != null) item.H6 = item.H6.toFixed(1);
                if (item.H7 != null) item.H7 = item.H7.toFixed(1);
                if (item.H8 != null) item.H8 = item.H8.toFixed(1);
                if (item.H9 != null) item.H9 = item.H9.toFixed(1);
                if (item.H10 != null) item.H10 = item.H10.toFixed(1);
                if (item.H11 != null) item.H11 = item.H11.toFixed(1);
                if (item.H12 != null) item.H12 = item.H12.toFixed(1);
              }
            });
            if (cycleTimer !== null) clearInterval(cycleTimer);
            if (refreshTimer !== null) clearInterval(refreshTimer);
            refreshTimer = setInterval(refreshTimerHandler, 360000);
            cycleTimer = setInterval(cycleTimerHandler, 15000);
            let stateTVdispData = result.prodStatus.slice(0, 6);
            let tempFilter = result.prodStatus.filter((item) => item.H5 != null)
            if (tempFilter.length > 0) {
              let tempFilter = result.prodStatus.filter((item) => item.H9 != null)
              if (tempFilter.length > 0) {
                setIsH9Null(false);
                isH9NullRef.current = false;
              } else {
                setIsH9Null(true);
                isH9NullRef.current = true;
                setIsH5Null(false);
                isH5NullRef.current = false;
              }
              showGroupRef.current = "group2"
              showGroupCntRef.current = 0;
            } else {
              setIsH9Null(true);
              isH9NullRef.current = true;
              setIsH5Null(true);
              isH5NullRef.current = true;
              showGroupRef.current = "group1"
              showGroupCntRef.current = 1;
            }
            // h1VisibleRef.current = true;
            // h2VisibleRef.current = true;
            // h3VisibleRef.current = true;
            // h4VisibleRef.current = true;
            // h5VisibleRef.current = false;
            // h6VisibleRef.current = false;
            // h7VisibleRef.current = false;
            // h8VisibleRef.current = false;
            // h9VisibleRef.current = false;
            // h10VisibleRef.current = false;
            // h11VisibleRef.current = false;
            // h12VisibleRef.current = false;
            setH1Visible(true);
            setH2Visible(true);
            setH3Visible(true);
            setH4Visible(true);
            setH5Visible(false);
            setH6Visible(false);
            setH7Visible(false);
            setH8Visible(false);
            setH9Visible(false);
            setH10Visible(false);
            setH11Visible(false);
            setH12Visible(false);
            setSliceValue(6);
            sliceValueRef.current = 6;
            setTVDispData(stateTVdispData);
            tvDispDataRef.current = stateTVdispData;
            // console.log("======>***",result.prodStatus);
            setTVDispSourceData(result.prodStatus);
            tvDispSourceDataRef.current = result.prodStatus;
            groupCntRef.current = Math.ceil(+(result.prodStatus.length / 6).toFixed(2));
          } else {
            alert("Communication issue. Please refresh or contact Administrator")
            setTVDispData([]);
            tvDispDataRef.current = [];
            setTVDispSourceData([]);
            tvDispSourceDataRef.current = [];
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selLine, selShift]);

  const dropDownCompanyList = () => {
    function onChangeHandler(args) {
      setSelCompany(args.value);
    }

    return (
      <DropDownListComponent
        id="dropdown"
        width={300}
        dataSource={companyList}
        placeholder="Select"
        fields={{ text: 'COMPANYID', value: 'COMPANYID' }}
        change={onChangeHandler}
        value={selCompany}
      />);
  }

  const dropDownProdUnitList = () => {
    function onChangeHandler(args) {
      setSelProdUnit(args.value);
    }

    return (
      <DropDownListComponent
        id="dropdown"
        width={375}
        dataSource={prodUnitList}
        placeholder="Select"
        fields={{ text: 'UNITNAME', value: 'UNITNAME' }}
        change={onChangeHandler}
        value={selProdUnit}
      />);
  }

  const dropDownFloorList = () => {
    function onChangeHandler(args) {
      setSelFloor(args.value);
    }

    return (
      <DropDownListComponent
        id="dropdown"
        width={75}
        dataSource={floorList}
        placeholder="Select"
        fields={{ text: 'FLOOR', value: 'FLOOR' }}
        change={onChangeHandler}
        value={selFloor}
      />);
  }

  const dropDownLineList = () => {
    function onChangeHandler(args) {
      setSelLine(args.value);
    }

    return (
      <DropDownListComponent
        id="dropdown"
        width={175}
        dataSource={lineNames}
        placeholder="Select"
        fields={{ text: 'LINE', value: 'LINE' }}
        change={onChangeHandler}
        value={selLine}
      />);
  }

  const dropDownShiftList = () => {
    function onChangeHandler(args) {
      setSelShift(args.value);
    }

    return (
      <DropDownListComponent
        id="dropdown"
        width={150}
        dataSource={shifts}
        placeholder="Select"
        fields={{ text: 'SHIFT', value: 'SHIFT' }}
        change={onChangeHandler}
        value={selShift}
      />);
  }

  const toolbarOptions = [
    { template: dropDownCompanyList },
    { template: dropDownProdUnitList },
    { template: dropDownFloorList },
    { template: dropDownLineList },
    { template: dropDownShiftList },
    {
      text: "Logout",
      tooltipText: "Logout",
      id: "exitBtn",
      prefixIcon: "e-changes-previous",
      align: "Right",
    },
  ];

  const toolbarClickHandler = (params) => {
    //console.log(params.item.text);
    switch (params.item.id) {
      case "exitBtn": {
        if (cycleTimer !== null) clearInterval(cycleTimer);
        if (refreshTimer !== null) clearInterval(refreshTimer);
        props.onExitBtn();
        break;
      }
    }
  }

  // const dataBoundHandler = () => {
  //   // if (g_TVDispGrid_Ref) {
  //   //   g_TVDispGrid_Ref.autoFitColumns(['OPERNAME', 'OPER']);
  //   // }
  // }

  const queryCellInfoHandler = (args) => {

    if (!isFullReport && !isShiftReport) {
      if (args.column.field === "OPRTORNAME") {
        args.cell.style.fontSize = "20px";
      }

      if (args.column.field === "OPERATION") {
        args.cell.style.fontSize = "20px";
      }
    } else if (isShiftReport) {
      if (args.column.field === "OPRTORNAME") {
        args.cell.style.fontSize = "15px";
      }

      if (args.column.field === "OPERATION") {
        args.cell.style.fontSize = "15px";
      }
    } else {
      if (args.column.field === "OPRTORNAME") {
        args.cell.style.fontSize = "10px";
        // args.cell.style.fontWeight = "Normal";
      }

      if (args.column.field === "OPERATION") {
        args.cell.style.fontSize = "10px";
        // args.cell.style.fontWeight = "Normal";
      }
    }

    if (args.column.field === "H1") {
      if (args.data.H1 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H1 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H2") {
      if (args.data.H2 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H2 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H3") {
      if (args.data.H3 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H3 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H4") {
      if (args.data.H4 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H4 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H5") {
      if (args.data.H5 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H5 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H6") {
      if (args.data.H6 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H6 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H7") {
      if (args.data.H7 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H7 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H8") {
      if (args.data.H8 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H8 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H9") {
      if (args.data.H9 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H9 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H10") {
      if (args.data.H10 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H10 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H11") {
      if (args.data.H11 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H11 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }

    if (args.column.field === "H12") {
      if (args.data.H12 < args.data.OPTORARGET) {
        args.cell.style.color = "red";
      } else if (args.data.H12 >= args.data.OPTORARGET) {
        args.cell.style.color = "green";
      }
      if (args.data.SEATNO === 999) args.cell.style.color = "purple";
    }
  }

  const destroyedHandler = (args) => {
    // console.log(isFullReport);
    // if (!isFullReport) {
    //   if (cycleTimer !== null) clearInterval(cycleTimer);
    //   if (refreshTimer !== null) clearInterval(refreshTimer);
    // }
  }

  const onClickReportsBtn = () => {
    props.onClickReportsBtn();
  }

  const onClickPlayBtn = () => {
    if (playBtnIcon === "e-icons e-large e-play") {
      setPlayBtnIcon("e-icons e-large e-pause");
      if (cycleTimer !== null) clearInterval(cycleTimer);
      if (refreshTimer !== null) clearInterval(refreshTimer);

    } else {
      setPlayBtnIcon("e-icons e-large e-play");
      refreshTimerHandler()
      refreshTimer = setInterval(refreshTimerHandler, 360000);
      cycleTimer = setInterval(cycleTimerHandler, 15000);
    }
  }

  const onCellSelectingHandler = (params) => {
    // console.log("===>475",params);
    if (playBtnIcon === "e-icons e-large e-play") params.cancel = true;
    else {
      // console.log(params.cellIndex.cellIndex, params.data[g_TVDispGrid_Ref.columns[params.cellIndex.cellIndex].headerText]);
      /*if (params.data[g_TVDispGrid_Ref.columns[params.cellIndex.cellIndex].headerText] === null) params.cancel = true;
      else {*/
      if (isShiftReport) {
        if (params.cellIndex.cellIndex < 7 || params.cellIndex.cellIndex > 14) params.cancel = true;
      } else {
        if (params.cellIndex.cellIndex < 7 || params.cellIndex.cellIndex > 16) params.cancel = true;
      }
      /*}*/
    }
  }

  const onCellSelectedHandler = (params) => {
    // console.log("====>213",params);
    setSelHeadTxt(g_TVDispGrid_Ref.columns[params.cellIndex.cellIndex].headerText);
    setSelDeviceNo(params.data.DEVICENO)
    setIsDownTimeRpt(true);
  }

  const setTVDownTimeRptHandler = () => {
    setIsDownTimeRpt(false);
  }

  const dataBound = (() => {

    // if(Cell.data.H1 === 'value'){
    //   Cell.style.background = '#f9920b';
    //   Cell.style.color = 'white';
    // }
  });

  return (
    <Fragment>
      {!isBlackReport && !isFullReport && !isShiftReport && (<div id="tvDispGrid" style={{ margin: "2px" }}>
        <div className="headerClass">
          <ButtonComponent
            cssClass='e-flat' iconCss='e-icons e-medium e-menu'
            onClick={onClickReportsBtn}
          />
          <h1 className="lineNameClass" style={{ width: width - 100 }}> LINE PRODUCTION FOR {selLine} </h1>
          <ButtonComponent
            cssClass='e-flat' iconCss={playBtnIcon}
            onClick={onClickPlayBtn}
          />
        </div>
        <GridComponent
          id="tvDispGrid"
          ref={(g) => (g_TVDispGrid_Ref = g)}
          dataSource={tvDispData}
          rowHeight={100}
          // height={props.height - 250}
          allowSorting={false}
          allowMultiSorting={false}
          allowSelection={true}
          selectionSettings={{
            cellSelectionMode: "Box",
            mode: "Cell",
            type: "Multiple"
          }}
          cellSelecting={onCellSelectingHandler}
          cellSelected={onCellSelectedHandler}
          allowResizing={false}
          allowEditing={false}
          allowKeyboard={true}
          allowFiltering={false}
          allowExcelExport={false}
          allowPdfExport={false}
          allowTextWrap={true}
          enableHeaderFocus={true}
          enableImmutableMode={false}
          showColumnChooser={false}
          toolbar={toolbarOptions}
          toolbarClick={toolbarClickHandler}
          gridLines="Both"
          // dataBound={dataBoundHandler}
          queryCellInfo={queryCellInfoHandler}
          destroyed={destroyedHandler}
          dataBound={dataBound}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="SEATNO"
              headerText="ID"
              visible={false}
              lockColumn={true}
              showInColumnChooser={false}
              isPrimaryKey={true}
            />
            <ColumnDirective
              field="DEVICENO"
              headerText="D. No"
              lockColumn={true}
              allowEditing={false}
              width={100}
            />
            <ColumnDirective
              field="OPRTORNAME"
              headerText="Operator"
              lockColumn={true}
              allowEditing={false}
              width={150}
            ></ColumnDirective>
            <ColumnDirective
              field="OPERATION"
              headerText="Operation"
              lockColumn={true}
              allowEditing={false}
              width={175}
            ></ColumnDirective>
            <ColumnDirective
              field="DSAM"
              headerText="SAM"
              lockColumn={true}
              allowEditing={false}
              width={130}
            ></ColumnDirective>
            <ColumnDirective
              field="TARGGAT100"
              headerText="100% TGT"
              lockColumn={true}
              allowEditing={false}
              width={115}
            ></ColumnDirective>
            <ColumnDirective
              field="OPTORARGET"
              headerText="OPER TGT"
              lockColumn={true}
              allowEditing={false}
              width={115}
            ></ColumnDirective>
            <ColumnDirective
              field="H1"
              headerText="H1"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h1Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H2"
              headerText="H2"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h2Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H3"
              headerText="H3"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h3Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H4"
              headerText="H4"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h4Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H5"
              headerText="H5"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h5Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H6"
              headerText="H6"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h6Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H7"
              headerText="H7"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h7Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H8"
              headerText="H8"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h8Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H9"
              headerText="H9"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h9Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H10"
              headerText="H10"
              lockColumn={true}
              allowEditing={false}
              width={115}
              visible={h10Visible}
            ></ColumnDirective>
            <ColumnDirective
              field="H11"
              headerText="H11"
              lockColumn={true}
              allowEditing={false}
              visible={h11Visible}
              width={115}
            ></ColumnDirective>
            <ColumnDirective
              field="H12"
              headerText="H12"
              lockColumn={true}
              visible={h12Visible}
              allowEditing={false}
              width={115}
            ></ColumnDirective>
            <ColumnDirective
              field="TOTAL"
              headerText="Total"
              lockColumn={true}
              allowEditing={false}
              width={115}
            ></ColumnDirective>
            <ColumnDirective
              field="EFF"
              headerText="EFF%"
              lockColumn={true}
              allowEditing={false}
              width={150}
            ></ColumnDirective>
          </ColumnsDirective>
          <Inject
            services={[Toolbar, Resize]}
          />
        </GridComponent>
      </div>)}
      {isShiftReport && (<div id="tvDispGridShift" style={{ margin: "2px" }}>
        <div className="headerClass">
          <ButtonComponent
            cssClass='e-flat' iconCss='e-icons e-medium e-menu'
            onClick={onClickReportsBtn}
          />
          <h1 className="lineNameClass" style={{ width: width - 100 }}> LINE PRODUCTION FOR {selLine} </h1>
          <ButtonComponent
            cssClass='e-flat' iconCss={playBtnIcon}
            onClick={onClickPlayBtn}
          />
        </div>
        <GridComponent
          id="tvDispGridShift"
          ref={(g) => (g_TVDispGrid_Ref = g)}
          dataSource={tvDispSourceData}
          // rowHeight={25}
          // height={props.height - 250}
          allowSorting={false}
          allowMultiSorting={false}
          allowSelection={true}
          selectionSettings={{
            cellSelectionMode: "Box",
            mode: "Cell",
            type: "Multiple"
          }}
          cellSelecting={onCellSelectingHandler}
          cellSelected={onCellSelectedHandler}
          allowResizing={false}
          allowEditing={false}
          allowKeyboard={true}
          allowFiltering={false}
          allowExcelExport={false}
          allowPdfExport={false}
          allowTextWrap={true}
          enableHeaderFocus={true}
          enableImmutableMode={false}
          showColumnChooser={false}
          toolbar={toolbarOptions}
          toolbarClick={toolbarClickHandler}
          gridLines="Both"
          // dataBound={dataBoundHandler}
          queryCellInfo={queryCellInfoHandler}
          destroyed={destroyedHandler}
          dataBound={dataBound}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="SEATNO"
              headerText="ID"
              visible={false}
              lockColumn={true}
              showInColumnChooser={false}
              isPrimaryKey={true}
            />
            <ColumnDirective
              field="DEVICENO"
              headerText="D. No"
              lockColumn={true}
              allowEditing={false}
              width={70}
            />
            <ColumnDirective
              field="OPRTORNAME"
              headerText="Operator"
              lockColumn={true}
              allowEditing={false}
              width={100}
            ></ColumnDirective>
            <ColumnDirective
              field="OPERATION"
              headerText="Operation"
              lockColumn={true}
              allowEditing={false}
              width={120}
            ></ColumnDirective>
            <ColumnDirective
              field="DSAM"
              headerText="SAM"
              lockColumn={true}
              allowEditing={false}
              width={80}
            ></ColumnDirective>
            <ColumnDirective
              field="TARGGAT100"
              headerText="100% TGT"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="OPTORARGET"
              headerText="OPER TGT"
              lockColumn={true}
              allowEditing={false}
              width={115}
            ></ColumnDirective>
            <ColumnDirective
              field="H1"
              headerText="H1"
              lockColumn={true}
              allowEditing={false}
              width={75}
            ></ColumnDirective>
            <ColumnDirective
              field="H2"
              headerText="H2"
              lockColumn={true}
              allowEditing={false}
              width={75}
            ></ColumnDirective>
            <ColumnDirective
              field="H3"
              headerText="H3"
              lockColumn={true}
              allowEditing={false}
              width={75}
            ></ColumnDirective>
            <ColumnDirective
              field="H4"
              headerText="H4"
              lockColumn={true}
              allowEditing={false}
              width={75}
            ></ColumnDirective>
            <ColumnDirective
              field="H5"
              headerText="H5"
              lockColumn={true}
              allowEditing={false}
              width={75}
            ></ColumnDirective>
            <ColumnDirective
              field="H6"
              headerText="H6"
              lockColumn={true}
              allowEditing={false}
              width={75}
            ></ColumnDirective>
            <ColumnDirective
              field="H7"
              headerText="H7"
              lockColumn={true}
              allowEditing={false}
              width={75}
            ></ColumnDirective>
            <ColumnDirective
              field="H8"
              headerText="H8"
              lockColumn={true}
              allowEditing={false}
              width={75}
            ></ColumnDirective>
            <ColumnDirective
              field="TOTAL"
              headerText="Total"
              lockColumn={true}
              allowEditing={false}
              width={90}
            ></ColumnDirective>
            <ColumnDirective
              field="EFF"
              headerText="EFF%"
              lockColumn={true}
              allowEditing={false}
              width={100}
            ></ColumnDirective>
          </ColumnsDirective>
          <Inject
            services={[Toolbar, Resize]}
          />
        </GridComponent>
      </div>)}
      {isFullReport && (<div id="tvDispGridFull" style={{ margin: "2px" }}>
        <div className="headerClass">
          <ButtonComponent
            cssClass='e-flat' iconCss='e-icons e-medium e-menu'
            onClick={onClickReportsBtn}
          />
          <h1 className="lineNameClass" style={{ width: width - 100 }}> LINE PRODUCTION FOR {selLine} </h1>
          <ButtonComponent
            cssClass='e-flat' iconCss={playBtnIcon}
            onClick={onClickPlayBtn}
          />
        </div>
        <GridComponent
          id="tvDispGridFull"
          ref={(g) => (g_TVDispGrid_Ref = g)}
          dataSource={tvDispSourceData}
          // rowHeight={25}
          // height={props.height - 250}
          allowSorting={false}
          allowMultiSorting={false}
          allowSelection={true}
          selectionSettings={{
            cellSelectionMode: "Box",
            mode: "Cell",
            type: "Multiple"
          }}
          cellSelecting={onCellSelectingHandler}
          cellSelected={onCellSelectedHandler}
          allowResizing={false}
          allowEditing={false}
          allowKeyboard={true}
          allowFiltering={false}
          allowExcelExport={false}
          allowPdfExport={false}
          allowTextWrap={true}
          enableHeaderFocus={true}
          enableImmutableMode={false}
          showColumnChooser={false}
          toolbar={toolbarOptions}
          toolbarClick={toolbarClickHandler}
          gridLines="Both"
          // dataBound={dataBoundHandler}
          queryCellInfo={queryCellInfoHandler}
          destroyed={destroyedHandler}
          dataBound={dataBound}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="SEATNO"
              headerText="ID"
              visible={false}
              lockColumn={true}
              showInColumnChooser={false}
              isPrimaryKey={true}
            />
            <ColumnDirective
              field="DEVICENO"
              headerText="D. No"
              lockColumn={true}
              allowEditing={false}
              width={65}
            />
            <ColumnDirective
              field="OPRTORNAME"
              headerText="Operator"
              lockColumn={true}
              allowEditing={false}
              width={100}
            ></ColumnDirective>
            <ColumnDirective
              field="OPERATION"
              headerText="Operation"
              lockColumn={true}
              allowEditing={false}
              width={120}
            ></ColumnDirective>
            <ColumnDirective
              field="DSAM"
              headerText="SAM"
              lockColumn={true}
              allowEditing={false}
              width={80}
            ></ColumnDirective>
            <ColumnDirective
              field="TARGGAT100"
              headerText="100% TGT"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="OPTORARGET"
              headerText="OPER TGT"
              lockColumn={true}
              allowEditing={false}
              width={115}
            ></ColumnDirective>
            <ColumnDirective
              field="H1"
              headerText="H1"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H2"
              headerText="H2"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H3"
              headerText="H3"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H4"
              headerText="H4"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H5"
              headerText="H5"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H6"
              headerText="H6"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H7"
              headerText="H7"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H8"
              headerText="H8"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H9"
              headerText="H9"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H10"
              headerText="H10"
              lockColumn={true}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H11"
              headerText="H11"
              lockColumn={true}
              allowEditing={false}
              visible={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="H12"
              headerText="H12"
              lockColumn={true}
              visible={false}
              allowEditing={false}
              width={70}
            ></ColumnDirective>
            <ColumnDirective
              field="TOTAL"
              headerText="Total"
              lockColumn={true}
              allowEditing={false}
              width={90}
            ></ColumnDirective>
            <ColumnDirective
              field="EFF"
              headerText="EFF%"
              lockColumn={true}
              allowEditing={false}
              width={100}
            ></ColumnDirective>
          </ColumnsDirective>
          <Inject
            services={[Toolbar, Resize]}
          />
        </GridComponent>
      </div>)}
      {isDownTimeRpt && (<TVDownTimeRpt
        isDownTimeRpt={isDownTimeRpt}
        selHeadTxt={selHeadTxt}
        selDeviceNo={selDeviceNo}
        setTVDownTimeRptHandler={setTVDownTimeRptHandler}
        selDate={moment().format("x")}
        selLine={selLine}
        gridID={"tvDispDownTimeRpt"}
      />)}
      {isBlackReport && (<LineEfficiencyReport
        flag={flagBlack}
        totalData2={safeTotalData}
        storeData={storeData}
        selCompany={selCompany}
        selProdUnit={selProdUnit}
        selLine={selLine}
        selShift={selShift}
      />)}
    </Fragment>
  );
};

export default TVDisplayGrid;