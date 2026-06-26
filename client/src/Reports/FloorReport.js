import React, { useContext, useState, useEffect, useRef, Fragment } from "react";
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, Resize, ExcelExport } from "@syncfusion/ej2-react-grids";
import { funGetFactoryDetails, funGetProdUnitDetails, funGetReportShiftList } from "../HelpFunctions/ServerCommn";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import moment from "moment";
import LineReport from "./LineReport";
import './FloorReport.css'
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import { extendArray } from "@syncfusion/ej2-react-treegrid";

var g_FloorGrid_Ref = null;
var g_DtRngPickerRef;

const FloorReport = (props) => {
  const tvScreenCtx = useContext(CtxTVScreen);

  let stateStTime = +moment(moment().format("l"), "MM/DD/YYYY").format("x") - 86400000;
  if (moment(stateStTime).day() === 0) stateStTime = stateStTime - 86400000;
  let stateEndTime = stateStTime + (86400000 * 0);
  if (moment(stateEndTime).day() === 0) stateEndTime = stateEndTime - 86400000;

  const [prodUnitList, setProdUnitList] = useState([]);
  const [selProdUnit, setSelProdUnit] = useState(null);
  const [selCompany, setSelCompany] = useState(null);
  const [companyList, setCompanyList] = useState(tvScreenCtx.companyList)
  const [isLineReport, setIsLineReport] = useState(false);
  const [selFloorName, setSelFloorName] = useState("ALL");
  const [selStDate, setSelStDate] = useState(stateStTime);
  const [selEndDate, setSelEndDate] = useState(stateEndTime);
  const [shifts, setShifts] = useState([]);
  const [selShift, setSelShift] = useState(null);
  // const [floorDataList, setFloorDataList] = useState([{
  //   FLOOR: "IST",
  //   H1: 17450,
  //   H2: 18541,
  //   H3: 18231,
  //   H4: 18142,
  //   H5: 17525,
  //   H6: 18343,
  //   H7: 16406,
  //   H8: 16710,
  //   H9: 8340,
  //   H10: 110,
  //   H11: "",
  //   H12: "",
  //   H1EFF: 34.29,
  //   H2EFF: 36.44,
  //   H3EFF: 35.83,
  //   H4EFF: 35.65,
  //   H5EFF: 34.44,
  //   H6EFF: 36.05,
  //   H7EFF: 32.24,
  //   H8EFF: 32.84,
  //   H9EFF: 16.39,
  //   H10EFF: 0.22,
  //   H11EFF: "",
  //   H12EFF: "",
  //   TOTPCS: 149798,
  //   TOTOPRTRGT: 457965,
  //   AVGEFF: 32.71
  // }]);
  const [floorDataList, setFloorDataList] = useState([]);

  const effWidth = 90;
  const hWidth = 90;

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
    if (selProdUnit === "BEST LIFESTYLE APPAREL PRIVATE LIMITED-MP") {
      // console.log("selProdUnit",selProdUnit)
      funGetReportShiftList(selProdUnit, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            if (result.shifts.length > 0) {
              setShifts(result.shifts);
              setSelShift(result.shifts[1].SHIFT);
            }
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
    else if (selProdUnit === "BEST TECH CLOTHING PRIVATE LIMITED(FACTORY)"){
      funGetReportShiftList(selProdUnit, tvScreenCtx.serverIp)
      .then(result => {
        if (result.result === "success") {
          if (result.shifts.length > 0) {
            setShifts(result.shifts);
            setSelShift(result.shifts[0].SHIFT);
          }
        }
      })
      .catch((e) => {
        alert(e.message);
      });
    }
  }, [selProdUnit]);

  useEffect(() => {
    if (selProdUnit !== null && selShift !== null) {
      funGetFactoryDetails(selStDate, selEndDate, selProdUnit, selShift, selCompany, tvScreenCtx.serverIp)
        .then(result => {
          // console.log("result===>1",result);
          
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
              alert("FactoryDetails: No valid data found...");
              setFloorDataList([]);
            }
          } else {
            alert("Communication issue. Please refresh or contact Administrator");
            setFloorDataList([]);
          }
        })
        .catch((e) => {
          alert(e.message);
        });
    }
  }, [selStDate, selEndDate, selProdUnit, selShift])

  const dropDownCompanyList = () => {
    function onChangeHandler(args) {
      setSelCompany(args.value);
      setSelShift(null);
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
    { template: dropDownShiftList },
    { template: dtRangePicker },
    "ExcelExport",
    {
      text: "Exit",
      tooltipText: "Exit",
      id: "exitBtn",
      prefixIcon: "e-changes-previous",
      align: "Right",
    },
  ];

  const toolbarClickHandler = (params) => {
    //console.log(params.item.text);
    switch (params.item.id) {
      case "exitBtn": {
        props.onClickHandlerExitBtnReports();
        break;
      }

      case "floorReportGrid_excelexport": {
        const excelExportProperties = {
          fileName: "FactoryReport_" + moment().format("DDMMYY") + ".xlsx"
        };
        g_FloorGrid_Ref.excelExport(excelExportProperties);
        break;
      }
    }
  }

  const onExitBtn = () => {
    setIsLineReport(false);
  }

  const onCellSelectedHandler = (params) => {
    // console.log("params :",params);
    setSelFloorName(params.data.FLOOR);
    // console.log(g_FloorGrid_Ref.columns[params.cellIndex.cellIndex].headerText)
    setIsLineReport(true);  

  }

  const onCellSelectingHandler = (params) => {
    // console.log(params);
    // console.log(g_FloorGrid_Ref.columns);
    // console.log(g_FloorGrid_Ref.columns[params.cellIndex.cellIndex].headerText)
    if (params.cellIndex.cellIndex > 0) params.cancel = true;
  }

  const onActionCompleteHandler = (params) => {
    console.log(params);
  }

  const onActionBeginHandler = (params) => {
    console.log(params);
  }

  return (
    <div id="floorReportGrid">
      {!isLineReport && (<h1> FACTORY WISE PRODUCTION DETAILS </h1>)}
      {!isLineReport && (<GridComponent
        id="floorReportGrid"
        ref={(g) => (g_FloorGrid_Ref = g)}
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
        cellSelecting={onCellSelectingHandler}
        cellSelected={onCellSelectedHandler}
        selectionSettings={{
          cellSelectionMode: "Box",
          mode: "Cell",
          type: "Multiple"
        }}
      // actionComplete={onActionCompleteHandler}
      // actionBegin={onActionBeginHandler}
      // dataBound={dataBoundHandler}
      // queryCellInfo={queryCellInfoHandler}
      // destroyed={destroyedHandler}
      >
        <ColumnsDirective>
          <ColumnDirective
            field="FLOOR"
            headerText="FLOOR"
            lockColumn={true}
            // allowEditing={false}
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
            visible={false}
            textAlign="center"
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
      </GridComponent>)
      }

      {
        isLineReport && (
          <LineReport
            selFloorName={selFloorName}
            selStDate={selStDate}
            selEndDate={selEndDate}
            onExitBtn={onExitBtn}
            prodUnit={selProdUnit}
            selCompany={selCompany}
            selShift={selShift}
            prodUnitList={prodUnitList}
            shifts={shifts}
          />
        )
      }
    </div >
  );

}

export default FloorReport;