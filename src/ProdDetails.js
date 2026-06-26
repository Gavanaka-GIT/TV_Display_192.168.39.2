const oracledb = require("oracledb");
const dbConfig = require("./dbconfig.js");
const moment = require("moment");
const config = require("./config.js");

async function GetFactoryDetails(stDate, endDate, unit, shift, company) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  // console.log("==>",stDt, endDt,unit, shift, company);
  
  try {
    connection = await oracledb.getConnection(dbConfig);    
    sql = config.g_QueryList.factoryDetails ; 
    // console.log("sql===>",sql,"<===sql");  

    binds = {
      SDATE : stDt, 
      ENDDATE : endDt, 
      UNIT : unit, 
      SHIFT : shift, 
      COMPANY : company
    };

    // console.log("binds ==> ",binds)

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetFactoryDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetFactoryDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetReportLineDetails(stDate, endDate, unit, floorName, companyId, shift, userName) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");

  // console.log("==>",stDt, endDt,unit, shift, companyId,floorName);
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.floorDetails ; 
    // console.log("sql===22",sql);  

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      SHIFT : shift
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetReportLineDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetReportLineDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetOperatorDetails(stDate, endDate, unit, floorName, companyId, line, shift) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  // console.log("==>",stDt,endDt,unit, floorName, companyId, line, shift)
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.lineWiseDetails ;    
    // console.log("sql==33",sql); 

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetOperatorDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetOperatorDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetLineProdMontDetails(stDate, endDate, unit, floorName, companyId, line, shift, rptTyp) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.lineProdChart ;
    // console.log("sql===>",sql)
    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift, 
      RPTTYP : rptTyp
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetLineProdMontDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetLineProdMontDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetMachDownTimeDetails(stDate, endDate, unit, floorName, companyId, line, shift, rptTyp) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.MachDownTimeDetails
    // console.log("sql==>22",sql)  

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result.rows);
  } catch (err) {
    console.log("GetMachDownTimeDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetMachDownTimeDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetMachDownTimeMonDetails(stDate, endDate, unit, floorName, companyId, line, mon, shift) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  let monDetails = [];
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.MachDownTimeMonDetails1    
    // console.log("sql===>1",sql)

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT  : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      MON : mon, 
      SHIFT : shift
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    monDetails = result.rows;

    sql = config.g_QueryList.MachDownTimeMonDetails2
    // console.log("sql===>2",sql)
    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT  : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      MON : mon, 
      SHIFT : shift
    };
    result = await connection.execute(sql, binds, options);
    // console.log(result.rows);
  } catch (err) {
    console.log("GetMachDownTimeMonDetails1: " + err.message);
    result.rows = [];
    return ({ message: "Error", monDetails: [], dayDetails: [] });
  } finally {
    if (connection) {
      try {
        await connection.close();
        return ({ message: "Success", monDetails: monDetails, dayDetails: result.rows });
      } catch (err) {
        console.log("GetMachDownTimeMonDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetOperLineDownTimeDetailsTV(stDate, endDate, unit, floorName, companyId, line, shift, modeDetail) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");

  // console.log("line..",modeDetail,stDate, endDate, unit, floorName, companyId, line, shift)
  // if (line.toString().trim() !== "NULL") {
  //   line = "'" + line + "'";
  // }else{
  //   line=''
  // }
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.operDownTimePieChart  ;
    // console.log("sql===>13",sql)

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift, 
      MODEDETAILS : modeDetail
    };

    // console.log(sql);
    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result.rows);
  } catch (err) {
    console.log("GetOperLineDownTimeDetails1: " + err.message);
    result.rows = [];
    return ({ message: "Error", empDetails: [] });
  } finally {
    if (connection) {
      try {
        await connection.close();
        return ({ message: "Success", empDetails: result.rows });
      } catch (err) {
        console.log("GetOperLineDownTimeDetails2: " + err.message);
        result.rows = [];
        return ({ message: "Error", empDetails: [] });
      }
    }
  }
}

async function GetOperLineDownTimeDetails(stDate, endDate, unit, floorName, companyId, line, shift, modeDetail) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");

  // console.log("line..",modeDetail,stDate, endDate, unit, floorName, companyId, line, shift)
  if (line.toString().trim() !== "NULL") {
    line = "'" + line + "'";
  }else{
    line=''
  }
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.operDownTimePieChart ;
    // console.log("sql===>12",sql)

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift, 
      MODEDETAILS : modeDetail
    };

    // console.log(sql);
    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result.rows);
  } catch (err) {
    console.log("GetOperLineDownTimeDetails1: " + err.message);
    result.rows = [];
    return ({ message: "Error", empDetails: [] });
  } finally {
    if (connection) {
      try {
        await connection.close();
        return ({ message: "Success", empDetails: result.rows });
      } catch (err) {
        console.log("GetOperLineDownTimeDetails2: " + err.message);
        result.rows = [];
        return ({ message: "Error", empDetails: [] });
      }
    }
  }
}

