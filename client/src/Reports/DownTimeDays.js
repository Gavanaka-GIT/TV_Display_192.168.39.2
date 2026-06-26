import React, { useContext, useState, useEffect } from "react";
import { DialogComponent } from "@syncfusion/ej2-react-popups";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import {
  ChartComponent, SeriesCollectionDirective, AxesDirective, AxisDirective, SeriesDirective, Inject,
  ColumnSeries, Legend, Category, Tooltip, DataLabel, Zoom, Crosshair, LineSeries, Selection, Highlight
} from '@syncfusion/ej2-react-charts';

import "./DownTimeDays.css";

const DownTimeDays = (props) => {

  const { height, width } = useWindowDimensions();

  const [visibility, setDialogVisibility] = useState(true);
  const [machDownTimeDayData, setMachDownTimeDayData] = useState([]);
  const [isMachDownDaySplitDet, setIsMachDownDaySplitDet] = useState(false);
  const [machDownTimeMonData, setMachDownTimeMonData] = useState(props.machDownTimeMonData);
  const [machDownTimeDaysData, setMachDownTimeDaysData] = useState(props.machDownTimeDaysData);
  const [chartTitle, setChartTitle] = useState("Day downtime data - ")

  const daysChartTile = "Downtime data for " + props.selMonth + " month"

  // const [machDownTimeDaysData, setMachDownTimeDaysData] = useState([
  //   { PRODDATE: "1", DOWNTIME: 152, MODEDETAIL: "A", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "1", DOWNTIME: 565, MODEDETAIL: "B", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "1", DOWNTIME: 52, MODEDETAIL: "C", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "2", DOWNTIME: 51, MODEDETAIL: "A", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "2", DOWNTIME: 50, MODEDETAIL: "B", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "2", DOWNTIME: 51, MODEDETAIL: "C", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "3", DOWNTIME: 51762, MODEDETAIL: "A", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "3", DOWNTIME: 51762, MODEDETAIL: "B", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "4", DOWNTIME: 51464, MODEDETAIL: "A", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "5", DOWNTIME: 51488, MODEDETAIL: "A", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "6", DOWNTIME: 51358, MODEDETAIL: "A", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "7", DOWNTIME: 51358, MODEDETAIL: "A", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "8", DOWNTIME: 51506, MODEDETAIL: "A", ACTUALOUTPT: 25471, PRODEFF: 49.31 },
  //   { PRODDATE: "9", DOWNTIME: 54856, MODEDETAIL: "A", ACTUALOUTPT: 20232, PRODEFF: 36.88 },
  //   { PRODDATE: "10", DOWNTIME: 35789, MODEDETAIL: "A", ACTUALOUTPT: 664, PRODEFF: 1.86 },
  // ]);

  const primaryyAxis = { title: 'Minutes' };
  const primaryxAxis = { valueType: 'Category', title: "Days" };
  const primaryx1Axis = { valueType: 'Category', title: "Downtime Type" };
  const marker1 = { visible: false, width: 10, height: 10, dataLabel: { visible: true, position: 'Top', font: { fontWeight: '300', color: '#ffffff' } } }; //opacity: 0.6,

  useEffect(() => {
    if (props.machDownTimeMonData.length > 0) {
      let filterDate = machDownTimeMonData[0].PRODDATE;
      let stateDayData = machDownTimeDaysData.filter((item) => item.PRODDATE === filterDate);
      setChartTitle("Downtime data for day - " + filterDate);
      setMachDownTimeDayData(stateDayData);
    }
  }, [])

  const onOverlayClickHander = () => {
    setDialogVisibility(false);
    props.handleClose();
  }

  const onCloseHander = () => {
    setDialogVisibility(false);
    props.handleClose();
  }

  const pointClickDaysHandler = (params) => {
    let stateDayData = machDownTimeDaysData.filter((item) => item.PRODDATE === params.point.x);
    // console.log(params.point.x, stateDayData);
    setChartTitle("Downtime data for day - " + params.point.x);
    setMachDownTimeDayData(stateDayData);
    setIsMachDownDaySplitDet(true);
  }

  const chartClickDayHandler = () => {
    setIsMachDownDaySplitDet(false);
  }

  return (
    <div>
      <DialogComponent
        width={width - 600}
        height={height - 400}
        isModal={true}
        visible={visibility}
        close={onCloseHander}
        cssClass="outerDialog"
        overlayClick={onOverlayClickHander}
        closeOnEscape={true}
      >
        <div className="daysChartDisplay">
          <ChartComponent
            id='daysDowntimeChart' primaryXAxis={primaryxAxis} primaryYAxis={primaryyAxis} pointClick={pointClickDaysHandler} title={daysChartTile} tooltip={{ enable: true }}>
            <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category, Highlight]} />
            <SeriesCollectionDirective>
              <SeriesDirective dataSource={machDownTimeMonData} xName='PRODDATE' yName='DOWNTIME' type='Column' name='Down Time' marker={marker1} />
            </SeriesCollectionDirective>
          </ChartComponent>
          <ChartComponent
            id='dayDowntimeChart' primaryXAxis={primaryx1Axis} primaryYAxis={primaryyAxis} chartMouseClick={chartClickDayHandler} title={chartTitle} tooltip={{ enable: true }}>
            <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category, Highlight]} />
            <SeriesCollectionDirective>
              <SeriesDirective dataSource={machDownTimeDayData} xName='MODEDETAIL' yName='DOWNTIME' type='Column' name='Down Time' marker={marker1} />
            </SeriesCollectionDirective>
          </ChartComponent>
        </div>
      </DialogComponent>
    </div >
  );
};

export default DownTimeDays;