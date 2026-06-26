
import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { Fragment, useContext, useEffect, useRef, useState } from "react";
import React from "react";
import "./LineEfficiencyReport.css";
import LineEffDia from "./LineEffDia";
import { Category, ChartComponent, ColumnDirective, ColumnsDirective, ColumnSeries, DataLabel, Inject, Legend, LineSeries, SeriesCollectionDirective, SeriesDirective } from "@syncfusion/ej2-react-charts";
import { DialogComponent, Tooltip } from "@syncfusion/ej2-react-popups";
import { DropDownListComponent } from "@syncfusion/ej2-react-dropdowns";
import CtxTVScreen from "../Interface/TV-Screen-Context";
import { funGetLineDetailsline, funGetLineEffRepDetails, funGetProdUnitDetails, funGetShiftDetails } from "../HelpFunctions/ServerCommn";
import useWindowDimensions from "../Hooks/useWindowDimensions";
import { GridComponent } from "@syncfusion/ej2-react-grids";
import { Size } from "@syncfusion/ej2-svg-base";
import moment from "moment";


var refreshTimer = null;

const LineEfficiencyReport = (props) => {
    // console.log("flag = > ", props.flag)
    // console.log("selLine : ", props.selLine)
    const dialogRef = useRef(null);
    const tvScreenCtx = useContext(CtxTVScreen);
    const { width, height } = useWindowDimensions();

    useEffect(() => {
        if (dialogRef.current) {
            // console.log(dialogRef.current.offsetHeight);
        }
    }, []);

    const [dialogVissible, setDialogVissible] = useState(false)
    const [companyList, setCompanyList] = useState(tvScreenCtx.companyList);
    const [selCompany, setSelCompany] = useState(null);
    const [prodUnitList, setProdUnitList] = useState(tvScreenCtx.prodUnit);
    const [selProdUnit, setSelProdUnit] = useState(null);
    const [lineNames, setLineNames] = useState([]);
    const [selLine, setSelLine] = useState(null);
    const [shifts, setShifts] = useState([]);
    const [selShift, setSelShift] = useState(null);


    // console.log("props => ", props.totalData2)
    const [totalData, setTotalData] = useState(props.flag === true ? props.totalData2 : []);
    const [sortedData, setStoredData] = useState(props.flag === true ? props.storeData : []);


    // console.log("tatalData",tatalData)

    const OnExitClickHandler = () => {
        props.onClickHandlerExitBtnReports();
    }

    // const [data, setData] = useState([
    //     { title: "REWORK", value: 0, columnColors: 'yellow' },
    //     { title: "REJECTION", value: '0', columnColors: 'red' },
    //     { title: "GOOD", value: '0', columnColors: 'green' },
    //     { title: "PCS CHECKED", value: '0', columnColors: 'blue' }
    // ]);

    // const [sortedData, setStoredData] = useState([...data].sort((a, b) => a.value - b.value));



    const primaryxAxis = { valueType: 'Category' };


    // useEffect(() => {
    //     if (props.flag === true) {
    //         // console.log("props check => ", props.selCompany, props.selProdUnit, props.selLine, props.selShift)
    //         if (selCompany !== null && selProdUnit !== null && selLine !== null && selShift !== null) {
    //             funGetLineEffRepDetails(props.selCompany, props.selProdUnit, props.selLine, props.selShift, tvScreenCtx.serverIp)
    //                 .then((result) => {
    //                     // console.log("lineEff results===>", result)
    //                     if (refreshTimer !== null) clearInterval(refreshTimer);
    //                     refreshTimer = setInterval(handleButtonClick, 300000);
    //                     setTotalData(result.lineEffDetails)
    //                     let stateData = [
    //                         { title: "REWORK", value: 0, columnColors: 'yellow' },
    //                         { title: "REJECTION", value: result.lineEffDetails[0]?.REJQTY || '0', columnColors: 'red' },
    //                         { title: "GOOD", value: result.lineEffDetails[0]?.GQTY || '0', columnColors: 'green' },
    //                         { title: "PCS CHECKED", value: result.lineEffDetails[0]?.TOTQTY || '0', columnColors: 'blue' }
    //                     ];
    //                     // setData(stateData);
    //                     setStoredData([...stateData].sort((a, b) => a.value - b.value))
    //                     setDialogVissible(false);

    //                 }).catch((e) => {
    //                     alert(e.message);
    //                 });
    //         }
    //     }
    // }, [selShift])


    useEffect(() => {
        if (props.flag === undefined) {
            // console.log("checking");
            if (selCompany !== null && selProdUnit !== null && selLine !== null && selShift !== null) {
                // console.log("=====>", selCompany, selProdUnit, selLine, selShift)
                funGetLineEffRepDetails(selCompany, selProdUnit, selLine, selShift, tvScreenCtx.serverIp)
                    .then((result) => {
                        // console.log("lineEff results===>", result)
                        if (refreshTimer !== null) clearInterval(refreshTimer);
                        refreshTimer = setInterval(handleButtonClick, 300000);
                        setTotalData(result.lineEffDetails)
                        let stateData = [
                            { title: "REWORK", value: 0, columnColors: 'yellow' },
                            { title: "REJECTION", value: result.lineEffDetails[0]?.REJQTY || '0', columnColors: 'red' },
                            { title: "GOOD", value: result.lineEffDetails[0]?.GQTY || '0', columnColors: 'green' },
                            { title: "PCS CHECKED", value: result.lineEffDetails[0]?.TOTQTY || '0', columnColors: 'blue' }
                        ];
                        // setData(stateData);
                        setStoredData([...stateData].sort((a, b) => a.value - b.value))
                        setDialogVissible(false);

                    }).catch((e) => {
                        alert(e.message);
                    });
            }
        }
    }, [selShift])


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


    //// dialoge done button function
    const handleButtonClick = () => {
        // console.log("args==>", moment().format('DD/MM/YYYY hh:mm:ss'))
        if (props.flag === undefined) {
            // console.log("checking")
            // console.log(selCompany, selProdUnit, selLine, selShift, tvScreenCtx.serverIp, "/////")
            if (selCompany !== null && selProdUnit !== null && selLine !== null && selShift !== null) {
                funGetLineEffRepDetails(selCompany, selProdUnit, selLine, selShift, tvScreenCtx.serverIp)
                    .then((result) => {
                        // console.log("lineEff results===>", result)
                        if (refreshTimer !== null) clearInterval(refreshTimer);
                        refreshTimer = setInterval(handleButtonClick, 300000);
                        setTotalData(result.lineEffDetails)
                        let stateData = [
                            { title: "REWORK", value: 0, columnColors: 'yellow' },
                            { title: "REJECTION", value: result.lineEffDetails[0]?.REJQTY || '0', columnColors: 'red' },
                            { title: "GOOD", value: result.lineEffDetails[0]?.GQTY || '0', columnColors: 'green' },
                            { title: "PCS CHECKED", value: result.lineEffDetails[0]?.TOTQTY || '0', columnColors: 'blue' }
                        ];
                        // setData(stateData);
                        setStoredData([...stateData].sort((a, b) => a.value - b.value))
                        setDialogVissible(false);

                    }).catch((e) => {
                        alert(e.message);
                    });
            }
        }
    }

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
        setDialogVissible(false)
    }
    function dialogClose() {
        setDialogVissible(false)
    }

    const SearchOnclickhandle = (params) => {
        // console.log("params", params)
        setDialogVissible(true)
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

    const hoursData = [
        { Field: "H1", Value: totalData[0]?.H1 || '0' },
        { Field: "H2", Value: totalData[0]?.H2 || '0' },
        { Field: "H3", Value: totalData[0]?.H3 || '0' },
        { Field: "H4", Value: totalData[0]?.H4 || '0' },
        { Field: "H5", Value: totalData[0]?.H5 || '0' },
        { Field: "H6", Value: totalData[0]?.H6 || '0' },
        { Field: "H7", Value: totalData[0]?.H7 || '0' },
        { Field: "H8", Value: totalData[0]?.H8 || '0' },
        { Field: "H9", Value: totalData[0]?.H9 || '0' },
        { Field: "H10", Value: totalData[0]?.H10 || '0' }
    ];

    const TotalData = totalData?.[0] || {}

    return (
        <div className="LineEffReport" style={{ width: '100%', height: 'height' }}>
            <div id="LineEffRep">
                <div className="header">
                    <div className="search_btn">
                        {!props.flag && (
                            <ButtonComponent
                                style={{ marginTop: "30px", marginRight: "0px", fontSize: '30px' }}
                                cssClass='e-primary'
                                onClick={SearchOnclickhandle}
                            >Search</ButtonComponent>
                        )}
                    </div>
                    <div className="header2">
                        <h1
                        // style={{ color: "white", marginLeft: "300px", fontSize: '60px' }}
                        ><span className="lines">{TotalData.LINENAME || props.selLine}</span> &nbsp; LINE EFFICIENCY REPORT</h1>
                    </div>
                    <div className="header1">
                        {!props.flag && (
                            <ButtonComponent iconCss="e-icons e-changes-previous" onClick={OnExitClickHandler}
                                style={{ width: "160px", marginTop: "30px", fontSize: '30px' }}
                            >Exit</ButtonComponent>
                        )}
                    </div>
                </div>
                <div className="Selectionlable">
                    <div className="hrday">
                        <h1>
                            TARGET / HR : {TotalData.TARGPRHR || '0'}
                        </h1>
                        <h1>
                            TARGET / DAY : {TotalData.TARGPRDAY || '0'}
                        </h1>
                        <h1 style={{ color: "yellow", fontSize: '55px', fontWeight: 'bold' }}>
                            {TotalData.CURHR || 'HR'} : {TotalData.CURHROP || '0'}
                        </h1>
                    </div>
                    <div className="endsam" style={{ fontSize: '25px' }}>
                        {/* <h1 style={{color: "yellow", fontSize: '50px'}}>
                            {totalData[0]?.CURHR || 'HR'} : {totalData[0]?.CURHROP || '0'}                            
                        </h1> */}
                        <h1>
                            &nbsp;Last OP : {TotalData.LASTHROP || '0'}
                        </h1>
                        <h1>
                            Last HR - η : <span style={{ color: TotalData.CURHREFF > 0 ? 'rgb(248, 126, 4)' : 'white' }}>
                                {TotalData.LASTHREFF || '0'} % </span>
                        </h1>
                        <h1 style={{ color: 'white' }}>
                            Current HR - η : <span style={{ color: TotalData.CURHREFF > 0 ? 'rgb(248, 126, 4)' : 'white' }}>
                                {TotalData.CURHREFF || '0'} %
                            </span>
                        </h1>
                    </div>
                    <div className="samstyle" style={{ color: "yellow", fontSize: '25px', fontWeight: 'bold' }}>
                        {/* <h1>
                            &nbsp;Last OP : {totalData[0]?.LASTHROP || '0'}
                        </h1>
                        <h1>
                            Last HR - η : <span style={{ color: totalData[0]?.CURHREFF > 0 ? 'rgb(248, 126, 4)' : 'white' }}>
                            {totalData[0]?.LASTHREFF || '0'} % </span>
                        </h1> */}

                        {/* <div className="HeaderFirst" style={{ color: "yellow", fontSize: '60px', fontWeight: 'bold'}}> */}
                        <h1>Style : {TotalData.STYLENO || '0'}</h1>
                        <h1>Total OP :  {TotalData.TOTOP || '0'}</h1>
                        <h1 style={{ marginBottom: '20px' }}>Total HR-η : {TotalData.TOTEFF || '0'}%</h1>
                        {/* </div> */}
                    </div>
                </div>
                <div className="Header" style={{ marginBottom: '70px' }}>
                    <div style={{ display: 'flex', paddingBottom: 0, marginBottom: '100px' }}>
                        <div className="Effhrday">
                            {/* <div className="HeaderSecond" style={{ fontSize: '30px' }}>
                                <h1>Last HR - η &nbsp; {totalData[0]?.LASTHREFF || '0'} %</h1>
                                <h1>Current HR - η &nbsp; {totalData[0]?.CURHREFF || '0'} %</h1>
                            </div> */}
                            {/* <div className="HeaderFirst" style={{color: "yellow", fontSize: '50px'}}>
                                <div style={{ display: "flex", height:"325px", flexDirection: "row", justifyContent: 'space-between' }}>
                                    <h1>{totalData[0]?.MHR || 'HR'}: {totalData[0]?.CTARGPRHOUR || '0'}</h1>
                                    <h1>&nbsp;&nbsp;TOT: {totalData[0]?.TOTOP || '0'}</h1>
                                </div>
                                <h1 style={{ margin: '50px' }}>η: {totalData[0]?.TOTEFF || '0'} %</h1>
                            </div> */}
                            {/* <div className="HeaderFirst" style={{ color: "yellow", fontSize: '60px', fontWeight: 'bold', 
                                }}>
                                <p>Style : {totalData[0]?.TOTOP || '0'}</p>
                                <p>Total OP :  {totalData[0]?.TOTOP || '0'}</p>
                                <p style={{ marginBottom: '20px' }}>Total HR-η : {totalData[0]?.TOTEFF || '0'}%</p>
                            </div> */}
                        </div>
                        <div className="chatdata">
                            {/* <div className="HeaderThird">
                                <h1>Checking Target / HR &nbsp; {totalData[0]?.CTARGPRHOUR || '0'}</h1>
                                <h1>Checking Target / Day &nbsp; {totalData[0]?.CTARGPRDAY || '0'}</h1>
                            </div> */}
                            <div>
                                <ChartComponent id='charts'
                                    width="850"
                                    height="400"
                                    style={{ marginTop: "50px" }}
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
                                                dataLabel: { visible: true, position: "Auto", font: { color: "white", size: "40" } }
                                                // border: { width: 2, color: 'white' },
                                            }}
                                        />
                                    </SeriesCollectionDirective>
                                </ChartComponent>
                            </div>
                            <div className="gridLines" style={{ marginLeft: '300px', marginTop: '50px' }}>
                                <GridComponent dataSource={hoursData} width="500" height="auto" gridLines="Both">
                                    <ColumnsDirective>
                                        <ColumnDirective field="Field" headerText="HOURS" textAlign="Center" width="150" />
                                        <ColumnDirective field="Value" headerText="RECORD" textAlign="Center" width="150" />
                                    </ColumnsDirective>
                                </GridComponent>
                            </div>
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
                visible={dialogVissible}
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