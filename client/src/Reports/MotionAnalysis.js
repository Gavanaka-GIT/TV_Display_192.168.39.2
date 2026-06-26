import { Fragment, useState, useContext, useEffect } from "react";
import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns";
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars";
import moment from "moment";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import useWindowDimensions from "../Hooks/useWindowDimensions";

import { Inject, AccumulationSeriesCollectionDirective, AccumulationChartComponent, AccumulationTooltip, AccumulationSeriesDirective, AccumulationDataLabel } from '@syncfusion/ej2-react-charts';

import "./DownTimeReports.css"
import { funGetFloorDetails, funGetLineDetails, funGetMobilityDetails, funGetOperationDetails, funGetOperatorDetails, funGetProdUnitDetails, funGetShiftDetails } from "../HelpFunctions/ServerCommn";
import { extendArray } from "@syncfusion/ej2-react-treegrid";

var g_DtRngPickerRef;

const MotionAnalysisReport = (props) => {
  const tvScreenCtx = useContext(CtxTVScreen);
  const { height, width } = useWindowDimensions();

  let stateStTime = +moment(moment().format("l"), "MM/DD/YYYY").format("x") - 86400000;
  if (moment(stateStTime).day() === 0) stateStTime = stateStTime - 86400000;
  let stateEndTime = stateStTime + (86400000 * 0);
  if (moment(stateEndTime).day() === 0) stateEndTime = stateEndTime - 86400000;

  const [companyList, setCompanyList] = useState(tvScreenCtx.companyList)
  const [selCompany, setSelCompany] = useState(null);
  const [prodUnitList, setProdUnitList] = useState([]);
  const [selProdUnit, setSelProdUnit] = useState(null);
  const [floorList, setFloorList] = useState([]);
  const [selFloor, setSelFloor] = useState(null);
  const [lineList, setLineList] = useState([]);
  const [selLine, setSelLine] = useState(null);
  const [shifts, setShifts] = useState([]);
  const [selShift, setSelShift] = useState(null);
  const [selStDate, setSelStDate] = useState(stateStTime);
  const [selEndDate, setSelEndDate] = useState(stateEndTime);
  const [operationList, setOperationList] = useState([]);
  const [selOperation, setSelOperation] = useState(null);
  const [operatorList, setOperatorList] = useState([]);
  const [selOperator, setSelOperator] = useState(null);
  const [chartTitle, setChartTitle] = useState("Motion Analysis")
  const [mobilityData, setMobilityData] = useState([]);
  const [mobilityDataRef, setMobilityDataRef] = useState([]);
  const [totSec, setTotSec] = useState(0);

  const dataLabel = { visible: true, position: 'Outside', font: { fontWeight: '400', size: "22px" }, name: 'MOBILITY' };

  const test = false;

  const mobilityDataTest = [
    {
      "ORD": 0,
      "TYPE": "NEEDLE RUN TIME",
      "PER": 100,
      "TIMESEC": 18.99
    },
    {
      "ORD": 1,
      "TYPE": "NEEDLE RUN TIME",
      "PER": 5.0200000000000005,
      "TIMESEC": 0.9500000000000001
    },
    {
      "ORD": 2,
      "TYPE": "HANDLING TIME",
      "PER": 15.4,
      "TIMESEC": 2.92
    },
    {
      "ORD": 3,
      "TYPE": "PICKUP & DISPOSE TIME",
      "PER": 79.58,
      "TIMESEC": 15.120000000000001
    }
  ];

  const operationTest = [
    {
      "OPERATION": "1ST SHOULDER JOIN"
    },
    {
      "OPERATION": "BINDING TACK"
    },
    {
      "OPERATION": "BOTTOM BINDING"
    },
    {
      "OPERATION": "LOOP ATTACH"
    },
    {
      "OPERATION": "NECK BINDING"
    },
    {
      "OPERATION": "SIDE SEAM WITH LABEL"
    },
    {
      "OPERATION": "SLEEVE & BINDING TACK"
    },
    {
      "OPERATION": "SLEEVE ATTACH"
    },
    {
      "OPERATION": "SLEEVE HEM"
    },
    {
      "OPERATION": "STAY STITCH"
    },
    {
      "OPERATION": "ALL"
    }
  ];

  const operatorsTest = [
    {
      "OPRTORNAME": "ANIMA KUMAARI"
    },
    {
      "OPRTORNAME": "ANITA MURMU"
    },
    {
      "OPRTORNAME": "BHARATI PRADHAN"
    },
    {
      "OPRTORNAME": "DULARI MURMU"
    },
    {
      "OPRTORNAME": "GUDIYA KUMARI"
    },
    {
      "OPRTORNAME": "KIRAN KUMARI"
    },
    {
      "OPRTORNAME": "LISA PRADHAN"
    },
    {
      "OPRTORNAME": "MADHURI RAM"
    },
    {
      "OPRTORNAME": "MALTI KARRI"
    },
    {
      "OPRTORNAME": "PRIYA ORAON"
    },
    {
      "OPRTORNAME": "RANJU RAITA"
    },
    {
      "OPRTORNAME": "RATNI KUMARI"
    },
    {
      "OPRTORNAME": "RUTUMA PRADHAN"
    },
    {
      "OPRTORNAME": "SANJITA ORAM"
    },
    {
      "OPRTORNAME": "SUKANTI RAUT"
    },
    {
      "OPRTORNAME": "SUNAINA BANRA"
    },
    {
      "OPRTORNAME": "ALL"
    }
  ];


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
    if (tvScreenCtx.companyList.length > 0) {
      let stateCompanyList = extendArray(companyList);
      stateCompanyList.push({ COMPANYID: "ALL" });
      setCompanyList(stateCompanyList);
      setSelCompany(stateCompanyList[0].COMPANYID)
    }
  }, [])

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
    if (selStDate !== null && selEndDate !== null && selProdUnit !== null && selFloor !== null && selLine !== null && selShift !== null) {
      funGetOperationDetails(selStDate, selEndDate, selProdUnit, selFloor, selLine, selShift, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.operations.length > 0) {
              result.operations.push({ OPERATION: "ALL" });
              setOperationList(result.operations);
              setSelOperation(result.operations[0].OPERATION);
            } else {
              alert("Operation details: No valid data found...")
            }
          } else {
            alert("Operation: Communication issue. Please refresh or contact Administrator")
            if (test) {
              setOperationList(operationTest);
              setSelOperation(operationTest[0].OPERATION);
            } else {
              setOperationList([]);
              setSelOperation(null);
            }
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selStDate, selEndDate, selProdUnit, selFloor, selLine, selShift]);

  useEffect(() => {
    if (selStDate !== null && selEndDate !== null && selProdUnit !== null && selFloor !== null && selLine !== null && selShift !== null && selOperation !== null) {
      funGetOperatorDetails(selStDate, selEndDate, selProdUnit, selFloor, selLine, selShift, selOperation, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.operators.length > 0) {
              result.operators.push({ OPRTORNAME: "ALL" });
              setOperatorList(result.operators);
              setSelOperator(result.operators[0].OPRTORNAME);
            } else {
              alert("Operation details: No valid data found...");
              setOperatorList([]);
              setSelOperator(null);
            }
          } else {
            alert("Operation: Communication issue. Please refresh or contact Administrator")
            if (test) {
              // console.log(operatorsTest);
              setOperatorList(operatorsTest);
              setSelOperator(operatorsTest[0].OPRTORNAME);
            } else {
              setOperatorList([]);
              setSelOperator(null);
            }
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selStDate, selEndDate, selProdUnit, selFloor, selLine, selShift, selOperation]);

  useEffect(() => {
    if (selStDate !== null && selEndDate !== null && selProdUnit !== null && selFloor !== null && selLine !== null && selShift !== null
      && selOperation !== null && selOperator !== null) {
      funGetMobilityDetails(selStDate, selEndDate, selProdUnit, selFloor, selLine, selShift, selOperation, selOperator, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.data.length > 0) {
              setTotSec(result.data[0].TIMESEC.toFixed(2));
              setMobilityDataRef(result.data);
              setMobilityData(result.data.filter((item) => item.ORD != 0));
            } else {
              setMobilityData([]);
              setTotSec(0);
              alert("Operation details: No valid data found...")
            }
          } else {
            alert("Operation: Communication issue. Please refresh or contact Administrator")
            if (test) {
              setTotSec(mobilityDataTest[0].TIMESEC.toFixed(2));
              setMobilityDataRef(mobilityDataTest)
              setMobilityData(mobilityDataTest.filter((item) => item.ORD != 0));
            } else {
              setMobilityData([]);
              setTotSec(0);
            }
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selStDate, selEndDate, selProdUnit, selFloor, selLine, selShift, selOperation, selOperator]);

  const OnExitClickHandler = () => {
    props.onClickHandlerExitBtnReports();
  }

  const onChangeCompanyHandler = (params) => {
    setSelCompany(params.value);
  }

  const onChangeUnitHandler = (params) => {
    setSelProdUnit(params.value)
  }

  const onChangeFloorHandler = (params) => {
    setSelFloor(params.value);
  }

  const onChangeLineHandler = (params) => {
    setSelLine(params.value);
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

  const onChangeShiftHandler = (params) => {
    setSelShift(params.value);
  }

  const onChangeOperationHandler = (params) => {
    setSelOperation(params.value)
  }

  const onChangeOperatorHandler = (params) => {
    setSelOperator(params.value)
  }

  const pointClickHandler = (params) => {
  }

  const onTextRenderHandler = (params) => {
    // console.log(params);
    // console.log(params.series.properties.dataSource[params.series.properties.dataSource.findIndex((item) => item.MODEDETAIL === params.text)].PER);
    //params.text = params.text + ": " + params.series.properties.dataSource[params.series.properties.dataSource.findIndex((item) => item.MODEDETAIL === params.text)].DOWNTIME
    // params.text = params.point.x + ': ' + params.point.y.toFixed(2) + "%"
    params.text = params.point.x + ': ' + params.point.y.toFixed(2) + "% " +
      "(" + (params.series.properties.dataSource[params.series.properties.dataSource.findIndex((item) => item.TYPE === params.point.x)].TIMESEC).toFixed(2) + "S)";
  }

  const onTooltipRender = (params) => {
    // console.log(params);
    params.text = params.point.x + ': ' + params.point.y.toFixed(2) + "% " +
      "(" + (params.series.properties.dataSource[params.series.properties.dataSource.findIndex((item) => item.TYPE === params.point.x)].TIMESEC).toFixed(2) + "S)";
  }

  
  return (
    <Fragment>
      <div className="headerClass" style={{ padding: "5px" }}>
        <h2 className="lineNameClass" style={{ width: width - 50 }}> MOTION ANALYSIS </h2>
        <ButtonComponent iconCss="e-icons e-changes-previous" onClick={OnExitClickHandler}>Exit</ButtonComponent>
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
        <div style={{ padding: "5px" }}>
          <DropDownListComponent
            id="dropdown"
            width={200}
            dataSource={operationList}
            placeholder="Operation"
            floatLabelType="Auto"
            fields={{ text: 'OPERATION', value: 'OPERATION' }}
            change={onChangeOperationHandler}
            value={selOperation}
            style={{ fontSize: "large" }}
          />
        </div>
        <div style={{ padding: "5px" }}>
          <DropDownListComponent
            id="dropdown"
            width={200}
            dataSource={operatorList}
            placeholder="Operator"
            floatLabelType="Auto"
            fields={{ text: 'OPRTORNAME', value: 'OPRTORNAME' }}
            change={onChangeOperatorHandler}
            value={selOperator}
            style={{ fontSize: "large" }}
          />
        </div>
      </div>
      <h1 />
      <div className="flexChart" style={{ width: width }}>
        <AccumulationChartComponent
          id="MobilityChart"
          style={{ "height": "600px" }}
          // tooltip={{ enable: true, format: "${point.x} : ${point.y}%" }}
          // tooltip={{ enable: true }}
          // title={chartTitle}
          enableSmartLabels='true'
          pointClick={pointClickHandler}
          textRender={onTextRenderHandler}
          tooltipRender={onTooltipRender}
          centerLabel={{ text: totSec + "S", textStyle: { fontWeight: '600', size: "22px" } }}
        >
          <AccumulationSeriesCollectionDirective>
            <AccumulationSeriesDirective
              dataSource={mobilityData} dataLabel={dataLabel} xName='TYPE' yName='PER' radius="90%" name='Mobility' innerRadius="25%" />
          </AccumulationSeriesCollectionDirective>
          <Inject services={[AccumulationTooltip, AccumulationDataLabel]} />
        </AccumulationChartComponent>
      </div>
    </Fragment>
  );

}
export default MotionAnalysisReport;