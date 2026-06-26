import {
  TreeGridComponent, ColumnDirective, ColumnsDirective, Inject, Filter, Resize, Toolbar, ExcelExport, extendArray
} from "@syncfusion/ej2-react-treegrid";
import React, { useContext, useState, useEffect, Fragment } from 'react';
import './ProcessWiseReport.css'
import { funGetFloorDetails, funGetLineDetails, funGetProcessWiseDetails, funGetProdUnitDetails, funGetShiftDetails } from "../HelpFunctions/ServerCommn";
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import moment from "moment";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns"

var g_ProcessWiseGrid_Ref;
var g_DtRngPickerRef;
const ProcessWiseReport = (props) => {

  const tvScreenCtx = useContext(CtxTVScreen);

  const { height, width } = useWindowDimensions;

  const [selCompany, setSelCompany] = useState(null);
  const [companyList, setCompanyList] = useState(tvScreenCtx.companyList);
  const [prodUnitList, setProdUnitList] = useState([]);
  const [selProdUnit, setSelProdUnit] = useState(null);
  const [floorList, setFloorList] = useState([]);
  const [selFloor, setSelFloor] = useState(null);
  const [lineNames, setLineNames] = useState([]);
  const [lineList, setLineList] = useState([]);
  const [selLine, setSelLine] = useState(null);
  const [shifts, setShifts] = useState([]);
  const [selShift, setSelShift] = useState(null);
  const [immutableStore, setImmutableStore] = useState([])

  const [selStDate, setSelStDate] = useState(+moment(moment().format("l"), "MM/DD/YYYY").format("x"));
  const [selEndDate, setSelEndDate] = useState(+moment(moment().format("l"), "MM/DD/YYYY").format("x"));

  const test = false;

  const l_OperClr = [
    "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2", "#facfec",
    "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2",
    "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa", "#facfdf", "#e4cffa",
    "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa", "#facfdf",
    "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa",
    "#facfdf", "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0",
    "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf",
    "#facfd0", "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf",
    "#dcfacf", "#facfd0", "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf", "#cfd5fa",
    "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa", "#fafacf",
    "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf", "#cfe6fa",
    "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa", "#faeccf",
    "#cfe6fa", "#fafacf", "#cfd5fa", "#ecfacf", "#dcfacf", "#facfd0", "#d7cffa", "#facfdf", "#e4cffa", "#cce3e2", "#facfec", "#cde3cc", "#facfcf", "#cffaec", "#fadecf", "#cff4fa"
  ];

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
      funGetProcessWiseDetails(selStDate, selEndDate, selProdUnit, selFloor, selCompany, selLine, selShift, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.details.length > 0) {
              result.details.map((item) => {
                item.SAM = +(item.SAM).toFixed(2);
                item.PRODEFF = +(item.PRODEFF).toFixed(2);
              });
              setImmutableStore(result.details);
            } else {
              alert("ReportOperatorDetails: No valid data found...");
              setImmutableStore([]);
            }
          } else {
            alert("ProcessWiseData: Communication issue. Please refresh or contact Administrator");
            if (test) {
              setImmutableStore([]);
            } else {
              setImmutableStore([]);
            }
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selStDate, selEndDate, selCompany, selProdUnit, selFloor, selLine, selShift]);

  const toolbarClickHandler = (params) => {
    //console.log(params.item.text);
    switch (params.item.id) {
      case "exitBtn": {
        props.onClickHandlerExitBtnReports();
        break;
      }

      case g_ProcessWiseGrid_Ref.grid.element.id + "_excelexport": {
        const excelExportProperties = {
          fileName: "ProcessWiseReport_" + moment().format("DDMMYY") + ".xlsx"
        };
        g_ProcessWiseGrid_Ref.excelExport(excelExportProperties);
        break;
      }
    }
  }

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
        width={125}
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
    // { template: dropDownCompanyList },
    // { template: dropDownProdUnitList },
    // { template: dropDownFloorList },
    // { template: dropDownLineList },
    // { template: dropDownShiftList },
    "ExpandAll",
    "CollapseAll",
    "ExcelExport",
    {
      text: "Exit",
      tooltipText: "Exit",
      id: "exitBtn",
      prefixIcon: "e-changes-previous",
      align: "Right",
    },
  ];

  const rowDataBoundHandler = (params) => {
    params.row.style.backgroundColor = l_OperClr[params.data.OPID];
  };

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

    //console.log(stateStartTime, stateEndTime);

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

  return (
    <Fragment>
      <div id="ProcessWiseReportID" style={{ height: height - 150 }}>
        <h2> PROCESS WISE PRODUCTION DETAILS</h2>
        <div style={{ width: width - 50, padding: "5px" }} className="dropDownGrp">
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
              width={175}
              dataSource={lineList}
              placeholder="Line Name"
              floatLabelType="Auto"
              fields={{ text: 'LINE', value: 'LINE' }}
              change={onChangeLineHandler}
              value={selLine}
              style={{ fontSize: "large" }}
            />
          </div>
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
        <TreeGridComponent
          id={"ProcessWiseReportID"}
          ref={(g) => (g_ProcessWiseGrid_Ref = g)}
          dataSource={immutableStore}
          treeColumnIndex={1}
          idMapping="ID"
          parentIdMapping="OID"
          height={height - 350}
          rowHeight={25}
          rowDataBound={rowDataBoundHandler}
          toolbar={toolbarOptions}
          toolbarClick={toolbarClickHandler}
          allowRowDragAndDrop={false}
          allowReordering={false}
          allowResizing={true}
          allowKeyboard={true}
          allowFiltering={false}
          filterSettings={{ type: "Excel", hierarchyMode: "Both" }}
          allowExcelExport={true}
          showColumnChooser={false}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="ID"
              headerText="ID"
              visible={false}
              lockColumn={true}
              showInColumnChooser={false}
              isPrimaryKey={true}
            />
            <ColumnDirective
              field="OPERATION"
              headerText="Operation"
              lockColumn={true}
              allowEditing={false}
              width={250}
            />
            <ColumnDirective
              field="SAM"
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
              width={115}
            ></ColumnDirective>
            <ColumnDirective
              field="NOOFPER"
              headerText="No of Per"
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
              field="TOTPCS"
              headerText="Total"
              lockColumn={true}
              allowEditing={false}
              width={90}
            ></ColumnDirective>
            <ColumnDirective
              field="PRODEFF"
              headerText="EFF%"
              lockColumn={true}
              allowEditing={false}
              width={100}
            ></ColumnDirective>
          </ColumnsDirective>
          <Inject
            services={[Filter, Resize, Toolbar, ExcelExport]}
          />
        </TreeGridComponent>
      </div>
    </Fragment>
  )
}

export default ProcessWiseReport;