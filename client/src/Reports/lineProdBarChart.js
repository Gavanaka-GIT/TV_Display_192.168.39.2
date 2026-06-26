import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { Fragment, useState, useContext, useEffect } from "react";
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns";
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars";
import moment from "moment";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import {
  ChartComponent, SeriesCollectionDirective, AxesDirective, AxisDirective, SeriesDirective, Inject,
  ColumnSeries, Legend, Category, Tooltip, DataLabel, Zoom, Crosshair, LineSeries, Selection, Highlight, StripLine
} from '@syncfusion/ej2-react-charts';
import { MenuComponent } from '@syncfusion/ej2-react-navigations';

import "./LineProdBarChart.css";
import { extendArray } from "@syncfusion/ej2-react-treegrid";
import { funGetFloorDetails, funGetLineDetails, funGetLineProdMontDetails, funGetProdUnitDetails, funGetShiftDetails } from "../HelpFunctions/ServerCommn";

var g_DtRngPickerRef;

const LineProdBarChart = (props) => {

  const tvScreenCtx = useContext(CtxTVScreen);
  const { height, width } = useWindowDimensions();
  const primaryxAxis = {
    valueType: 'Category', title: "Hours"
  };
  //const primaryyAxis = { title: 'No. of pieces' };
  const marker = { visible: true, width: 10, height: 10, dataLabel: { visible: true, position: 'Top', font: { fontWeight: '600', color: '#ffffff' } } }; //opacity: 0.6,
  const marker1 = { visible: false, width: 10, height: 10, dataLabel: { visible: true, position: 'Top', font: { fontWeight: '600' } } }; //opacity: 0.6,
  const marker2 = { visible: true, width: 10, height: 10, dataLabel: { visible: true, position: 'Top', font: { fontWeight: '600' } } }; //opacity: 0.6,
  const lines = { width: 0 };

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
  const [rptType, setRptType] = useState("FACTORY WISE");
  const [chartData, setChartData] = useState([]);
  const [redLineData, setRedLineData] = useState(0)

  const test = false;

  const chartTestData = [
    { HOUR: "HOUR 1", OPTORARGET: 51652, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { HOUR: "HOUR 2", OPTORARGET: 51550, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { HOUR: "HOUR 3", OPTORARGET: 51762, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { HOUR: "HOUR 4", OPTORARGET: 51464, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { HOUR: "HOUR 5", OPTORARGET: 51488, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { HOUR: "HOUR 6", OPTORARGET: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { HOUR: "HOUR 7", OPTORARGET: 51358, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { HOUR: "HOUR 8", OPTORARGET: 51506, CURTAR: 51652, ACTUALOUTPT: 25471, PRODEFF: 49.31 },
    { HOUR: "HOUR 9", OPTORARGET: 54856, CURTAR: 54856, ACTUALOUTPT: 20232, PRODEFF: 36.88 },
    { HOUR: "HOUR 10", OPTORARGET: 35789, CURTAR: 35789, ACTUALOUTPT: 664, PRODEFF: 1.86 },
  ];

  const primaryyAxis = { title: 'No. of pieces', stripLines: [{ start: redLineData, size: 2, sizeType: 'Pixel', dashArray: "10,0", color: "red" }] };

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
            }
          }
        })
        .catch((e) => {
          alert("Production Unit " + e.message);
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
            }
          } else {
            alert("Line: No valid data or Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert("Floor " + e.message);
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
            }
          } else {
            alert("Line: Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert("Lines " + e.message);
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
            }
          } else {
            alert("Shift: Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert("Shifts" + e.message);
        });
    }
  }, [selLine]);

  useEffect(() => {
    // console.log(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, rptType);
    if (selCompany !== null && selProdUnit !== null && selFloor !== null && selLine !== null && selShift !== null) {
      funGetLineProdMontDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, rptType, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.prodStatus.length > 0) {
              result.prodStatus.map((item) => {
                item.PRODEFF = +(item.PRODEFF).toFixed(2);
              });
              setChartData(result.prodStatus);
              setRedLineData(result.prodStatus[0].OPTORARGET);
            } else {
              alert("LineProdMontDetails: No valid data found...");
              setChartData([]);
            }
          } else {
            alert("ChartData: Communication issue. Please refresh or contact Administrator");
            if (test) {
              // console.log(chartTestData);
              setChartData(chartTestData);
            } else {
              setChartData([]);
            }
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selStDate, selEndDate, selCompany, selProdUnit, selFloor, selLine, selShift, rptType]);


  const buttonGroupList = () => {
    const onClickFactoryHandler = () => {
      // alert("Factory Clicked");
      setFactoryCss("e-primary");
      setFloorCss("e-outline");
      setLineCss("e-outline");
      setRptType("FACTORY WISE");
    }

    const onClickFloorHandler = () => {
      // alert("Floor Clicked");
      setFactoryCss("e-outline");
      setFloorCss("e-primary");
      setLineCss("e-outline");
      setRptType("FLOOR WISE");
    }

    const onClickLineHandler = () => {
      // alert("Line Clicked");
      setFactoryCss("e-outline");
      setFloorCss("e-outline");
      setLineCss("e-primary");
      setRptType("LINE WISE");
    }

    return (
      <div className='e-btn-group'>
        <ButtonComponent id="factoryWise" cssClass={factoryCss} onClick={onClickFactoryHandler}>Factory Wise</ButtonComponent>
        <ButtonComponent id="floorWise" cssClass={floorCss} onClick={onClickFloorHandler}>Floor Wise</ButtonComponent>
        <ButtonComponent id="lineWise" cssClass={lineCss} onClick={onClickLineHandler}>Line Wise</ButtonComponent>
      </div>);
  }

  const menuItems = [
    { template: buttonGroupList },
    {
      text: "Exit",
      tooltipText: "Exit",
      id: "exitBtn",
      iconCss: "e-icons e-changes-previous",
      align: "Right",
    }
  ];


  // HOUR 2		51550	28520	55.32
  // HOUR 3		51762	29545	57.08
  // HOUR 4		51464	30340	58.95
  // HOUR 5		51488	28406	55.17
  // HOUR 6		51358	29088	56.64
  // HOUR 7		51358	27966	54.45
  // HOUR 8		51506	27981	54.33



  const OnExitClickHandler = () => {
    props.onClickHandlerExitBtnReports();
  }

  const onClickFactoryHandler = () => {
    // alert("Factory Clicked");
    setFactoryCss("e-primary");
    setFloorCss("e-outline");
    setLineCss("e-outline");
    setRptType("FACTORY WISE");
  }

  const onClickFloorHandler = () => {
    // alert("Floor Clicked");
    setFactoryCss("e-outline");
    setFloorCss("e-primary");
    setLineCss("e-outline");
    setRptType("FLOOR WISE");
  }

  const onClickLineHandler = () => {
    // alert("Line Clicked");
    setFactoryCss("e-outline");
    setFloorCss("e-outline");
    setLineCss("e-primary");
    setRptType("LINE WISE");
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

  const onTextRenderHandler = (params) => {
    // console.log(params);
    // console.log(params.series.properties.yName);
    if (params.series.properties.yName === "PRODEFF") {
      params.text = params.text + "%"
    }
  }

  return (
    <Fragment>
      <div className="headerClass">
        <h1 className="lineNameClass" style={{ width: width - 50 }}> LINE PRODUCTION MONITORING </h1>
        <ButtonComponent iconCss="e-icons e-changes-previous" onClick={OnExitClickHandler}>Exit</ButtonComponent>
      </div>
      {/* <div style={{ width: width, padding: "25px" }} className="exitBtn">
        <ButtonComponent iconCss="e-icons e-changes-previous" onClick={OnExitClickHandler}>Exit</ButtonComponent>
      </div> */}
      <div className='e-btn-group'>
        {/* <input type="radio" id="radioFactory" name="reportType" value="factoryWise" onClick={onClickFactoryHandler} />
        <label className="e-btn" htmlFor="radioFactory">Factory Wise</label>
        <input type="radio" id="radioFloor" name="reportType" value="floorWise" onClick={onClickFloorHandler} />
        <label className="e-btn" htmlFor="radioFloor">Floor Wise</label>
        <input type="radio" id="radioLine" name="reportType" value="lineWise" onClick={onClickLineHandler} />
        <label className="e-btn" htmlFor="radioLine">Line Wise</label> */}
        <ButtonComponent id="factoryWise" cssClass={factoryCss} onClick={onClickFactoryHandler}>Factory Wise</ButtonComponent>
        <ButtonComponent id="floorWise" cssClass={floorCss} onClick={onClickFloorHandler}>Floor Wise</ButtonComponent>
        <ButtonComponent id="lineWise" cssClass={lineCss} onClick={onClickLineHandler}>Line Wise</ButtonComponent>
      </div>
      {/* <div style={{ width: width, padding: "15px" }}>
        <MenuComponent items={menuItems} />
      </div> */}
      <div style={{ width: width - 50, padding: "15px" }} className="dropDownGrp">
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
        {rptType !== "FACTORY WISE" ? <div style={{ padding: "5px" }}>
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
        </div> : ""}
        {rptType === "LINE WISE" && (<div style={{ padding: "5px" }}>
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
        </div>)}
      </div>
      <div style={{ width: width - 50, padding: "15px" }} className="dropDownGrp">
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
      <ChartComponent id='lineBarChart' primaryXAxis={primaryxAxis} primaryYAxis={primaryyAxis} textRender={onTextRenderHandler}
        tooltip={{ enable: true }}>
        <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category, Highlight, StripLine]} />
        <AxesDirective>
          <AxisDirective
            rowIndex={1}
            name='yAxis1'
            opposedPosition={true} title='Production efficiency'
            labelFormat='{value}%'
            minimum={0}
            maximum={100}
            interval={10}
            majorGridLines={lines}
            lineStyle={lines} >
          </AxisDirective>
        </AxesDirective>
        <SeriesCollectionDirective>
          <SeriesDirective dataSource={chartData} xName='HOUR' yName='OPTORARGET' type='Column' name='Operator Target' marker={marker1} />
          <SeriesDirective dataSource={chartData} xName='HOUR' yName='ACTUALOUTPT' type='Column' name='Actual Output' marker={marker1} />
          <SeriesDirective dataSource={chartData} xName='HOUR' yName='ACTUALOUTPT' type='Line' name='Current Output' marker={marker2} />
          <SeriesDirective dataSource={chartData} xName='HOUR' yName='CURTAR' type='Line' name='Current Target' />
          <SeriesDirective dataSource={chartData} xName='HOUR' yName='PRODEFF' type='Line' name='Production Efficiency' marker={marker}
            tooltipFormat="${point.x} : ${point.y}%" />
        </SeriesCollectionDirective>
      </ChartComponent>
    </Fragment>
  );
}
export default LineProdBarChart;