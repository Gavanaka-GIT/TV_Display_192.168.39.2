import React, { useContext, useState, useEffect } from "react";
import { DialogComponent } from "@syncfusion/ej2-react-popups";
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, Resize, dataBound } from "@syncfusion/ej2-react-grids";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import CtxTVScreen from "../Interface/TV-Screen-Context";

import "./TVDownTimeRpt.css";
import { funGetDownTimeDetails } from "../HelpFunctions/ServerCommn";

var g_TVDownTimeGrid_Ref = null;

const TVDownTimeRpt = (props) => {
  const tvScreenCtx = useContext(CtxTVScreen);

  const [showDialog, setShowDialog] = useState(props.isDownTimeRpt);
  const [selUser, setSeluser] = useState(null);
  const [tvDownTimeData, setTVDownTimeData] = useState([]);

  const { width } = useWindowDimensions();

  useEffect(() => {
    //console.log(props.selDeviceNo, props.selHeadTxt);
    funGetDownTimeDetails(props.selDeviceNo, props.selHeadTxt, props.selDate, props.selLine, tvScreenCtx.serverIp)
      .then(result => {
        // if (result.result === "success") {
        //   console.log("===>",result);
        //   setTVDownTimeData(result.downTimeDetails);
        //   setSeluser(result.downTimeDetails[0].EMPNAME);
        // } else {
        //   alert("No valid Data or Communication issue. Please refresh or contact Administrator")
        //   setShowDialog(false);
        //   props.setTVDownTimeRptHandler(false);
        // }

        if (result.result === "success") {
          console.log("===>", result);        
          if (result.downTimeDetails.length > 0) {
            setTVDownTimeData(result.downTimeDetails);
            setSeluser(result.downTimeDetails[0].EMPNAME);
            // console.log("Epmname",result.downTimeDetails[0].EMPNAME);
            
          } else {
            alert("No valid downTimeDetails data available.");
            setShowDialog(false);
            props.setTVDownTimeRptHandler(false);
          }
        } else {
          alert("No valid Data or Communication issue. Please refresh or contact Administrator");
          setShowDialog(false);
          props.setTVDownTimeRptHandler(false);
        }
      })
      .catch((e) => {
        alert(e.message);
        console.log("ERROR",e.message)
      });
  }, [])

  const dialogCloseHandler = () => {
    setShowDialog(false);
    props.setTVDownTimeRptHandler(false);
  }

  const onOverlayClickHandler = () => {
    setShowDialog(false);
    props.setTVDownTimeRptHandler(false);
  }

  return (
    <DialogComponent width={1550} isModal={true} visible={showDialog} close={dialogCloseHandler} overlayClick={onOverlayClickHandler}>
      <div id={props.gridID} style={{ margin: "2px" }}>
        <div className="headerClass">
          <h1> DOWN TIME REPORT FOR {selUser} </h1>
        </div>
        <GridComponent
          id={props.gridID}
          ref={(g) => (g_TVDownTimeGrid_Ref = g)}
          dataSource={tvDownTimeData}
          // rowHeight={25}
          // height={props.height - 250}
          allowSorting={false}
          allowMultiSorting={false}
          allowSelection={false}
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
          gridLines="Both"
        >
          <ColumnsDirective>
            <ColumnDirective
              field="ROWNUM"
              headerText="ID"
              // visible={false}
              lockColumn={true}
              // showInColumnChooser={false}
              isPrimaryKey={true}
              width={200}
            />
            <ColumnDirective
              field="MODEDETAIL"
              headerText="DOWN TIME DESCRIPTION"
              lockColumn={true}
              allowEditing={false}
              width={600}
            />
            <ColumnDirective
              field=""
              headerText="TOTAL TIME TAKEN"
              lockColumn={true}
              allowEditing={false}
              visible={false}
              width={550}
            ></ColumnDirective>
            <ColumnDirective
              field="DOWNTIME"
              headerText="DOWN TIME %"
              lockColumn={true}
              allowEditing={false}
              width={350}
            ></ColumnDirective>
          </ColumnsDirective>
          <Inject
            services={[Toolbar, Resize]}
          />
        </GridComponent>
      </div>
    </DialogComponent>
  );
}

export default TVDownTimeRpt;