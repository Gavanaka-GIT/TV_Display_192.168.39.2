import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { Fragment, useContext, useEffect, useRef, useState } from "react";
import React from "react";
import "./LineEfficiencyReport.css";
import LineEffDia from "./LineEffDia";
import { Category, ChartComponent, ColumnSeries, DataLabel, Inject, Legend, LineSeries, SeriesCollectionDirective, SeriesDirective } from "@syncfusion/ej2-react-charts";
import { DialogComponent, Tooltip } from "@syncfusion/ej2-react-popups";
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import { funGetLineDetailsline, funGetLineEffRepDetails, funGetProdUnitDetails, funGetShiftDetails } from "../HelpFunctions/ServerCommn";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import { Size } from "@syncfusion/ej2-svg-base";



const LineEfficiencyReport = (props) => {
    const dialogRef = useRef(null);
    const tvScreenCtx = useContext(CtxTVScreen);
    const { width, height } = useWindowDimensions();

    

    console.log("vijay velu11111111");

    useEffect(() => {
           
        if (dialogRef.current) {
            // console.log(dialogRef.current.offsetHeight);
        }
    }, []);

    const [selection, setSelection] = useState({ hideDialog: false })
    const [companyList, setCompanyList] = useState(tvScreenCtx.companyList);
    const [selCompany, setSelCompany] = useState(null);
    const [prodUnitList, setProdUnitList] = useState(tvScreenCtx.prodUnit);
    const [selProdUnit, setSelProdUnit] = useState(null);
    const [lineNames, setLineNames] = useState([]);
    const [selLine, setSelLine] = useState(null);
    const [shifts, setShifts] = useState([]);
    const [selShift, setSelShift] = useState(null);

    const [totalData, setTotalData] = useState([]);

    // console.log("tatalData",tatalData)

    const OnExitClickHandler = () => {
        props.onClickHandlerExitBtnReports();
    }

    const [data, setData] = useState([
        { title: "REWORK", value: 0, columnColors: 'yellow' },
        { title: "REJECTION", value: '0', columnColors: 'red' },
        { title: "GOOD", value: '0', columnColors: 'green' },
        { title: "PCS CHECKED", value: '0', columnColors: 'blue' }
    ]);

    const [sortedData, setStoredData] = useState([...data].sort((a, b) => a.value - b.value));

    const primaryxAxis = { valueType: 'Category' };


    ////data colloting functions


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
            funGetLineDetailsline(selProdUnit, tvScreenCtx.serverIp)
                .then(result => {
                    if (result.result === "success") {
                        setLineNames(result.lines);
                        setSelLine(result.lines[0].LINE);
                        // console.log("line===>", result.lines[0].LINE)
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
        if (selLine !== null) {
            funGetShiftDetails(selLine, tvScreenCtx.serverIp)
                .then(result => {
                    if (result.result === "success") {
                        setShifts(result.shifts);
                        setSelShift(result.shifts[0].SHIFT);
                        // setTestFlag(true)
                    } else {
                        alert("Shift: Communication issue. Please refresh or contact Administrator")
                    }
                })
                .catch((e) => {
                    alert(e.message);
                });
        }
    }, [selLine]);

    //// dropdown functions following

    const onChangeHandle1 = (args) => {
        setSelCompany(args.value);
    }

    const onChangeHandle2 = (args) => {
        setSelProdUnit(args.value)
    }

    const onChangeHandle3 = (args) => {
        setSelLine(args.value)
    }

    const onChangeHandle4 = (args) => {
        setSelShift(args.value)
    }


    /// dialoge following this function 

    function onOverlayClick() {
        setSelection({ hideDialog: false });
    }
    function dialogClose() {
        setSelection({ hideDialog: false });
    }

    const SearchOnclickhandle = (params) => {
        // console.log("params", params)
        setSelection({ hideDialog: true });
    }    
    
    


    //// dialoge done button function
    const handleButtonClick = () => {
        // console.log("args==>")
        funGetLineEffRepDetails(selCompany, selProdUnit, selLine, selShift, tvScreenCtx.serverIp)
            .then((result) => {
                console.log("lineEff results===>",result)
                setTotalData(result.lineEffDetails)
                setSelection({ hideDialog: false });
                let stateData = [
                    { title: "REWORK", value: 0, columnColors: 'yellow' },
                    { title: "REJECTION", value: result.lineEffDetails[0]?.REJQTY || '0', columnColors: 'red' },
                    { title: "GOOD", value: result.lineEffDetails[0]?.GQTY || '0', columnColors: 'green' },
                    { title: "PCS CHECKED", value: result.lineEffDetails[0]?.TOTQTY || '0', columnColors: 'blue' }
                ];
                // setData(stateData);
                setStoredData([...stateData].sort((a, b) => a.value - b.value))

            }).catch((e) => {
                alert(e.message);
            });
    }

    

    const dialogButtons = [
        {
            buttonModel: { content: 'Done', isPrimary: true, cssClass: 'button_done' },
            click: handleButtonClick,
        }
    ];
    // console.log(width, height);

    ///chat mark function



    // const marker = {
    //     dataLabel: {
    //         visible: true, font: { color: "blue", fontWeight: "500" }, border: { width: 2, color: 'red' },
    //         rx: 10, ry: 10
    //     }
    // };


    return (
        <div className="LineEffReport" style={{ width: '100%', height: 'height' }}>
            <div id="LineEffRep">
                <div className="header">
                    <div className="search_btn">
                        <ButtonComponent
                            style={{ marginTop: "30px", marginRight: "0px", fontSize: '30px' }}
                            cssClass='e-primary'
                            onClick={SearchOnclickhandle}
                        >Search</ButtonComponent>
                    </div>
                    <div className="header2">
                        <h1
                        // style={{ color: "white", marginLeft: "300px", fontSize: '60px' }}
                        ><span className="lines">{selLine}</span> &nbsp; LINE EFFICIENCY REPORT</h1>
                    </div>
                    <div className="header1">
                        <ButtonComponent iconCss="e-icons e-changes-previous" onClick={OnExitClickHandler}
                            style={{ width: "160px", marginTop: "30px", fontSize: '30px' }}
                        >Exit</ButtonComponent>
                    </div>
                </div>
                <div className="Selectionlable">
                    <div className="hrday">
                        <h1>
                            TARGET / HR  : {totalData[0]?.TARGPRHR || '0'}
                        </h1>
                        <h1>
                            TARGET / DAY  : {totalData[0]?.TARGPRDAY || '0'}
                        </h1>

                    </div>
                    <div className="endsam" >
                        <h1 style={{ color: 'white' }}>
                            Current OP : <span style={{ color: totalData[0]?.OPERATION?.length > 0 ? 'rgb(248, 126, 4)' : 'white' }}>
                                {totalData[0]?.OPERATION || 'N/A'}</span>
                        </h1>
                        <h1>
                            Current HR  : {totalData[0]?.SAM.toFixed(2) || '0'}
                        </h1>
                    </div>
                    <div className="samstyle">
                        <h1>
                            G.SAM  : {totalData[0]?.LSAM.toFixed(2) || '0'}
                        </h1>
                        <h1>
                            Style  : {totalData[0]?.STYLE || '0'}
                        </h1>
                    </div>
                </div>
                <div className="Header">
                    <div>
                        <div className="HeaderFirst" style={{ color: "yellow", fontSize: '40px' }}>
                            <h1> η &nbsp; : {totalData[0]?.TOTEFF || '0'} %</h1>
                            <h1>H1 &nbsp; : {totalData[0]?.LASTHROP || '0'}</h1>
                            <h1>TOT &nbsp; : {totalData[0]?.TOTOP || '0'}</h1>
                        </div>
                    </div>
                    <div className="Effhrday">
                        <div className="HeaderSecond">
                            <h1>Last HR - η &nbsp; {totalData[0]?.LASTHREFF || '0'} %</h1>
                            <h1>Current HR - η &nbsp; {totalData[0]?.CURHREFF || '0'} %</h1>
                        </div>
                        <div className="HeaderThird">
                            <h1>Checking Target / HR &nbsp; {totalData[0]?.CTARGPRHOUR || '0'}</h1>
                            <h1>Checking Target / Day &nbsp; {totalData[0]?.CTARGPRDAY || '0'}</h1>
                        </div>
                    </div>
                    <div className="chatdata">
                        <div>
                            <ChartComponent id='charts'
                                width="800"
                                height="400"
                                isTransposed={true}
                                primaryXAxis={{
                                    valueType: 'Category',
                                    labelStyle: { color: 'white', size: '28px', fontWeight: 'bold' },
                                    // titleStyle: { color: 'red', fontSize: 50 },
                                    opposedPosition: false,
                                    labelPosition: 'left',
                                    majorTickLines: { width: 0 },
                                    minorTickLines: { width: 0 }
                                }}
                                primaryYAxis={{
                                    opposedPosition: false,
                                    labelStyle: { color: 'white', size: '30px' },
                                    labelPosition: 'left',
                                    majorTickLines: { width: 0 },
                                    minorTickLines: { width: 0 }
                                }}
                            >
                                <Inject services={[ColumnSeries, DataLabel, Legend, Tooltip, LineSeries, Category]} />
                                <SeriesCollectionDirective>
                                    <SeriesDirective
                                        dataSource={sortedData}
                                        xName='title'
                                        type='Column'
                                        yName='value'
                                        name=''
                                        // fill={(args) => args.point.columnColors} 
                                        pointColorMapping='columnColors'
                                        marker={{
                                            visible: false, //size: '5px',
                                            // font: { color: "blue", fontSize: '56px' }, height: 30, width: 30,
                                            dataLabel: { visible: true, position: "Auto", font:{color: "white", size:"40" } }
                                            // border: { width: 2, color: 'white' },
                                        }}
                                    />
                                </SeriesCollectionDirective>
                            </ChartComponent>
                        </div>
                    </div>
                </div>
            </div>
            <DialogComponent
                width='70%'
                height={550}
                ref={dialogRef}
                isModal={true}
                // target='#dialog-target'
                visible={selection.hideDialog}
                close={dialogClose}
                overlayClick={onOverlayClick}
                buttons={dialogButtons}>
                <h1 style={{ textAlign: 'center', fontSize: '40px' }}>Select Following Options</h1>
                <div className="dropdowndia">
                    <div className="dropdown1">
                        <div className="ddlelement1">
                            <DropDownListComponent
                                id="ddlelement1"
                                width={500}
                                // style={{ marginRight: '100px' }}
                                style={{ fontSize: '20px' }}
                                dataSource={companyList}
                                fields={{ text: 'COMPANYID', value: 'COMPANYID' }}
                                change={onChangeHandle1}
                                value={selCompany}
                                placeholder="Select a value"
                            />
                        </div>
                        <div className="ddlelement2">
                            <DropDownListComponent
                                id="ddlelement2"
                                width={250}
                                style={{ fontSize: '20px' }}
                                dataSource={lineNames}
                                fields={{ text: 'LINE', value: 'LINE' }}
                                change={onChangeHandle3}
                                value={selLine}
                                placeholder="Select a value"
                            />
                        </div>
                    </div>
                    <div className="dropdown2">
                        <div className="ddlelement3">
                            <DropDownListComponent
                                id="ddlelement3"
                                // style={{ marginLeft: '100px' }}
                                style={{ fontSize: '20px' }}
                                width={500}
                                dataSource={prodUnitList}
                                fields={{ text: 'UNITNAME', value: 'UNITNAME' }}
                                change={onChangeHandle2}
                                value={selProdUnit}
                                placeholder="Select a value"
                            />
                        </div>
                        <div className="ddlelement4">
                            <DropDownListComponent
                                id="ddlelement4"
                                width={250}
                                // style={{ marginTop: '30px' }}
                                style={{ fontSize: '20px' }}
                                dataSource={shifts}
                                change={onChangeHandle4}
                                fields={{ text: 'SHIFT', value: 'SHIFT' }}
                                value={selShift}
                                placeholder="Select a value"
                            />
                        </div>
                    </div>
                </div>
            </DialogComponent>
        </div>

    )
}
export default LineEfficiencyReport;