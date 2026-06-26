const oracledb = require("oracledb");
const dbConfig = require("./dbconfig.js");
const config = require("./config.js");
const moment = require("moment");

async function GetUserDetails(userId) {
  let connection;
  let sql, binds, options, result;

  try {

    // console.log("userId==>",userId)
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.loginDetails
    // console.log("sql==>12",sql)

    binds = {
      USERID: userId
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
    console.log("GetUserDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetUserDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetCompanyDetails(userId) {
  let connection;
  let sql, binds, options, result;
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.companyList
    // console.log("sql==>1",sql)
    binds = {
      USERID: userId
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
    console.log("GetCompanyDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetCompanyDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetProdUnitDetails(userId, companyId) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.prodUnit

    binds = {
      USERID: userId,
      COMPANYID: companyId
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
    console.log("GetProdUnitDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetProdUnitDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetFloorDetails(prodUnit) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);

    sql = config.g_QueryList.floorList;
    // + `AND B.UNITNAME = '` + prodUnit + `'`;

    binds = {
      PROUDUNIT: prodUnit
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

async function GetLineDetails(prodUnit, floor) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.lineList

    binds = {
      PROUDUNIT: prodUnit,
      FLOOR: floor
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


async function GetLineDetailsline(prodUnit) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.lineListline

    binds = {
      PROUDUNIT: prodUnit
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

async function GetOperationDetails(stDate, endDate, unit, floorName, line, shift) {
  let connection;
  let sql, binds, options, result;
  // console.log(stDate, endDate);
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");

  // console.log("GetOperationDetails query");
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.operationDetails;
    // console.log("sql===>11",sql);

    binds = {
      STDT: stDt,
      ENDT: endDt,
      UNIT: unit,
      FLOORNAME: floorName,
      LINE: line,
      SHIFT: shift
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
    console.log("GetOperationDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetOperationDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}


async function GetOperatorDetails(stDate, endDate, unit, floorName, line, shift, operation) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD/MM/YYYY");
  let endDt = moment(+endDate).format("DD/MM/YYYY");

  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.operatorDetails
    // console.log("sql==>",sql);    

    binds = {
      STDT: stDt,
      ENDT: endDt,
      UNIT: unit,
      FLOORNAME: floorName,
      LINE: line,
      SHIFT: shift,
      OPERATION: operation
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

async function GetMobilityDetails(stDate, endDate, unit, floorName, line, shift, operation, operator) {
  let connection;
  let sql, binds, options, result;
  let stDt = moment(+stDate).format("DD-MM-YYYY");
  let endDt = moment(+endDate).format("DD-MM-YYYY");

  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.mobilityDetails;
    // console.log(sql);

    binds = {
      STDT: stDt,
      ENDT: endDt,
      UNIT: unit,
      FLOORNAME: floorName,
      LINE: line,
      SHIFT: shift,
      OPERATION: operation,
      OPERATOR: operator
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

async function GetShiftDetails(param, line) {
  let connection;
  let sql, binds, options, result;
  // let line = "BTC1-1";

  try {
    connection = await oracledb.getConnection(dbConfig);
    if (param === "line") {
      sql = config.g_QueryList.lineShiftList;
    } else {
      sql = config.g_QueryList.shiftList;
    }
    // console.log("sql",sql);
    binds = {
      LINE: line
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
    console.log("GetShiftDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetShiftDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetLineProdStatus(prodUnit, line, shift) {
  let connection;
  let sql, binds, options, result;

  // console.log("line==>",prodUnit, line)
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.tvLineDisp;

    // console.log("sql==>11",sql);

    binds = {
      PROUDUNIT: prodUnit,
      LINE: line
    };
    // console.log("binds => ",binds)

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
    console.log("GetUserDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetUserDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetWBProdStatus(company, prodUnit, floor, line, shift) {
  let connection;
  let sql, binds, options, result;
  let stDate = moment().format("DD/MM/YYYY");

  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.wbprodstatus;
    // console.log("sql==>",sql);

    binds = {
      SDATE: stDate,
      COMPANY: company,
      PRODUNIT: prodUnit,
      FLOOR: floor,
      LINE: line,
      SHIFT: shift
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
    console.log("GetUserDetails1: " + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetUserDetails2: " + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

async function GetLineEffRepDataDetails(company, prodUnit, line, shift) {
  let sql, connection, binds, options, result
  try {
    connection = await oracledb.getConnection(dbConfig);
    sql = config.g_QueryList.lineEffRepDetails
    console.log("sql==>",sql,"<==sql")
    binds = {      
      COMPANY: company,
      PRODUNIT: prodUnit,      
      LINE: line,
      SHIFT: shift
    };
    console.log("binds==> ",binds)
    options = {
      outFormat: oracledb.OUT_FORMAT_OBJECT, // query result format
      // extendedMetaData: true,               // get extra metadata
      // prefetchRows:     100,                // internal buffer allocation size for tuning
      // fetchArraySize:   100                 // internal buffer allocation size for tuning
    };
    result = await connection.execute(sql, binds, options);
    // console.log("result123",result)
  } catch (err) {
    console.log("GetLineEffDetails2:" + err.message);
    result.rows = [];
    return { message: "Error", details: result.rows };
  } finally {
    if (connection) {
      try {
        await connection.close();
        return { message: "Success", details: result.rows };
      } catch (err) {
        console.log("GetLineEffDetails2:" + err.message);
        result.rows = [];
        return { message: "Error", details: result.rows };
      }
    }
  }
}

module.exports = {
  GetUserDetails, GetProdUnitDetails, GetLineDetails, GetLineDetailsline, GetLineProdStatus, GetShiftDetails, GetCompanyDetails, GetFloorDetails,
  GetOperationDetails, GetOperatorDetails, GetMobilityDetails, GetWBProdStatus, GetLineEffRepDataDetails
};