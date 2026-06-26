import { Fragment, useState, useContext, useEffect } from "react";
import {
  CircularGaugeComponent, AxesDirective, AxisDirective, PointersDirective, PointerDirective, RangesDirective, RangeDirective, AnnotationsDirective,
  AnnotationDirective, Annotations, GaugeTooltip, Legend, Inject
} from '@syncfusion/ej2-react-circulargauge';


const EmpEffArcChart = (props) => {
  const [title, setTille] = useState("EFFICIENCY FOR " + props.empName);
  const [effper, setEffPer] = useState(props.empEff);

  useEffect(() => {
    setTille("EFFICIENCY FOR " + props.empName);
  }, [props.empName]);

  useEffect(() => {
    setEffPer(props.empEff);
  }, [props.empEff]);

  return (
    <div className='control-section'>
      <CircularGaugeComponent
        id="gauge"
        background="transparent"
        height="400px"
        allowMargin={false}
        title={title}
        titleStyle={{ size: '18px', fontFamily: 'inherit' }}
        tooltip={{ enable: true, template: '<div style="font-size:18px;background:white;width:150px;color:#595959;border:1px solid #e8e8e8">Current Score: {effper} </div>' }}
        legendSettings={{ visible: true, position: 'Bottom', width: "70%", textStyle: { fontFamily: 'inherit', size: '12px' }, }}
      >
        <Inject services={[Annotations, GaugeTooltip, Legend]} />
        <AxesDirective>
          <AxisDirective startAngle={270} endAngle={90} radius="100%" minimum={0} maximum={100} majorTicks={{ width: 1.5, height: 12, interval: 20, offset: 35 }} lineStyle={{ width: 0 }} minorTicks={{ width: 0 }} labelStyle={{ font: { size: '14px', fontFamily: 'inherit' }, position: 'Outside', offset: -40, }}>
            <AnnotationsDirective>
              <AnnotationDirective content={'<div style="font-size:16px;margin-top: 5px;font-family: inherit;">' + effper + '%</div>'} angle={0} radius="-10%" zIndex="1"></AnnotationDirective>
            </AnnotationsDirective>
            <PointersDirective>
              <PointerDirective value={effper} radius="70%" pointerWidth={5} needleEndWidth={2} cap={{ radius: 8, border: { width: 2 }, }} />
              {/* <PointerDirective value={65} radius="68%" type="Marker" markerShape="Rectangle" markerWidth={40} markerHeight={0.5} needleEndWidth={2} color="#0477c2" animation={{ enable: false }} cap={{ radius: 0, border: { width: 0 }, }} />
              <PointerDirective value={95} radius="68%" type="Marker" markerShape="Rectangle" markerWidth={40} markerHeight={0.5} needleEndWidth={2} color="#0477c2" animation={{ enable: false }} cap={{ radius: 0, border: { width: 0 }, }} /> */}
            </PointersDirective>
            <RangesDirective>
              <RangeDirective start={0} end={20} radius="80%" color="#F03E3E" startWidth={40} endWidth={40} legendText="Poor" />
              <RangeDirective start={20} end={50} radius="80%" color="#f6961e" startWidth={40} endWidth={40} legendText="Satisfied" />
              <RangeDirective start={65} end={100} radius="110%" color="#0477c2" startWidth={120} endWidth={120} legendText="Efficient" />
              <RangeDirective start={50} end={80} radius="80%" color="#FFDD00" startWidth={40} endWidth={40} legendText="Good" />
              <RangeDirective start={80} end={100} radius="80%" color="#30B32D" startWidth={40} endWidth={40} legendText="Excellent" />
            </RangesDirective>
          </AxisDirective>
        </AxesDirective>
      </CircularGaugeComponent>
    </div>
  );
}

export default EmpEffArcChart;