async function GetLinedownTimeMonDetails(stDate, endDate, unit, floorName, companyId, line, shift) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  let lineDetails = [];
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.downTimeLineChartMon ;
    // console.log("sql==>1",sql)

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      SHIFT : shift
    };
    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    lineDetails = result.rows;    

    sql = config.g_QueryList.downTimePieChartMon ;
    // console.log("sql===>2",sql)    
    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      LINE : line,
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      SHIFT : shift
    };
    result = await connection.execute(sql, binds, options);
    // console.log(result.rows);
  } catch (err) {
    console.log("GetLinedownTimeMonDetails1: " + err.message);
    result.rows = [];
    return ({ message: "Error", lineDetails: [], lineSplitDetails: [] });
  } finally {
    if (connection) {
      try {
        await connection.close();
        return ({ message: "Success", lineDetails: lineDetails, lineSplitDetails: result.rows });
      } catch (err) {
        console.log("GetLinedownTimeMonDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetMachTyptDownTimeDetails(stDate, endDate, unit, floorName, companyId, line, shift, rptTyp) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.MachType ;
    // console.log("sql===>",sql);
    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetMachTyptDownTimeDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetMachTyptDownTimeDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetMachTypetDownTimeDetails(stDate, endDate, unit, floorName, companyId, line, shift, machType) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.machDownTime ;    
    // console.log("sql==>",sql);

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift, 
      MACHTYPE : machType
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetMachTypetDownTimeDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetMachTypetDownTimeDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetOperatorDowntimeDetails(stDate, endDate, unit, floorName, companyId, line, shift) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.downTimeChartOperatorList ;
    // console.log("sql===3>",sql);

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT :shift
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetOperatorDowntimeDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetOperatorDowntimeDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetOperatorEffDetails(stDate, endDate, unit, floorName, companyId, line, shift) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.downTimeChartOperatorEff ;
    // console.log("sql==>4",sql);

    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetOperatorEffDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetOperatorEffDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetProcessWiseDetails(stDate, endDate, unit, floorName, companyId, line, shift) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");
  let operationList = []
  let operatorList = []
  let operOprtorList = [];
  try {
    connection = await oracledb.getConnection(dbConfig);

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    
    sql = config.g_QueryList.ProcessWiseDetails1 ;
    // console.log("sql==>6",sql);
    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift
    };

    result = await connection.execute(sql, binds, options);

    operationList = result.rows;
    
    sql = config.g_QueryList.ProcessWiseDetails2 ;
    // console.log("=====>8",sql);
    binds = {
      STDT : stDt, 
      ENDDT : endDt, 
      UNIT : unit, 
      FLOORNAME : floorName, 
      COMPANYID : companyId, 
      LINE : line, 
      SHIFT : shift
    };

    result = await connection.execute(sql, binds, options);

    operatorList = result.rows;

    //Get Unique Operation Names
    //let operationNames = [...new Set(operationList.map((x) => x.GRP))];

    let treeGridId = 0;
    let treeGridLineId = 0;
    for (let loop = 0; loop < operationList.length; loop++) {
      operationList[loop].ID = treeGridId;
      operOprtorList.push(operationList[loop]);

      //operOprtorList[loop].OID = loop;

      let tempOperatorList = operatorList.filter(item => item.GRP === operationList[loop].GRP);
      treeGridLineId = treeGridId;
      tempOperatorList.map((item) => {
        item.ID = ++treeGridLineId;
        item.OID = treeGridId;
        item.OPID = operationList[loop].OPID;
        item.OPERATION = item.OPRTORNAME;
      });
      operOprtorList = [...operOprtorList, ...tempOperatorList];
      treeGridId = ++treeGridLineId;
    }
    // console.log(result);
  } catch (err) {
    console.log("GetProcessWiseDetails1: " + err.message);
    return { message: "Error", details: operOprtorList };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: operOprtorList };
      } catch (err) {
        console.log("GetProcessWiseDetails2: " + err.message);
        return { message: "Error", details: operOprtorList };
      }
    }
  }
}

async function GetTVDownTimeDetails(devNo, hr, selDate, selLine) {
  let connection;
  let sql, binds, options, result;
  let prodDate = moment(+selDate).format("DD/MM/YYYY");  
  
  // console.log("log==",devNo, hr, selDate, selLine)
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.tvDownTime ;
    // console.log("sql==>5", sql ,"sql==>5");

    binds = {
      DEVNO : devNo, 
      HR : hr, 
      PRODDATE : prodDate, 
      SELLINE : selLine
    };

    // For a complete list of options see the documentation.
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };

    result = await connection.execute(sql, binds, options);
    // console.log(result);
  } catch (err) {
    console.log("GetLineDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetLineDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

module.exports = {
  GetFactoryDetails, GetReportLineDetails, GetOperatorDetails, GetTVDownTimeDetails, GetLineProdMontDetails,
  GetMachDownTimeDetails, GetMachTyptDownTimeDetails, GetMachDownTimeMonDetails, GetLinedownTimeMonDetails,
  GetOperatorDowntimeDetails, GetOperatorEffDetails, GetProcessWiseDetails, GetOperLineDownTimeDetails, GetMachTypetDownTimeDetails, GetOperLineDownTimeDetailsTV
};