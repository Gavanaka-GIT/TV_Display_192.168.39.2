import React, { useContext, useState, useEffect } from "react";
import { DialogComponent } from "@syncfusion/ej2-react-popups";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import {
  ChartComponent, SeriesCollectionDirective, AxesDirective, AxisDirective, SeriesDirective, Inject,
  ColumnSeries, Legend, Category, Tooltip, DataLabel, Zoom, Crosshair, LineSeries, Selection, Highlight
} from '@syncfusion/ej2-react-charts';

import "./DownTimeDays.css";

const OperLineDownTime = (props) => {

  const { height, width } = useWindowDimensions();

  const [visibility, setDialogVisibility] = useState(true);

  const chartTile = "Downtime data for " + props.operLineDownTimeMode

  const primaryyAxis = { title: 'Minutes' };
  const primaryxAxis = { valueType: 'Category', title: "Employees", labelIntersectAction: "Rotate90" };
  const marker1 = { visible: false, width: 10, height: 10, dataLabel: { visible: true, position: 'Top', font: { fontWeight: '300' } } }; //opacity: 0.6,

  const onOverlayClickHander = () => {
    setDialogVisibility(false);
    props.handleClose();
  }

  const onCloseHander = () => {
    setDialogVisibility(false);
    props.handleClose();
  }

  return (
    <div>
      <DialogComponent
        width={width - 1200}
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
            width="500px"
            id='operLineDowntimeChart' primaryXAxis={primaryxAxis} primaryYAxis={primaryyAxis} title={chartTile} tooltip={{ enable: true }}>
            <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category, Highlight]} />
            <SeriesCollectionDirective>
              <SeriesDirective dataSource={props.operLineDownTimeData} xName='EMPNAME' yName='DOWNTIME' type='Column' name='Down Time' marker={marker1} />
            </SeriesCollectionDirective>
          </ChartComponent>
        </div>
      </DialogComponent>
    </div >
  );
};

export default OperLineDownTime;