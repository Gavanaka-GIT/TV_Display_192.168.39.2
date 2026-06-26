import { GridComponent, ColumnsDirective, ColumnDirective, ExcelExport, Inject } from "@syncfusion/ej2-react-grids";
import React, { useContext, useState, useEffect, Fragment } from 'react';
import './OperatorReport.css'
import { funGetReportOperatorDetails } from "../HelpFunctions/ServerCommn";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import moment from "moment";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import TVDownTimeRpt from "../TVDisplay/TVDownTimeRpt";

var g_OperatorGrid_Ref;

const OperatorReport = (props) => {

  const tvScreenCtx = useContext(CtxTVScreen);

  const { height } = useWindowDimensions;

  const [selDate, setSelDate] = useState(props.selStDate);
  const [selStDate, setSelStDate] = useState(props.selStDate);
  const [selEndDate, setSelEndDate] = useState(props.selEndDate);
  const [operatorReportData, setOperatorReportData] = useState([]);
  const [operatorReportDataRef, setOperatorReportDataRef] = useState([]);
  const [selHeadTxt, setSelHeadTxt] = useState(null);
  const [selDeviceNo, setSelDeviceNo] = useState(null);
  const [isDownTimeRpt, setIsDownTimeRpt] = useState(false);


  const toolbarClickHandler = (params) => {
    //console.log(params.item.text);
    switch (params.item.id) {
      case "exitBtn": {
        props.onExitBtns();
        break;
      }
      case "first": {
        setSelDate(selStDate);
        let stateOperatorReportData = operatorReportDataRef.filter((item) => item.PRODDATE === selStDate);
        setOperatorReportData(stateOperatorReportData);
        break;
      }
      case "last": {
        setSelDate(selEndDate);
        let stateOperatorReportData = operatorReportDataRef.filter((item) => item.PRODDATE === selEndDate);
        setOperatorReportData(stateOperatorReportData);
        break;
      }
      case "previous": {
        if (selDate > selStDate) {
          let stateSelDate = selDate - 86400000;
          if (moment(stateSelDate).day() === 0) {
            stateSelDate = stateSelDate - 86400000;
            if (stateSelDate < selStDate) stateSelDate = selDate
          }
          setSelDate(stateSelDate);
          let stateOperatorReportData = operatorReportDataRef.filter((item) => item.PRODDATE === stateSelDate);
          setOperatorReportData(stateOperatorReportData);
          // console.log(stateOperatorReportData);
        }
        break;
      }
      case "next": {
        if (selDate < selEndDate) {
          let stateSelDate = selDate + 86400000;
          if (moment(stateSelDate).day() === 0) {
            stateSelDate = stateSelDate + 86400000;
            if (stateSelDate > selEndDate) stateSelDate = selDate
          }
          setSelDate(stateSelDate);
          let stateOperatorReportData = operatorReportDataRef.filter((item) => item.PRODDATE === stateSelDate);
          setOperatorReportData(stateOperatorReportData);
          // console.log(stateOperatorReportData);
        }
        break;
      }

      case "OperatorReportId_excelexport": {
        const excelExportProperties = {
          fileName: "LineReport_" + moment(selDate).format("DDMMYY") + ".xlsx"
        };
        g_OperatorGrid_Ref.excelExport(excelExportProperties);
        break;
      }
    }
  }

  useEffect(() => {
    funGetReportOperatorDetails(props.selStDate, props.selEndDate, props.selProd, props.selFloorName, props.selCompany, props.selLine, props.selShift, tvScreenCtx.serverIp)
      .then(result => {
        // console.log("result==>",result)
        if (result.result === "success") {
          // console.log("prodStatus : ",result.prodStatus)
          if (result.prodStatus.length > 0) {
            result.prodStatus.map((item) => {
              if (item.DSAM !== null ) item.DSAM = item.DSAM.toFixed(2);
              else item.DSAM = 0;
              if (item.EFF !== null) item.EFF = item.EFF.toFixed(2);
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
            setOperatorReportDataRef(result.prodStatus);
            console.log("result123",result);
            
            let stateOperatorReportData = result.prodStatus.filter((item) => item.PRODDATE === selDate);
            setOperatorReportData(stateOperatorReportData);
            console.log("stateOperatorReportData===>",stateOperatorReportData);
          } else {
            alert("ReportOperatorDetails: No valid data found...");
            setOperatorReportDataRef([]);
            setOperatorReportData([]);
          }
        } else {
          alert("Communication issue. Please refresh or contact Administrator")
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }, [props.selProd]);

  const toolbarOptions = [
    {
      text: "Unit: " + props.selProd,
      tooltipText: "Production unit",
      id: "prodUnit",
      align: "left",
    },
    {
      text: "Floor: " + props.selFloorName,
      tooltipText: "Production floor name",
      id: "floorName",
      align: "left",
    },
    {
      text: "Line: " + props.selLine,
      tooltipText: "Production line name",
      id: "lineName",
      align: "left",
    },
    {
      text: "",
      tooltipText: "First date",
      id: "first",
      prefixIcon: "e-first-page-2",
      align: "Centre"
    },
    {
      text: "",
      tooltipText: "Previous date",
      id: "previous",
      prefixIcon: "e-previous",
      align: "Centre"
    },
    "ExcelExport",
    {
      text: moment(selDate).format("DD/MM/YYYY"),
      id: "selDate",
      align: "Centre"
    },
    {
      text: "",
      tooltipText: "Next date",
      id: "next",
      prefixIcon: "e-next",
      align: "Centre"
    },
    {
      text: "",
      tooltipText: "Last date",
      id: "last",
      prefixIcon: "e-last-page-2",
      align: "Centre"
    },
    {
      text: "Exit",
      tooltipText: "Exit",
      id: "exitBtn",
      prefixIcon: "e-changes-previous",
      align: "Right",
    },
  ];

  const onCellSelectingHandler = (params) => {
    // console.log(params.cellIndex.cellIndex, params.data[g_TVDispGrid_Ref.columns[params.cellIndex.cellIndex].headerText]);
    // if (params.data[g_OperatorGrid_Ref.columns[params.cellIndex.cellIndex].headerText] === null) params.cancel = true;
    if (params.cellIndex.cellIndex < 6 || params.cellIndex.cellIndex > 16) params.cancel = true;
  }

  const onCellSelectedHandler = (params) => {
    // console.log(params);
    setSelHeadTxt(g_OperatorGrid_Ref.columns[params.cellIndex.cellIndex].headerText);
    setSelDeviceNo(params.data.DEVICENO)
    setIsDownTimeRpt(true);
  }

  const setTVDownTimeRptHandler = () => {
    setIsDownTimeRpt(false);
  }


  return (
    <Fragment>
      <div id="OperatorReportId">
        <h1> LINE WISE PRODUCTION DETAILS</h1>
        <GridComponent
          id="OperatorReportId"
          ref={(g) => (g_OperatorGrid_Ref = g)}
          dataSource={operatorReportData}
          rowHeight={25}
          height={height - 250}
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
          allowExcelExport={true}
          allowPdfExport={false}
          allowTextWrap={true}
          enableHeaderFocus={true}
          enableImmutableMode={false}
          showColumnChooser={false}
          toolbar={toolbarOptions}
          toolbarClick={toolbarClickHandler}
          gridLines="Both"
        //dataBound={dataBoundHandler}
        // queryCellInfo={queryCellInfoHandler}
        //destroyed={destroyedHandler}

        >
          <ColumnsDirective>
            <ColumnDirective
              field="IDCARDNO"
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
              width={80}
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
              width={190}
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
              headerText="TARGET"
              lockColumn={true}
              allowEditing={false}
              width={115}
            ></ColumnDirective>
            {/* <ColumnDirective
              field="OPTORARGET"
              headerText="OPER TGT"
              lockColumn={true}
              allowEditing={false}
              width={115}
            ></ColumnDirective> */}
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
          <Inject>
            services={[ExcelExport]}
          </Inject>
        </GridComponent>
      </div>
      {isDownTimeRpt && (<TVDownTimeRpt
        isDownTimeRpt={isDownTimeRpt}
        selHeadTxt={selHeadTxt}
        selLine={props.selLine}
        selDeviceNo={selDeviceNo}
        setTVDownTimeRptHandler={setTVDownTimeRptHandler}
        selDate={selDate}
        gridID={"pcDispDownTimeRpt"}
      />)}
    </Fragment>
  )
}

export default OperatorReport;