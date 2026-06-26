import React, { useContext, useState, useEffect, useRef, Fragment } from "react";
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, Resize, ExcelExport } from "@syncfusion/ej2-react-grids";
import { funGetFloorDetails, funGetReportLineDetails, funGetReportShiftList } from "../HelpFunctions/ServerCommn";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import moment from "moment";
import OperatorReport from './OperatorReport'
import './LineReport.css'
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns"
import { funGetLineDetails } from "../HelpFunctions/ServerCommn";
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"

var g_LineGrid_Ref
var g_DtRngPickerRef
const LineReport = (props) => {
  const tvScreenCtx = useContext(CtxTVScreen);

  const [selLine, setSelLine] = useState(null);
  const [prodUnitList, setProdUnitList] = useState(props.prodUnitList);
  const [selProdUnit, setSelProdUnit] = useState(props.prodUnit);
  const [floorList, setFloorList] = useState(props.floorDataList);
  const [selFloor, setSelFloor] = useState(props.selFloorName);
  const [shifts, setShifts] = useState(props.shifts);
  const [selShift, setSelShift] = useState(props.selShift);
  const [selStDate, setSelStDate] = useState(props.selStDate);
  const [selEndDate, setSelEndDate] = useState(props.selEndDate);

  // const [floorDataList, setFloorDataList] = useState([{
  //   PARTY: "BTC1-1",
  //   H1: 2940,
  //   H2: 3257,
  //   H3: 3251,
  //   H4: 3197,
  //   H5: 3060,
  //   H6: 3065,
  //   H7: 2934,
  //   H8: 2889,
  //   H9: 1496,
  //   H10: 43,
  //   H11: "",
  //   H12: "",
  //   H1EFF: 32.45,
  //   H2EFF: 35.95,
  //   H3EFF: 35.89,
  //   H4EFF: 35.29,
  //   H5EFF: 33.78,
  //   H6EFF: 33.83,
  //   H7EFF: 32.39,
  //   H8EFF: 31.89,
  //   H9EFF: 16.51,
  //   H10EFF: 0.47,
  //   H11EFF: "",
  //   H12EFF: "",
  //   TOTPCS: 26132,
  //   TOTOPRTRGT: 81531,
  //   AVGEFF: 32.05
  // }]);
  const [floorDataList, setFloorDataList] = useState([]);
  const [isOperatorReport, setIsOperatorReport] = useState(false);

  const onCellSelectedHandler = (params) => {
    // console.log(params.data.PARTY);
    setSelLine(params.data.PARTY)
    setIsOperatorReport(true);
  }

  const onCellSelectingHandler = (params) => {
    if (params.cellIndex.cellIndex > 0) params.cancel = true;
  }

  const onActionCompleteHandler = (params) => {
    console.log(params);
  }

  const onActionBeginHandler = (params) => {
    console.log(params);
  }

  const effWidth = 90;
  const hWidth = 90;

  useEffect(() => {
    if (selProdUnit !== null) {
      funGetFloorDetails(selProdUnit, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.floors.length > 0) {
              result.floors.push({ FLOOR: "ALL" });
              setFloorList(result.floors);
              // setSelFloor(result.floors[0].FLOOR);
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
    if (selProdUnit !== null) {
      funGetReportShiftList(selProdUnit, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.shifts.length > 0) {
              result.shifts.push({ SHIFT: "ALL" });
              setShifts(result.shifts);
              // setSelShift(result.shifts[0].SHIFT);
            }
          } else {
            alert("Shift: No valid data or Communication issue. Please refresh or contact Administrator")
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selProdUnit]);

  useEffect(() => {
    // console.log(selProdUnit, selFloor, selStDate, selEndDate, selShift);    
    funGetReportLineDetails(selStDate, selEndDate, selProdUnit, selFloor, props.selCompany, selShift, tvScreenCtx.serverIp,tvScreenCtx.userName)
      .then(result => {
        //  console.log("result==>",result);
        // console.log(CtxTVScreen);
        
        if (result.result === "success") {
          if (result.prodStatus.length > 0) {
            result.prodStatus.map((item) => {
              if (item.H1EFF != null) item.H1EFF = item.H1EFF.toFixed(2);
              if (item.H2EFF != null) item.H2EFF = item.H2EFF.toFixed(2);
              if (item.H3EFF != null) item.H3EFF = item.H3EFF.toFixed(2);
              if (item.H4EFF != null) item.H4EFF = item.H4EFF.toFixed(2);
              if (item.H5EFF != null) item.H5EFF = item.H5EFF.toFixed(2);
              if (item.H6EFF != null) item.H6EFF = item.H6EFF.toFixed(2);
              if (item.H7EFF != null) item.H7EFF = item.H7EFF.toFixed(2);
              if (item.H8EFF != null) item.H8EFF = item.H8EFF.toFixed(2);
              if (item.H9EFF != null) item.H9EFF = item.H9EFF.toFixed(2);
              if (item.H10EFF != null) item.H10EFF = item.H10EFF.toFixed(2);
              if (item.H11EFF != null) item.H11EFF = item.H11EFF.toFixed(2);
              if (item.H12EFF != null) item.H12EFF = item.H12EFF.toFixed(2);
              if (item.AVGEFF != null) item.AVGEFF = item.AVGEFF.toFixed(2);
            })
            setFloorDataList(result.prodStatus);
            
            
          } else {
            alert("ReportLineDetails: No valid data found...");
            setFloorDataList([]);
          }
        } else {
          alert("No valid data or Communication issue. Please refresh or contact Administrator");
          setFloorDataList([]);
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }, [selProdUnit,selFloor,selStDate,selEndDate,selShift])

  const dropDownProdUnitList = () => {
    function onChangeHandler(args) {
      setSelProdUnit(args.value);
      // console.log(prodUnitList, args.value);
      // setSelFloor(null)
      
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
      // console.log("args",args)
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

  const dtRangePicker = () => {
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

    return (
      <DateRangePickerComponent
        id="daterangepicker"
        ref={(g) => (g_DtRngPickerRef = g)}
        format='dd/MM/yy'
        placeholder='Select a range'
        // min={moment().toDate()}
        max={moment().toDate()}
        startDate={moment(selStDate).toDate()}
        endDate={moment(selEndDate).toDate()}
        strictMode={true}
        renderDayCell={onRenderDayCellHandler}
        close={onCloseHandler}
      />
    );
  }

  const toolbarOptions = [
    { template: dropDownProdUnitList },
    { template: dropDownFloorList },
    { template: dropDownShiftList },
    { template: dtRangePicker },
    "ExcelExport",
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
      text: "Exit",
      tooltipText: "Exit",
      id: "exitBtn",
      prefixIcon: "e-changes-previous",
      align: "Right",
    },
  ];
  const onExitBtn = () => {
    setIsOperatorReport(false);
  }

  const toolbarClickHandler = (params) => {
    //console.log(params.item.text);
    switch (params.item.id) {
      case "exitBtn": {
        props.onExitBtn();
        break;
      }

      case "lineReportGrid_excelexport": {
        const excelExportProperties = {
          fileName: "FloorReport_" + moment().format("DDMMYY") + ".xlsx"
        };
        g_LineGrid_Ref.excelExport(excelExportProperties);
        break;
      }
    }
  }

  return (
    <div id="lineReportGrid">
      {!isOperatorReport && <h1> FLOOR WISE PRODUCTION DETAILS </h1>}
      {!isOperatorReport && <GridComponent
        id="lineReportGrid"
        ref={(g) => (g_LineGrid_Ref = g)}
        dataSource={floorDataList}
        rowHeight={25}
        // height={props.height - 250}
        allowSorting={false}
        allowMultiSorting={false}
        allowSelection={true}
        allowResizing={false}
        allowEditing={false}
        allowKeyboard={true}
        allowFiltering={false}
        allowExcelExport={true}
        allowPdfExport={false}
        allowTextWrap={true}
        enableHeaderFocus={true}
        enableImmutableMode={false}
        showColumnChooser={false}
        toolbar={toolbarOptions}
        toolbarClick={toolbarClickHandler}
        gridLines="Both"
        // dataBound={dataBoundHandler}
        // queryCellInfo={queryCellInfoHandler}
        // destroyed={destroyedHandler}

        cellSelecting={onCellSelectingHandler}
        cellSelected={onCellSelectedHandler}
        selectionSettings={{
          cellSelectionMode: "Box",
          mode: "Cell",
          type: "Multiple"
        }}
      // actionComplete={onActionCompleteHandler}
      // actionBegin={onActionBeginHandler}
      >
        <ColumnsDirective>
          <ColumnDirective
            field="PARTY"
            headerText="PARTY"
            lockColumn={true}
            //allowEditing={false}
            isPrimaryKey={true}
            width={200}
          />
          <ColumnDirective
            headerText="H1"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H1",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H1EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />

          <ColumnDirective
            headerText="H2"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H2",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H2EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H3"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H3",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H3EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H4"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H4",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H4EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H5"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H5",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H5EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H6"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H6",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H6EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H7"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H7",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H7EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H8"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H8",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H8EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H9"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H9",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H9EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H10"
            lockColumn={true}
            textAlign="center"
            columns={[
              {
                field: "H10",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth
              },
              {
                field: "H10EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth
              },
            ]}
          />
          <ColumnDirective
            headerText="H11"
            lockColumn={true}
            textAlign="center"
            visible={false}
            columns={[
              {
                field: "H11",
                headerText: "PCS",
                allowEditing: false,
                lockColumn: true,
                width: hWidth,
                visible: false
              },
              {
                field: "H11EFF",
                headerText: "EFF%",
                allowEditing: false,
                lockColumn: true,
                width: effWidth,
                visible: false
              },
            ]}
          />
          <ColumnDirective
            headerText="H12"
            textAlign="center"
            lockColumn={true}
            visible={false}
            columns={[
              {
                field: "H12",
                headerText: "PCS",
                allowEditing: false,
                width: hWidth,
                lockColumn: true,
                visible: false
              },
              {
                field: "H12EFF",
                headerText: "EFF%",
                allowEditing: false,
                width: effWidth,
                lockColumn: true,
                visible: false
              },
            ]}
          />
          <ColumnDirective
            field="TOTPCS"
            headerText="TOTAL PCS"
            lockColumn={true}
            width={150}
          />
          <ColumnDirective
            field="AVGEFF"
            headerText="AVG EFF%"
            lockColumn={true}
            width={150}
          />
        </ColumnsDirective>
        <Inject
          services={[Toolbar, Resize, ExcelExport]}
        />
      </GridComponent>
      }
      {isOperatorReport && <OperatorReport
        onExitBtns={onExitBtn}
        selProd={selProdUnit}
        selStDate={selStDate}
        selEndDate={selEndDate}
        selCompany={props.selCompany}
        selFloorName={selFloor}
        selLine={selLine}
        selShift={selShift}
      />}
    </div>
  );
}
export default LineReport;