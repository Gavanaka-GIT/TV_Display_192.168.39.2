import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { Fragment, useState, useContext, useEffect } from "react";
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns";
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars";
import moment from "moment";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import {
  ChartComponent, SeriesCollectionDirective, AxesDirective, AxisDirective, SeriesDirective, Inject, StackingColumnSeries,
  ColumnSeries, Legend, Category, Tooltip, DataLabel, Zoom, Crosshair, LineSeries, Selection, Highlight, AccumulationSeriesCollectionDirective, AccumulationChartComponent, AccumulationTooltip, AccumulationSeriesDirective, AccumulationDataLabel
} from '@syncfusion/ej2-react-charts';
import { DashboardLayoutComponent, PanelDirective, PanelsDirective } from '@syncfusion/ej2-react-layouts';
import { MenuComponent, MenuItemModel } from '@syncfusion/ej2-react-navigations';
import "./LineProdBarChart.css";
import { extendArray } from "@syncfusion/ej2-react-treegrid";
import {
  funGetFloorDetails, funGetLineDetails, funGetLineDownTimeDetails, funGetMachDownTimeDetails, funGetMachDownTimeMonDetails, funGetMachTypetDownTimeDetails, funGetMachTyptDownTimeDetails,
  funGetOperLineDownTimeDetails, funGetOperatorDowntimeDetails, funGetOperatorEffDetails, funGetProdUnitDetails, funGetShiftDetails
} from "../HelpFunctions/ServerCommn";
import DownTimeDays from "./DownTimeDays";

import "./DownTimeReports.css"
import EmpEffArcChart from "./EmpEffArcChart";
import OperLineDownTime from "./OperLineDownTime";
import MachTypeDownTime from "./MachTypeDownTime";

var g_DtRngPickerRef;
var g_OperatorEffChart_ref;

