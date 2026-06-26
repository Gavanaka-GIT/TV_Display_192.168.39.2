import React, { useContext, useState, useEffect, useRef, Fragment } from "react";
import moment from "moment";
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, Resize, dataBound } from "@syncfusion/ej2-react-grids";
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns"
import CtxTVScreen from "../Interface/TV-Screen-Context";
import { funGetFloorDetails, funGetLineDetails, funGetLineProdStatus, funGetProdUnitDetails, funGetShiftDetails, funGetWBProdStatus } from "../HelpFunctions/ServerCommn";
import useWindowDimensions from "../Hooks/useWindowDimensions";

import "./WhiteBoard.css";

var refreshTimer = null;
var g_TVDispGrid_Ref = null;

const WhiteBoardGrid = (props) => {
  const tvScreenCtx = useContext(CtxTVScreen);

  const { width } = useWindowDimensions();

  const [wbDispSourceData, setWBDispSourceData] = useState([]);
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

  const refreshTimerHandler = () => {
    funGetWBProdStatus(selCompany, selProdUnit, selFloor, selLine, selShift, tvScreenCtx.serverIp)
      .then(result => {
        if (result.result === "success") {
          result.prodStatus.map((item) => {
            if (item.EFF !== null) item.EFF = item.EFF.toFixed(0) + "%";
            else item.EFF = 0;
          });
          if (refreshTimer !== null) clearInterval(refreshTimer);
          refreshTimer = setInterval(refreshTimerHandler, 360000);

          // console.log(result.prodStatus);
          setWBDispSourceData(result.prodStatus);
        } else {
          alert("Communication issue. Please refresh or contact Administrator")
          setWBDispSourceData([]);
        }
      })
      .catch((e) => {
        alert(e.message);
      });
  }

  useEffect(() => {
    if (selLine !== null && selShift !== null) {
      funGetWBProdStatus(selCompany, selProdUnit, selFloor, selLine, selShift, tvScreenCtx.serverIp)
        .then(result => {
          if (result.result === "success") {
            result.prodStatus.map((item) => {
              if (item.EFF !== null) item.EFF = item.EFF.toFixed(0) + "%";
              else item.EFF = 0;
            });
            if (refreshTimer !== null) clearInterval(refreshTimer);
            refreshTimer = setInterval(refreshTimerHandler, 360000);
            setWBDispSourceData(result.prodStatus);
          } else {
            alert("Communication issue. Please refresh or contact Administrator")
            setWBDispSourceData([]);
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
    { template: dropDownCompanyList },
    { template: dropDownProdUnitList },
    { template: dropDownFloorList },
    { template: dropDownLineList },
    { template: dropDownShiftList },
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
        if (refreshTimer !== null) clearInterval(refreshTimer);
        props.onClickHandlerExitBtnReports();
        break;
      }
    }
  }

  const queryCellInfoHandler = (args) => {
    if (args.column.field === "ACT") {
      if (args.data.ACT < args.data.TARGGAT100) {
        args.cell.style.color = "red";
      } else if (args.data.ACT >= args.data.TARGGAT100) {
        args.cell.style.color = "green";
      }
    }

    if (args.column.field === "EFF") {
      if (args.data.ACT < args.data.TARGGAT100) {
        args.cell.style.color = "red";
      } else if (args.data.ACT >= args.data.TARGGAT100) {
        args.cell.style.color = "green";
      }
    }
  }

  return (
    <div id="whiteBoardGrid" style={{ margin: "2px" }}>
      <div className="headerClass">
        <h1 className="lineNameClass" style={{ width: width - 100 }}> HOUR PRODUCTION FOR {selLine} </h1>
      </div>
      <GridComponent
        id="whiteBoardGrid"
        ref={(g) => (g_TVDispGrid_Ref = g)}
        dataSource={wbDispSourceData}
        rowHeight={100}
        // height={props.height - 250}
        allowSorting={false}
        allowMultiSorting={false}
        allowSelection={false}
        selectionSettings={{
          cellSelectionMode: "Box",
          mode: "Cell",
          type: "Multiple"
        }}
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
        queryCellInfo={queryCellInfoHandler}
      >
        <ColumnsDirective>
          <ColumnDirective
            field="ORDNO"
            headerText="ID"
            visible={false}
            lockColumn={true}
            showInColumnChooser={false}
            isPrimaryKey={true}
          />
          <ColumnDirective
            field="HR"
            headerText=""
            lockColumn={true}
            allowEditing={false}
            width={100}
          />
          <ColumnDirective
            field="TARGGAT100"
            headerText="Target"
            lockColumn={true}
            allowEditing={false}
            width={100}
          ></ColumnDirective>
          <ColumnDirective
            field="ACT"
            headerText="Actual"
            lockColumn={true}
            allowEditing={false}
            width={100}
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
    </div>
  );
};

export default WhiteBoardGrid;