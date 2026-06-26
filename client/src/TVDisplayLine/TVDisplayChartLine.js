import {
    ChartComponent, SeriesCollectionDirective, AxesDirective, AxisDirective, SeriesDirective, Inject, StackingColumnSeries,
    ColumnSeries, Legend, Category, Tooltip, DataLabel, Zoom, Crosshair, LineSeries, Selection, Highlight, AccumulationSeriesCollectionDirective, AccumulationChartComponent, AccumulationTooltip, AccumulationSeriesDirective, AccumulationDataLabel,
    logBase
} from '@syncfusion/ej2-react-charts';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { useContext, useEffect, useRef, useState } from 'react';
import useWindowDimensions from '../Hooks/useWindowDimensions';
import "./TVDisplayGridLine.css";
import { funGetOperLineDownTimeDetails, funGetOperLineDownTimeDetailsTV } from '../HelpFunctions/ServerCommn';
import CtxTVScreen from '../Interface/TV-Screen-Context';
import { content } from '@syncfusion/ej2-react-treegrid';


const DisplayLineChart = (props) => {

    let dialogInstance = useRef(null);

    const { height, width } = useWindowDimensions();
    const [testFlag, setTestFlag] = useState(false);

    const tvScreenCtx = useContext(CtxTVScreen);

    const ITEMS_PAGE = 10
    const[currentPage, setCurrentPage] = useState(0)
    const [selPieLine, setSelPieLine] = useState(props.line);    
    const [pointclickData, setPointclickData] = useState([]);
    const [pointclickData2, setPointclickData2] = useState([]);

    const [operLineDownTimeMode, setOperLineDownTimeMode] = useState("OPERATOR MOVEMENT");


    const ChartTile = "Downtime data for " + operLineDownTimeMode

    useEffect ( () => {
        setPointclickData2(pointclickData.slice(
            currentPage * ITEMS_PAGE,
            (currentPage + 1) * ITEMS_PAGE
        ))
    },[pointclickData,currentPage]);

    const handleNext = () => {
        if((currentPage + 1) * ITEMS_PAGE < pointclickData.length){
            setCurrentPage(currentPage + 1);
        }
    }

    const handlePrevious = () => {
        if(currentPage > 0){
            setCurrentPage(currentPage - 1);
        }
    }

    let button = [
        {
            click:handlePrevious,
            buttonModel:{
                content: 'Previous',
                isPrimary: true,
                disabled: currentPage === 0
            }
        },
        {
            buttonModel:{
                content:`${currentPage + 1} / ${Math.ceil(pointclickData.length / ITEMS_PAGE)}`,
                isPrimary: false,
            }
        },
        {
            click:handleNext,
            buttonModel:{
                content: 'Next',
                isPrimary: true,
                disabled: (currentPage + 1) * ITEMS_PAGE >= pointclickData.length
            }
        }
    ];    

    const dialogCloseLine = () => {
        props.onClose();
        // console.log(props,"props")
    }

    useEffect (() => {
        
        funGetOperLineDownTimeDetailsTV(props.selStDate, props.selEndDate, props.selProdUnit, props.selFloor, props.selCompany, selPieLine, props.selShift, operLineDownTimeMode, tvScreenCtx.serverIp)
            .then(result => {
                console.log("result123456=====>", result)                
                // setOperLineDownTimeMode("OPERATOR MOVEMENT");
                // setSelPieLine(params.point.x)
                // console.log("console.log",params.point.x)
                setPointclickData(result.empDetails)             

            }).catch((e) => {
                console.log(e);                
            })  

    },[operLineDownTimeMode]);

    

    const pointClickOperLineDownTimeHandlerData = (params) => {
        // console.log(props.selStDate, props.selEndDate, props.selProdUnit, props.selFloor, props.selCompany, selPieLine, props.selShift, params.point.x, tvScreenCtx.serverIp);

        // funGetOperLineDownTimeDetails(props.selStDate, props.selEndDate, props.selProdUnit, props.selFloor, props.selCompany, selPieLine, props.selShift, params.point.x, tvScreenCtx.serverIp)
        //     .then(result => {
        //         // console.log("result123456=====>", result)
        //         setPointclickData(result.empDetails.slice(
        //             currentPage * ITEMS_PAGE,
        //             (currentPage + 1) * ITEMS_PAGE
        //         )
        //         )
        //         setOperLineDownTimeMode(params.point.x);
        //         // setSelPieLine(params.point.x)
        //         // console.log("console.log",params.point.x)

        //     }).catch((e) => {
        //         console.log(e);                
        //     })

        setOperLineDownTimeMode(params.point.x);
        
    }

    const onTextRenderHandlerData = (params) => {
        // console.log(params.text);
        // console.log(params.series.properties.dataSource[params.series.properties.dataSource.findIndex((item) => item.MODEDETAIL === params.text)].PER);
        params.text = params.text + ": <br>"+ params.series.properties.dataSource[params.series.properties.dataSource.findIndex((item) => item.MODEDETAIL === params.text)].DOWNTIME
    }

    return (
        <div style={{ maxHeight: { height } }} className='PieCloumnDia'>
            <DialogComponent
                id='TVDisplayLinedia'
                ref={dialogInstance}
                showCloseIcon={false}
                left={'auto'}
                top={'auto'}
                visible={props.isLinedia}
                isModal={true}
                close={dialogCloseLine}
                header={'DOWN-TIME Reports'}
                width={width - 150}
                height={height - 100}
                buttons={button}
                overlayClick={dialogCloseLine}
            >   <div className='e-dialogCharts'>
                    <div className='chart1'>
                        <AccumulationChartComponent
                            id='accumulation-chart'
                            title={`${props.line} - Down Time %`}
                            tooltip={{ enable: true, 
                                format: "${point.x} : ${point.y}%"
                             }}
                            
                            enableSmartLabels='true'
                            pointClick={pointClickOperLineDownTimeHandlerData}
                            textRender={onTextRenderHandlerData}
                        >
                            <Inject services={[AccumulationTooltip, AccumulationDataLabel]} />
                            <AccumulationSeriesCollectionDirective>
                                <AccumulationSeriesDirective
                                    dataSource={props.data}
                                    xName='MODEDETAIL'
                                    yName='PER'
                                    type='Pie'
                                    // radius="90%"
                                    name='Down Time'
                                    dataLabel={{
                                        visible: true,
                                        position: 'Outside',
                                        name: 'MODEDETAIL',
                                        font: { fontWeight: '600' }
                                    }}
                                />
                            </AccumulationSeriesCollectionDirective>
                        </AccumulationChartComponent>
                    </div>
                    <div className='chart2'>
                        <ChartComponent
                            id='column-chart'
                            width="100%"
                            height="500px"
                            primaryXAxis={{ title: "Employees", labelIntersectAction: "Rotate90", valueType: 'Category' }}
                            primaryYAxis={{ title: 'Minutes' }}
                            title={ChartTile}
                            tooltip={{ enable: true }}
                        >
                            <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, Category]} />
                            <SeriesCollectionDirective>
                                <SeriesDirective
                                    dataSource={pointclickData2}
                                    xName="EMPNAME"
                                    yName="DOWNTIME"
                                    type="Column"
                                    name="Down Time"
                                    marker={{
                                        visible: false,
                                        width: 50,
                                        height: 500,
                                        dataLabel: {
                                            visible: true,
                                            position: 'Top',
                                            font: { fontWeight: '300' }
                                        }
                                    }}
                                />
                            </SeriesCollectionDirective>
                        </ChartComponent>
                    </div>
                </div>
            </DialogComponent>
        </div>
    )
}
export default DisplayLineChart;