const DownTimeReport = (props) => {

  const tvScreenCtx = useContext(CtxTVScreen);
  const { height, width } = useWindowDimensions();
  const primaryxAxis = { valueType: 'Category', title: "Month" };
  const primaryx1Axis = { valueType: 'Category', title: "Device No. / Machine Type" };
  const primaryx2Axis = { valueType: 'Category', title: "Lines" };
  const primaryx3Axis = { valueType: 'Category', labelIntersectAction: "Rotate90", edgeLabelPlacement: "Shift" };
  const primaryyAxis = { title: 'Minutes' };
  //const marker = { visible: true, width: 10, height: 10 }; //opacity: 0.6,
  const lines = { width: 0 };

  let cellSpacing = [10, 10];

  const reportHeading = [
    "OPERATOR EFFICIENCY",
    "LINE DOWNTIME REPORT",
    "PROBLEMATIC MACHINE TYPE",
    "MACHINE DOWN TIME (HOURS)"
  ];

  let stateStTime = +moment(moment().format("l"), "MM/DD/YYYY").format("x") - 86400000;
  if (moment(stateStTime).day() === 0) stateStTime = stateStTime - 86400000;
  let stateEndTime = stateStTime + (86400000 * 0);
  if (moment(stateEndTime).day() === 0) stateEndTime = stateEndTime - 86400000;

  const [factoryCss, setFactoryCss] = useState("e-primary");
  const [floorCss, setFloorCss] = useState("e-outline");
  const [lineCss, setLineCss] = useState("e-outline");
  const [selStDate, setSelStDate] = useState(stateStTime);
  const [selEndDate, setSelEndDate] = useState(stateEndTime);
  const [prodUnitList, setProdUnitList] = useState([]);
  const [selProdUnit, setSelProdUnit] = useState(null);
  const [selCompany, setSelCompany] = useState(null);
  const [companyList, setCompanyList] = useState(tvScreenCtx.companyList)
  const [shifts, setShifts] = useState([]);
  const [selShift, setSelShift] = useState(null);
  const [floorList, setFloorList] = useState([]);
  const [selFloor, setSelFloor] = useState(null);
  const [lineList, setLineList] = useState([]);
  const [selLine, setSelLine] = useState(null);
  const [selPieLine, setSelPieLine] = useState("NULL");
  const [rptType, setRptType] = useState("FACTORY WISE");
  const [machTypeData, setMachTypeData] = useState([]);
  const [machDownTimeData, setMachDownTimeData] = useState([]);
  const [machDownTimeMonData, setMachDownTimeMonData] = useState([]);
  const [machDownTimeDaysData, setMachDownTimeDaysData] = useState([]);
  const [selReport, setSelReport] = useState(0);
  const [isMachDownDayDet, setIsMachDownDayDet] = useState(false);
  const [isMachTypeDownTimeDetails, setIsMachTypeDownTimeDetails] = useState(false);
  const [machTypeDownTimeData, setMachTypeDownTimeData] = useState([])
  const [downTimeMachType, setDownTimeMachType] = useState(null)
  const [isOperLineDownTimeDetails, setIsOperLineDownTimeDetails] = useState(false);
  const [operLineDownTimeData, setOperLineDownTimeData] = useState([])
  const [operLineDownTimeMode, setOperLineDownTimeMode] = useState(null)
  const [selMonth, setSelMonth] = useState(null);
  const [lineDowntimeData, setLineDowntimeData] = useState([]);
  const [lineDowntimePieData, setLineDowntimePieData] = useState([]);
  const [selLineDowntime, setSelLineDowntime] = useState("ALL LINES (%)");
  const [operEffData, SetOperEffData] = useState([]);
  const [selEmpName, setSelEmpName] = useState("");
  const [selEmpEff, setSelEmpEff] = useState(0);

  const test = false;

  const lineDowntimeTestData = [
    { PARTY: "BTC1 - 1", DOWNTIME: 29868 },
    { PARTY: "BTC1 - 2", DOWNTIME: 69709 },
    { PARTY: "BTC1 - 3", DOWNTIME: 34292 },
    { PARTY: "BTC1 - 4", DOWNTIME: 82666 },
    { PARTY: "BTC1 - 5", DOWNTIME: 39544 },
    { PARTY: "BTC1 - 6", DOWNTIME: 44021 }
  ];

  const machTypeDowntimeTestData = [
    { MACHTYPE: "BTC1 - 1", DOWNTIME: 29868 },
    { MACHTYPE: "BTC1 - 2", DOWNTIME: 69709 },
    { MACHTYPE: "BTC1 - 3", DOWNTIME: 34292 },
    { MACHTYPE: "BTC1 - 4", DOWNTIME: 82666 },
    { MACHTYPE: "BTC1 - 5", DOWNTIME: 39544 },
    { MACHTYPE: "BTC1 - 6", DOWNTIME: 44021 }
  ];

  const lineDowntimePieTestData = [
    { 'MODEDETAIL': 'MACHINE PROBLEM', DOWNTIME: 8257, PER: 2.75 },
    { 'MODEDETAIL': 'MEETING', DOWNTIME: 2590, PER: 0.86 },
    { 'MODEDETAIL': 'NO FEEDING', DOWNTIME: 20827, PER: 6.94 },
    { 'MODEDETAIL': 'OPERATOR MOVEMENT', DOWNTIME: 242623, PER: 80.85 },
    { 'MODEDETAIL': 'REWORK', DOWNTIME: 25803, PER: 8.6 }
  ];

  const lineDowntimePieTest1Data = [
    { 'MODEDETAIL': 'MACHINE PROBLEM', DOWNTIME: 825, PER: 2.75 },
    { 'MODEDETAIL': 'MEETING', DOWNTIME: 259, PER: 0.86 },
    { 'MODEDETAIL': 'NO FEEDING', DOWNTIME: 20822, PER: 80.94 },
    { 'MODEDETAIL': 'OPERATOR MOVEMENT', DOWNTIME: 2426, PER: 8.85 },
    { 'MODEDETAIL': 'REWORK', DOWNTIME: 2580, PER: 8.6 }
  ];

  const operDowntimeTestData = [
    { EMPNAME: "AATHILAKSHMI R", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 191 },
    { EMPNAME: "AATHILAKSHMI R", MODEDETAIL: "MEETING", DOWNTIME: 21 },
    { EMPNAME: "AATHILAKSHMI R", MODEDETAIL: "NO FEEDING", DOWNTIME: 56 },
    { EMPNAME: "AATHILAKSHMI R", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 1204 },
    { EMPNAME: "AATHILAKSHMI R", MODEDETAIL: "REWORK", DOWNTIME: 250 },
    { EMPNAME: "ANGATHAL", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 153 },
    { EMPNAME: "ANGATHAL", MODEDETAIL: "MEETING", DOWNTIME: 124 },
    { EMPNAME: "ANGATHAL", MODEDETAIL: "NO FEEDING", DOWNTIME: 1121 },
    { EMPNAME: "ANGATHAL", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 3371 },
    { EMPNAME: "ANGATHAL", MODEDETAIL: "REWORK", DOWNTIME: 147 },
    { EMPNAME: "AATHILAKSHMI R1", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 191 },
    { EMPNAME: "AATHILAKSHMI R1", MODEDETAIL: "MEETING", DOWNTIME: 21 },
    { EMPNAME: "AATHILAKSHMI R1", MODEDETAIL: "NO FEEDING", DOWNTIME: 56 },
    { EMPNAME: "AATHILAKSHMI R1", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 1204 },
    { EMPNAME: "AATHILAKSHMI R1", MODEDETAIL: "REWORK", DOWNTIME: 250 },
    { EMPNAME: "ANGATHAL1", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 153 },
    { EMPNAME: "ANGATHAL1", MODEDETAIL: "MEETING", DOWNTIME: 124 },
    { EMPNAME: "ANGATHAL1", MODEDETAIL: "NO FEEDING", DOWNTIME: 1121 },
    { EMPNAME: "ANGATHAL1", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 3371 },
    { EMPNAME: "ANGATHAL1", MODEDETAIL: "REWORK", DOWNTIME: 147 },
    { EMPNAME: "AATHILAKSHMI R2", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 191 },
    { EMPNAME: "AATHILAKSHMI R2", MODEDETAIL: "MEETING", DOWNTIME: 21 },
    { EMPNAME: "AATHILAKSHMI R2", MODEDETAIL: "NO FEEDING", DOWNTIME: 56 },
    { EMPNAME: "AATHILAKSHMI R2", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 1204 },
    { EMPNAME: "AATHILAKSHMI R2", MODEDETAIL: "REWORK", DOWNTIME: 250 },
    { EMPNAME: "ANGATHAL2", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 153 },
    { EMPNAME: "ANGATHAL2", MODEDETAIL: "MEETING", DOWNTIME: 124 },
    { EMPNAME: "ANGATHAL2", MODEDETAIL: "NO FEEDING", DOWNTIME: 1121 },
    { EMPNAME: "ANGATHAL2", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 3371 },
    { EMPNAME: "ANGATHAL2", MODEDETAIL: "REWORK", DOWNTIME: 147 },
    { EMPNAME: "AATHILAKSHMI R3", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 191 },
    { EMPNAME: "AATHILAKSHMI R3", MODEDETAIL: "MEETING", DOWNTIME: 21 },
    { EMPNAME: "AATHILAKSHMI R3", MODEDETAIL: "NO FEEDING", DOWNTIME: 56 },
    { EMPNAME: "AATHILAKSHMI R3", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 1204 },
    { EMPNAME: "AATHILAKSHMI R3", MODEDETAIL: "REWORK", DOWNTIME: 250 },
    { EMPNAME: "ANGATHAL3", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 153 },
    { EMPNAME: "ANGATHAL3", MODEDETAIL: "MEETING", DOWNTIME: 124 },
    { EMPNAME: "ANGATHAL3", MODEDETAIL: "NO FEEDING", DOWNTIME: 1121 },
    { EMPNAME: "ANGATHAL3", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 3371 },
    { EMPNAME: "ANGATHAL3", MODEDETAIL: "REWORK", DOWNTIME: 147 },
    { EMPNAME: "AATHILAKSHMI R4", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 191 },
    { EMPNAME: "AATHILAKSHMI R4", MODEDETAIL: "MEETING", DOWNTIME: 21 },
    { EMPNAME: "AATHILAKSHMI R4", MODEDETAIL: "NO FEEDING", DOWNTIME: 56 },
    { EMPNAME: "AATHILAKSHMI R4", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 1204 },
    { EMPNAME: "AATHILAKSHMI R4", MODEDETAIL: "REWORK", DOWNTIME: 250 },
    { EMPNAME: "ANGATHAL4", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 153 },
    { EMPNAME: "ANGATHAL4", MODEDETAIL: "MEETING", DOWNTIME: 124 },
    { EMPNAME: "ANGATHAL4", MODEDETAIL: "NO FEEDING", DOWNTIME: 1121 },
    { EMPNAME: "ANGATHAL4", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 3371 },
    { EMPNAME: "ANGATHAL4", MODEDETAIL: "REWORK", DOWNTIME: 147 },
    { EMPNAME: "AATHILAKSHMI R5", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 191 },
    { EMPNAME: "AATHILAKSHMI R5", MODEDETAIL: "MEETING", DOWNTIME: 21 },
    { EMPNAME: "AATHILAKSHMI R5", MODEDETAIL: "NO FEEDING", DOWNTIME: 56 },
    { EMPNAME: "AATHILAKSHMI R5", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 1204 },
    { EMPNAME: "AATHILAKSHMI R5", MODEDETAIL: "REWORK", DOWNTIME: 250 },
    { EMPNAME: "ANGATHAL5", MODEDETAIL: "MACHINE PROBLEM", DOWNTIME: 153 },
    { EMPNAME: "ANGATHAL5", MODEDETAIL: "MEETING", DOWNTIME: 124 },
    { EMPNAME: "ANGATHAL5", MODEDETAIL: "NO FEEDING", DOWNTIME: 1121 },
    { EMPNAME: "ANGATHAL5", MODEDETAIL: "OPERATOR MOVEMENT", DOWNTIME: 3371 },
    { EMPNAME: "ANGATHAL5", MODEDETAIL: "REWORK", DOWNTIME: 147 }
  ];

  const operEffTestData = [
    { OPRTORNAME: "AATHILAKSHMI R", EFFPER: 33.68 },
    { OPRTORNAME: "ANGATHAL", EFFPER: 46.89 },
    { OPRTORNAME: "AATHILAKSHMI R1", EFFPER: 33.68 },
    { OPRTORNAME: "ANGATHAL1", EFFPER: 46.89 },
    { OPRTORNAME: "AATHILAKSHMI R2", EFFPER: 33.68 },
    { OPRTORNAME: "ANGATHAL2", EFFPER: 46.89 },
    { OPRTORNAME: "AATHILAKSHMI R3", EFFPER: 33.68 },
    { OPRTORNAME: "ANGATHAL3", EFFPER: 46.89 },
    { OPRTORNAME: "AATHILAKSHMI R4", EFFPER: 33.68 },
    { OPRTORNAME: "ANGATHAL4", EFFPER: 46.89 },
    { OPRTORNAME: "AATHILAKSHMI R5", EFFPER: 33.68 },
    { OPRTORNAME: "ANGATHAL5", EFFPER: 46.89 },
  ];

  const operLineDownTimeTestData = [
    { EMPNAME: "HOUR 1", DOWNTIME: 51652, DOENTIMEPR: 40.25, TOTMINTS: 25471 },
    { EMPNAME: "HOUR 2", DOWNTIME: 51550, DOENTIMEPR: 59.25, TOTMINTS: 25471 },
    { EMPNAME: "HOUR 3", DOWNTIME: 51762, DOENTIMEPR: 19.25, TOTMINTS: 25471 },
    { EMPNAME: "HOUR 4", DOWNTIME: 51464, DOENTIMEPR: 49.25548, TOTMINTS: 25471 },
    { EMPNAME: "HOUR 5", DOWNTIME: 51488, DOENTIMEPR: 44.25, TOTMINTS: 25471 },
    { EMPNAME: "HOUR 6", DOWNTIME: 51358, DOENTIMEPR: 39.25, TOTMINTS: 25471 },
    { EMPNAME: "HOUR 7", DOWNTIME: 51358, DOENTIMEPR: 49.25, TOTMINTS: 25471 },
    { EMPNAME: "HOUR 8", DOWNTIME: 51506, DOENTIMEPR: 29.25, TOTMINTS: 25471 },
    { EMPNAME: "HOUR 9", DOWNTIME: 54856, DOENTIMEPR: 48.0, TOTMINTS: 20232 },
    { EMPNAME: "HOUR 10", DOWNTIME: 35789, DOENTIMEPR: 42.568972, TOTMINTS: 664 },
  ];

  const machDownTestTimeData = [
    { MON: "HOUR 1", DOWNTIME: 51652, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { MON: "HOUR 2", DOWNTIME: 51550, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { MON: "HOUR 3", DOWNTIME: 51762, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { MON: "HOUR 4", DOWNTIME: 51464, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { MON: "HOUR 5", DOWNTIME: 51488, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { MON: "HOUR 6", DOWNTIME: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { MON: "HOUR 7", DOWNTIME: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { MON: "HOUR 8", DOWNTIME: 51506, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { MON: "HOUR 9", DOWNTIME: 54856, CURTAR: 54856, ACTUALOUTPT: 20232, PRODEFF: 36.88 },
    { MON: "HOUR 10", DOWNTIME: 35789, CURTAR: 35789, ACTUALOUTPT: 664, PRODEFF: 1.86 },
  ];

  const machDownTimeMonTestData = [
    { PRODDATE: "1", DOWNTIME: 51652, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "2", DOWNTIME: 51550, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "3", DOWNTIME: 51762, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "4", DOWNTIME: 51464, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "5", DOWNTIME: 51488, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "6", DOWNTIME: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "7", DOWNTIME: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "8", DOWNTIME: 51506, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "9", DOWNTIME: 54856, CURTAR: 54856, ACTUALOUTPT: 20232, PRODEFF: 36.88 },
    { PRODDATE: "10", DOWNTIME: 35789, CURTAR: 35789, ACTUALOUTPT: 664, PRODEFF: 1.86 },
    { PRODDATE: "11", DOWNTIME: 51652, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "12", DOWNTIME: 51550, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "13", DOWNTIME: 51762, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "14", DOWNTIME: 51464, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "15", DOWNTIME: 51488, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "16", DOWNTIME: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "17", DOWNTIME: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "18", DOWNTIME: 51506, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "19", DOWNTIME: 54856, CURTAR: 54856, ACTUALOUTPT: 20232, PRODEFF: 36.88 },
    { PRODDATE: "20", DOWNTIME: 35789, CURTAR: 35789, ACTUALOUTPT: 664, PRODEFF: 1.86 },
    { PRODDATE: "21", DOWNTIME: 51652, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "22", DOWNTIME: 51550, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "23", DOWNTIME: 51762, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "24", DOWNTIME: 51464, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "25", DOWNTIME: 51488, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "26", DOWNTIME: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "27", DOWNTIME: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "28", DOWNTIME: 51506, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { PRODDATE: "29", DOWNTIME: 54856, CURTAR: 54856, ACTUALOUTPT: 20232, PRODEFF: 36.88 },
    { PRODDATE: "30", DOWNTIME: 35789, CURTAR: 35789, ACTUALOUTPT: 664, PRODEFF: 1.86 },
  ];

  const template = labelTemplate;
  const marker1 = { visible: false, width: 10, height: 10, dataLabel: { visible: true, position: 'Top', font: { fontWeight: '300', color: '#ffffff' } } }; //opacity: 0.6,
  const dataLabel = { visible: true, position: 'Outside', font: { fontWeight: '600' }, name: 'MODEDETAIL' };
  const marker = { visible: false, width: 10, height: 10, dataLabel: { visible: true, position: 'Outside' } }; //opacity: 0.6,
  function labelTemplate(args) {
    // console.log("==========>",args.point.x + ": " + args.point.y + "%");
    return (<div id="templateWrap">
      <div>{args.point.x + ": " + args.point.y + "%"}</div>
    </div>);
  }


  useEffect(() => {
    if (tvScreenCtx.companyList.length > 0) {
      let stateCompanyList = extendArray(companyList);
      stateCompanyList.push({ COMPANYID: "ALL" });
      setCompanyList(stateCompanyList);
      setSelCompany(stateCompanyList[0].COMPANYID)
    }
  }, [])

  useEffect(() => {
    if (selCompany !== null) {
      funGetProdUnitDetails(tvScreenCtx.userName, selCompany, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.prodUnit.length > 0) {
              result.prodUnit.push({ UNITNAME: "ALL" });
              setProdUnitList(result.prodUnit);
              setSelProdUnit(result.prodUnit[0].UNITNAME);
            } else {
              setProdUnitList([]);
              setSelProdUnit(null);
              alert("Production unit: No valid data found...")
            }
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selCompany])

  useEffect(() => {
    if (selProdUnit !== null) {
      funGetFloorDetails(selProdUnit, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.floors.length > 0) {
              result.floors.push({ FLOOR: "ALL" });
              setFloorList(result.floors);
              setSelFloor(result.floors[0].FLOOR);
            } else {
              setFloorList([]);
              setSelFloor(null);
              alert("Production unit: No valid data found...")
            }
          } else {
            alert("Line: No valid data or Communication issue. Please refresh or contact Administrator")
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
            if (result.lines.length > 0) {
              result.lines.push({ LINE: "ALL" });
              setLineList(result.lines);
              setSelLine(result.lines[0].LINE);
              // console.log("result.lines[0].LINE=====>",result.lines[0].LINE)
            } else {
              alert("Line details: No valid data found...")
            }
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
            if (result.shifts.length > 0) {
              result.shifts.push({ SHIFT: "ALL" });
              setShifts(result.shifts);
              setSelShift(result.shifts[0].SHIFT);
            } else {
              setShifts([]);
              setSelShift(null);
              alert("Shift: No valid data found...")
            }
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
    // console.log(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, rptType);
    if (selCompany !== null && selProdUnit !== null && selFloor !== null && selLine !== null && selShift !== null) {
      if (selReport === 0) {
        funGetOperatorDowntimeDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, tvScreenCtx.serverIp)
          .then(result => {
            // console.log(result);
            if (result.result === "success") {
              funGetOperatorEffDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, tvScreenCtx.serverIp)
                .then(result => {
                  if (result.result === "success") {
                    if (result.details.length > 0) {
                      result.details.map((item) => {
                        item.EFFPER = +item.EFFPER.toFixed(2);
                      });
                      SetOperEffData(result.details);
                      setSelEmpName(result.details[0].OPRTORNAME);
                      setSelEmpEff(result.details[0].EFFPER);
                    } else {
                      alert("OperatorEffDetails: No valid data found...")
                      SetOperEffData([]);
                      setSelEmpName([]);
                      setSelEmpEff([]);
                    }
                  } else {
                    alert("ChartData: Communication issue. Please refresh or contact Administrator");
                  }
                })
                .catch((e) => {
                  alert(e.message);
                  if (test) {
                    SetOperEffData(operEffTestData);
                    setSelEmpName(operEffTestData[0].OPRTORNAME);
                    setSelEmpEff(operEffTestData[0].EFFPER);
                  } else {
                    SetOperEffData([]);
                    setSelEmpName("");
                    setSelEmpEff(0);
                  }
                });
              g_OperatorEffChart_ref.clearSeries();
              let uniqueDowntime = [...new Set(result.details.map((x) => x.MODEDETAIL))];
              // console.log(uniqueDowntime);
              for (let loop = 0; loop < uniqueDowntime.length; loop++) {
                let l_dataSource = result.details.filter((item) => item.MODEDETAIL === uniqueDowntime[loop]);
                g_OperatorEffChart_ref.addSeries([{
                  type: 'StackingColumn',
                  dataSource: l_dataSource,
                  xName: 'EMPNAME',
                  width: 2,
                  yName: 'DOWNTIME',
                  marker: marker,
                  name: uniqueDowntime[loop]
                }]);
              }
            } else {
              alert("ChartData: Communication issue. Please refresh or contact Administrator");
              //setChartData([]);
              g_OperatorEffChart_ref.clearSeries();
              if (test) {
                let uniqueDowntime = [...new Set(operDowntimeTestData.map((x) => x.MODEDETAIL))];
                // console.log(uniqueDowntime);
                for (let loop = 0; loop < uniqueDowntime.length; loop++) {
                  let l_dataSource = operDowntimeTestData.filter((item) => item.MODEDETAIL === uniqueDowntime[loop]);
                  // console.log(l_dataSource);
                  g_OperatorEffChart_ref.addSeries([{
                    type: 'StackingColumn',
                    dataSource: l_dataSource,
                    xName: 'EMPNAME',
                    width: 2,
                    yName: 'DOWNTIME',
                    marker: marker,
                    name: uniqueDowntime[loop]
                  }]);
                }
                SetOperEffData(operEffTestData);
                setSelEmpName(operEffTestData[0].OPRTORNAME);
                setSelEmpEff(operEffTestData[0].EFFPER);
              } else {
                SetOperEffData([]);
                setSelEmpName("");
                setSelEmpEff(0);
              }
            }
          })
          .catch((e) => {
            alert(e.message);
          });
      }

      if (selReport === 1) {
        funGetLineDownTimeDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, "ALL", selShift, tvScreenCtx.serverIp)
          .then(result => {
            if (result.result === "success") {
              if (result.lineSplitDetails.length > 0) {
                result.lineSplitDetails.map((item) => {
                  item.PER = +item.PER.toFixed(2);
                });
                setLineDowntimeData(result.lineDetails);
                setLineDowntimePieData(result.lineSplitDetails);
                // console.log("result.lineSplitDetails=====>",result)
              } else {
                setLineDowntimeData([]);
                setLineDowntimePieData([])
                alert("LineDownTimeDetails: No valid data found...");
              }
            } else {
              alert("ChartData: Communication issue. Please refresh or contact Administrator");
              if (test) {
                setLineDowntimeData(lineDowntimeTestData);
                setLineDowntimePieData(lineDowntimePieTestData);
              } else {
                setLineDowntimeData([]);
                setLineDowntimePieData([]);
              }
            }
          })
          .catch((e) => {
            alert(e.message);
          });
      }

      if (selReport === 2) {
        funGetMachTyptDownTimeDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, tvScreenCtx.serverIp)
          .then(result => {
            // console.log("result==>", result)
            if (result.result === "success") {
              if (result.details.length > 0) {
                setMachTypeData(result.details);
              } else {
                alert("MachTyptDownTimeDetails: No valid data found...");
                setMachTypeData([]);
              }
            } else {
              alert("ChartData: Communication issue. Please refresh or contact Administrator");
              if (test) {
                setMachTypeData(machTypeDowntimeTestData)
              } else {
                setMachTypeData([]);
              }
            }
          })
          .catch((e) => {
            alert(e.message);
          });
      }

      if (selReport === 3) {
        funGetMachDownTimeDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, tvScreenCtx.serverIp)
          .then(result => {
            if (result.result === "success") {
              if (result.details.length > 0) {
                setMachDownTimeData(result.details);
              } else {
                alert("MachDownTimeDetails: No valid data found...");
                setMachDownTimeData([])
              }
            } else {
              alert("ChartData: Communication issue. Please refresh or contact Administrator");
              if (test) {
                setMachDownTimeData(machDownTestTimeData)
              } else {
                setMachDownTimeData([]);
              }
            }
          })
          .catch((e) => {
            alert(e.message);
          });
      }
    }
  }, [selStDate, selEndDate, selCompany, selProdUnit, selFloor, selLine, selShift, selReport]);

  const OnExitClickHandler = () => {
    props.onClickHandlerExitBtnReports();
  }

  const onRenderDayCellHandler = (args) => {
    if ((args.date).getDay() === 0) {
      // sets isDisabled to true to disable the date.
      args.isDisabled = true;
    }
  }

  const onCloseHandler = (args) => {
    g_DtRngPickerRef.focusOut();
    let stateStartTime = +moment(moment(args.model.startValue).format("l"), "MM/DD/YYYY").format("x");
    let stateEndTime = +moment(moment(args.model.endValue).format("l"), "MM/DD/YYYY").format("x");
    setSelStDate(stateStartTime);
    setSelEndDate(stateEndTime);
  }

  const onChangeUnitHandler = (params) => {
    setSelProdUnit(params.value)
  }

  const onChangeShiftHandler = (params) => {
    setSelShift(params.value);
  }

  const onChangeCompanyHandler = (params) => {
    setSelCompany(params.value);
  }

  const onChangeFloorHandler = (params) => {
    setSelFloor(params.value);
  }

  const onChangeLineHandler = (params) => {
    setSelLine(params.value);
  }

  const onClickPreviousBtn = () => {
    if (selReport > 0) setSelReport(selReport - 1);
    // console.log(selReport);
  }

  const onClickNextBtn = () => {
    if (selReport < reportHeading.length - 1) setSelReport(selReport + 1);
    // console.log(selReport);
  }

  const onLineDowntimeChartClick = (params) => {
    if (params.target.includes("_Series_")) return;
    // console.log(params.target, params.target.includes("_Series_"));
    funGetLineDownTimeDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, "ALL", selShift, tvScreenCtx.serverIp)
      .then(result => {
        if (result.result === "success") {
          if (result.lineSplitDetails.length > 0) {
            result.lineSplitDetails.map((item) => {
              item.PER = +item.PER.toFixed(2);
            });
            setLineDowntimeData(result.lineDetails);
            setLineDowntimePieData(result.lineSplitDetails);
            setSelLineDowntime("ALL LINES (%)");
            setSelPieLine("NULL");
          } else {
            alert("LineDowntimeChartClick: No valid data found...");
            setLineDowntimeData([]);
            setLineDowntimePieData([]);
          }
        } else {
          alert("ChartData: Communication issue. Please refresh or contact Administrator");
          if (test) {
            setLineDowntimeData(lineDowntimeTestData);
            setLineDowntimePieData(lineDowntimePieTestData);
            setSelLineDowntime("ALL LINES (%)");
          } else {
            setLineDowntimeData([]);
            setLineDowntimePieData([]);
          }
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }

  const pointClickEmpDowntimeHandler = (params) => {
    let l_Idx = operEffData.findIndex((item) => item.OPRTORNAME === params.point.x);
    //console.log(operEffData, l_Idx);
    setSelEmpName(params.point.x);
    setSelEmpEff(operEffData[l_Idx].EFFPER);
  }

  const pointClickOperLineDownTimeHandler = (params) => {
    //console.log(params);
    // console.log(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selPieLine, selShift, params.point.x, tvScreenCtx.serverIp);
    
    funGetOperLineDownTimeDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selPieLine, selShift, params.point.x, tvScreenCtx.serverIp)
      .then(result => {
        if (result.result === "success") {
          // console.log("result==>",result)
          if (result.empDetails.length > 0) {
            result.empDetails.map((item) => {
              item.DOENTIMEPR = +item.DOENTIMEPR.toFixed(2);
            });
            setOperLineDownTimeMode(params.point.x);
            setOperLineDownTimeData(result.empDetails);
            // console.log("result123=====>",result);
            
            setIsOperLineDownTimeDetails(true);
          } else {
            alert("OperLineDownTimeDetails: No valid data found...");
            setOperLineDownTimeData([]);
          }
        } else {
          alert("ChartData: Communication issue. Please refresh or contact Administrator");
          if (test) {
            operLineDownTimeTestData.map((item) => {
              item.PER = +item.DOENTIMEPR.toFixed(2);
            });
            setOperLineDownTimeMode(params.point.x);
            setOperLineDownTimeData(operLineDownTimeTestData);
            setIsOperLineDownTimeDetails(true);
            // console.log("setIsOperLineDownTimeDetails");
          } else {
            setOperLineDownTimeData([]);
          }
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }

  const pointClickLineDowntimeHandler = (params) => {
    // console.log(params.point.x);
    funGetLineDownTimeDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, params.point.x, selShift, tvScreenCtx.serverIp)
      .then(result => {
        if (result.result === "success") {
          if (result.lineSplitDetails.length > 0) {
            result.lineSplitDetails.map((item) => {
              item.PER = +item.PER.toFixed(2);
            });
            setSelPieLine(params.point.x)
            setLineDowntimePieData(result.lineSplitDetails);
            // console.log("result======>",result)
            setSelLineDowntime("DOWNTIME FOR " + params.point.x + " (%)");
          } else {
            alert("LineDowntimeHandler: No valid data found...");
            setLineDowntimePieData([]);
          }
        } else {
          alert("ChartData: Communication issue. Please refresh or contact Administrator");
          if (test) {
            setLineDowntimePieData(lineDowntimePieTest1Data);
            setSelLineDowntime("DOWNTIME FOR  " + params.point.x + " (%)");
          } else {
            setLineDowntimePieData([]);
          }
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }

  const pointClickMachTypeHandler = (params) => {
    funGetMachTypetDownTimeDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, params.point.x, tvScreenCtx.serverIp)
      .then(result => {
        if (result.result === "success") {
          if (result.details.length > 0) {
            setMachTypeDownTimeData(result.details);
            setDownTimeMachType(params.point.x);
            setIsMachTypeDownTimeDetails(true);
          } else {
            alert("MachTypetDownTimeDetails: No valid data found...");
            setMachTypeDownTimeData([]);
          }
        } else {
          alert("ChartData: Communication issue. Please refresh or contact Administrator");
          if (test) {
            setMachTypeDownTimeData(machTypeDowntimeTestData);
            setDownTimeMachType(params.point.x);
            setIsMachTypeDownTimeDetails(true);
          } else {
            setMachTypeDownTimeData([]);
          }
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }

  const pointClickHandler = (params) => {
    funGetMachDownTimeMonDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, params.point.x, selShift, tvScreenCtx.serverIp)
      .then(result => {
        if (result.result === "success") {
          if (result.monDetails.length > 0) {
            result.monDetails.map((item) => {
              item.PRODDATE = moment(item.PRODDATE).format("D");
              return true;
            });
            result.daysDetails.map((item) => {
              item.PRODDATE = moment(item.PRODDATE).format("D");
              return true;
            });
            setSelMonth(params.point.x);
            setMachDownTimeMonData(result.monDetails);
            setMachDownTimeDaysData(result.daysDetails);
            setIsMachDownDayDet(true);
          } else {
            alert("MachTypetDownTimeMonDetails: No valid data found...");
            setMachDownTimeMonData([]);
            setMachDownTimeDaysData([]);
          }
        } else {
          alert("ChartData: Communication issue. Please refresh or contact Administrator");
          if (test) {
            setIsMachDownDayDet(true);
            setMachDownTimeMonData(machDownTimeMonTestData);
          } else {
            setMachDownTimeMonData([]);
            setMachDownTimeDaysData([]);
          }
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }

  const handleCloseHandler = () => {
    setIsMachDownDayDet(false);
    setIsOperLineDownTimeDetails(false);
    setIsMachTypeDownTimeDetails(false);
    // console.log(selReport);
  }

  const dropDownProdUnitList = () => {
    function onChangeHandler(args) {
      setSelProdUnit(args.value);
      // console.log(prodUnitList, args.value);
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

  const onMenuItemSelect = (params) => {
    //console.log(params)
    if (params.name === "select") {
    }
  }

  const menuItems = [
    //{ template: dropDownProdUnitList },
    // {
    //   text: "Unit: " + props.prodUnit,
    //   tooltipText: "Production unit",
    //   id: "prodUnit",
    //   align: "left",
    // },
    // {
    //   text: "Floor: " + props.selFloorName,
    //   tooltipText: "Production floor name",
    //   id: "floorName",
    //   align: "left",
    // },
    // {
    //   text: moment(props.selStDate).format("DD/MM/YYYY") + " - " + moment(props.selEndDate).format("DD/MM/YYYY"),
    //   tooltipText: "Selected date range",
    //   id: "dateRange",
    //   prefixIcon: "e-agenda-date-range",
    //   align: "Centre",
    // },
    {
      text: "Setting",
      tooltipText: "Setting",
      id: "setting",
      iconCss: "e-icons e-settings",
    },
  ];

  function lineTemplate() {
    const lineData = [
      { x: 2013, y: 28 }, { x: 2014, y: 25 }, { x: 2015, y: 26 }, { x: 2016, y: 27 },
      { x: 2017, y: 32 }, { x: 2018, y: 35 },
    ];
    return (<div className="template">
      <ChartComponent style={{ "height": "162px" }}><Inject services={[LineSeries]} />
        <SeriesCollectionDirective>
          <SeriesDirective dataSource={lineData} xName='x' yName='y' type='Line' />
        </SeriesCollectionDirective>
      </ChartComponent>
    </div>);
  }

  function pieTemplate() {
    const pieData = [
      { x: 'TypeScript', y: 13, text: 'TS 13%' },
      { x: 'React', y: 12.5, text: 'React 12.5%' },
      { x: 'MVC', y: 12, text: 'MVC 12%' },
      { x: 'Core', y: 12.5, text: 'Core 12.5%' },
      { x: 'Vue', y: 10, text: 'Vue 10%' },
      { x: 'Angular', y: 40, text: 'Angular 40%' }
    ];
    console.log("Pie Template called");
    return (<div className="template">
      <AccumulationChartComponent style={{ "height": "162px" }} tooltip={{ enable: true }}><Inject services={[AccumulationTooltip]} />
        <AccumulationSeriesCollectionDirective>
          <AccumulationSeriesDirective dataSource={pieData} xName='x' yName='y' innerRadius="40%" />
        </AccumulationSeriesCollectionDirective>
      </AccumulationChartComponent>
    </div>);
  }

  let panels = [
    { "sizeX": 1, "sizeY": 1, "row": 0, "col": 0, content: '<div class="content">0</div>' },
    { "sizeX": 1, "sizeY": 1, "row": 0, "col": 1, content: '<div class="content">1</div>' },
    { "sizeX": 1, "sizeY": 1, "row": 1, "col": 0, content: '<div class="content">2</div>' },
    { "sizeX": 1, "sizeY": 1, "row": 1, "col": 1, content: '<div class="content">3</div>' },
    { "sizeX": 2, "sizeY": 1, "row": 2, "col": 0, content: '<div class="content">4</div>' },
    { "sizeX": 2, "sizeY": 1, "row": 3, "col": 0, content: '<div class="content">5</div>' }
  ];

  function pieTemplate1() {
    const pieData = [
      { 'x': 'Chrome', y: 37, text: '37%' }, { 'x': 'UC Browser', y: 17, text: '17%' },
      { 'x': 'iPhone', y: 19, text: '19%' },
      { 'x': 'Others', y: 4, text: '4%' }, { 'x': 'Opera', y: 11, text: '11%' },
      { 'x': 'Android', y: 12, text: '12%' }
    ];
    // const dataLabel = { visible: true, position: 'Inside', name: 'text', font: { fontWeight: '600' } };
    return (<div className="template">
      <AccumulationChartComponent style={{ "height": "162px" }} tooltip={{ enable: true }}>
        <Inject services={[AccumulationTooltip]} />
        <AccumulationSeriesCollectionDirective>
          <AccumulationSeriesDirective dataSource={pieData} dataLabel={dataLabel} xName='x' yName='y' radius="70%" name='Browser' />
        </AccumulationSeriesCollectionDirective>
      </AccumulationChartComponent>
    </div>);
  }

  function columnTemplate() {
    const chartData = [
      { month: 'Jan', sales: 35 }, { month: 'Feb', sales: 28 },
      { month: 'Mar', sales: 34 }, { month: 'Apr', sales: 32 },
      { month: 'May', sales: 40 }, { month: 'Jun', sales: 32 },
      { month: 'Jul', sales: 35 }, { month: 'Aug', sales: 55 },
      { month: 'Sep', sales: 38 }, { month: 'Oct', sales: 30 },
      { month: 'Nov', sales: 25 }, { month: 'Dec', sales: 32 }
    ];
    return (<div className="template">
      <ChartComponent style={{ "height": "162px" }} primaryXAxis={{ valueType: 'Category' }}>
        <Inject services={[ColumnSeries, Legend, Tooltip, Category, DataLabel]} />
        <SeriesCollectionDirective>
          <SeriesDirective dataSource={chartData} xName='month' yName='sales' type='Column' />
        </SeriesCollectionDirective>
      </ChartComponent>
    </div>);
  }

  const onTextRenderHandler = (params) => {
    // console.log(params.text);
    // console.log(params.series.properties.dataSource[params.series.properties.dataSource.findIndex((item) => item.MODEDETAIL === params.text)].PER);
    params.text = params.text + ": " + params.series.properties.dataSource[params.series.properties.dataSource.findIndex((item) => item.MODEDETAIL === params.text)].DOWNTIME
  }

  return (
    <Fragment>
      <div className="headerClass" style={{ padding: "5px" }}>
        <h2 className="lineNameClass" style={{ width: width - 50 }}> MAINTENANCE DASHBOARD </h2>
        <ButtonComponent iconCss="e-icons e-changes-previous" onClick={OnExitClickHandler}>Exit</ButtonComponent>
      </div>
      {/* <div style={{ width: width, padding: "25px" }} className="exitBtn">
        <ButtonComponent iconCss="e-icons e-changes-previous" onClick={OnExitClickHandler}>Exit</ButtonComponent>
      </div> */}
      <div className="headerClass" style={{ padding: "5px" }}>
        <ButtonComponent
          style={{ width: "100px" }}
          onClick={onClickPreviousBtn}
        >Previous</ButtonComponent>
        <h3 className="lineNameClass" style={{ width: width - 200 }}> {reportHeading[selReport]} </h3>
        <ButtonComponent
          style={{ width: "100px" }}
          onClick={onClickNextBtn}
        >Next</ButtonComponent>
      </div>
      <div style={{ width: width - 50, paddingTop: "15px" }} className="dropDownGrp">
        <div style={{ padding: "5px" }}>
          <DropDownListComponent
            id="dropdown"
            width={400}
            dataSource={companyList}
            placeholder="Company Name"
            floatLabelType="Auto"
            fields={{ text: 'COMPANYID', value: 'COMPANYID' }}
            change={onChangeCompanyHandler}
            value={selCompany}
            style={{ fontSize: "large" }}
          />
        </div>
        <div style={{ padding: "5px" }}>
          <DropDownListComponent
            id="unitDropdown"
            width={450}
            dataSource={prodUnitList}
            placeholder="Unit Name"
            floatLabelType="Auto"
            fields={{ text: 'UNITNAME', value: 'UNITNAME' }}
            change={onChangeUnitHandler}
            value={selProdUnit}
            style={{ fontSize: "large" }}
          />
        </div>
        <div style={{ padding: "5px" }}>
          <DropDownListComponent
            id="dropdown"
            width={150}
            dataSource={floorList}
            placeholder="Floor Name"
            floatLabelType="Auto"
            fields={{ text: 'FLOOR', value: 'FLOOR' }}
            change={onChangeFloorHandler}
            value={selFloor}
            style={{ fontSize: "large" }}
          />
        </div>
        <div style={{ padding: "5px" }}>
          <DropDownListComponent
            id="dropdown"
            width={125}
            dataSource={lineList}
            placeholder="Line Name"
            floatLabelType="Auto"
            fields={{ text: 'LINE', value: 'LINE' }}
            change={onChangeLineHandler}
            value={selLine}
            style={{ fontSize: "large" }}
          />
        </div>
      </div>
      <div style={{ width: width - 50, paddingTop: "15px" }} className="dropDownGrp">
        <div style={{ padding: "5px" }}>
          <DateRangePickerComponent
            id="daterangepicker"
            ref={(g) => (g_DtRngPickerRef = g)}
            width={225}
            format='dd/MM/yy'
            placeholder="Date Range"
            floatLabelType="Auto"
            // min={moment().toDate()}
            max={moment().toDate()}
            startDate={moment(selStDate).toDate()}
            endDate={moment(selEndDate).toDate()}
            strictMode={true}
            renderDayCell={onRenderDayCellHandler}
            close={onCloseHandler}
            style={{ fontSize: "large" }}
          />
        </div>
        <div style={{ padding: "5px" }}>
          <DropDownListComponent
            id="dropdown"
            width={200}
            dataSource={shifts}
            placeholder="Shift"
            floatLabelType="Auto"
            fields={{ text: 'SHIFT', value: 'SHIFT' }}
            change={onChangeShiftHandler}
            value={selShift}
            style={{ fontSize: "large" }}
          />
        </div>
      </div>
      {selReport === 0 ? <div className="lineDowntimeChart">
        <div className="flexChart" style={{ width: width / 2.25 }}>
          <ChartComponent
            id='operatorDownTimeChart'
            primaryXAxis={primaryx3Axis}
            primaryYAxis={primaryyAxis}
            pointClick={pointClickEmpDowntimeHandler}
            tooltip={{ enable: true }}
            ref={g => g_OperatorEffChart_ref = g}
          >
            <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category, Highlight, StackingColumnSeries]} />
            <SeriesCollectionDirective>
              {/* <SeriesDirective dataSource={operEffTestData1} xName='EMPNAME' yName='DOWNTIME' type='Column' name="M1" marker={marker} />
              <SeriesDirective dataSource={operEffTestData2} xName='EMPNAME' yName='DOWNTIME' type='Column' name="M2" marker={marker} />
              <SeriesDirective dataSource={operEffTestData3} xName='EMPNAME' yName='DOWNTIME' type='Column' name="M3" marker={marker} /> */}
            </SeriesCollectionDirective>
          </ChartComponent>
        </div>
        <div className="flexChart" style={{ width: width / 2.25 }}>
          <EmpEffArcChart
            empName={selEmpName}
            empEff={selEmpEff}
          />
        </div>
      </div> : ""}
      {selReport === 1 ? <div className="lineDowntimeChart">
        <div className="flexChart" style={{ width: width / 2.25 }}>
          <ChartComponent
            id='linDownTimeChart'
            primaryXAxis={primaryx2Axis}
            primaryYAxis={primaryyAxis}
            pointClick={pointClickLineDowntimeHandler}
            chartMouseClick={onLineDowntimeChartClick}
            tooltip={{ enable: true }}
          >
            <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category, Highlight]} />
            <SeriesCollectionDirective>
              <SeriesDirective dataSource={lineDowntimeData} xName='PARTY' yName='DOWNTIME' type='Column' name='Down Time' marker={marker} />
            </SeriesCollectionDirective>
          </ChartComponent>
        </div>
        <div className="flexChart" style={{ width: width / 2.25 }}>
          <AccumulationChartComponent
            style={{ "height": "400px" }}
            tooltip={{ enable: true, format: "${point.x} : ${point.y}%" }}
            title={selLineDowntime} enableSmartLabels='true'
            pointClick={pointClickOperLineDownTimeHandler}
            textRender={onTextRenderHandler}
          >
            <Inject services={[AccumulationTooltip, AccumulationDataLabel]} />
            <AccumulationSeriesCollectionDirective>
              <AccumulationSeriesDirective
                dataSource={lineDowntimePieData} dataLabel={dataLabel} xName='MODEDETAIL' yName='PER' radius="90%" name='Down Time' />
            </AccumulationSeriesCollectionDirective>
          </AccumulationChartComponent>
        </div>
        {isOperLineDownTimeDetails ? <OperLineDownTime
          operLineDownTimeData={operLineDownTimeData}
          operLineDownTimeMode={operLineDownTimeMode}
          handleClose={handleCloseHandler}
        /> : ""}
      </div> : ""}
      {selReport === 2 ? <div>
        <ChartComponent id='machTypChart' primaryXAxis={primaryx1Axis} primaryYAxis={primaryyAxis} pointClick={pointClickMachTypeHandler} tooltip={{ enable: true }}>
          <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category, Highlight]} />
          <SeriesCollectionDirective>
            <SeriesDirective dataSource={machTypeData} xName='MACHTYPE' yName='DOWNTIME' type='Column' name='Down Time' marker={marker} />
          </SeriesCollectionDirective>
        </ChartComponent>
        {isMachTypeDownTimeDetails ? <MachTypeDownTime
          machTypeDownTimeData={machTypeDownTimeData}
          downTimeMachType={downTimeMachType}
          handleClose={handleCloseHandler}
        /> : ""}
      </div> : ""}
      {selReport === 3 ? <ChartComponent
        id='machDwntimeChart' primaryXAxis={primaryxAxis} primaryYAxis={primaryyAxis} pointClick={pointClickHandler} tooltip={{ enable: true }}>
        <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category, Highlight]} />
        <SeriesCollectionDirective>
          <SeriesDirective dataSource={machDownTimeData} xName='MON' yName='DOWNTIME' type='Column' name='Down Time' marker={marker} />
        </SeriesCollectionDirective>
      </ChartComponent> : ""}
      {isMachDownDayDet ? <DownTimeDays
        selMonth={selMonth}
        machDownTimeMonData={machDownTimeMonData}
        machDownTimeDaysData={machDownTimeDaysData}
        handleClose={handleCloseHandler}
      /> : ""}
    </Fragment>
  );
}
export default DownTimeReport;