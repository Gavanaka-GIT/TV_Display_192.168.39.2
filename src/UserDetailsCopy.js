const oracledb = require("oracledb");
const dbConfig = require("./dbconfig.js");

async function GetUserDetails(userId) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);

    sql = `SELECT C.UNITNAME, D.PASSWORD FROM USERLOC A, USEREXP B, UNITLOCMAS C, AXUSERS D WHERE B.USERLOCID = A.USERLOCID AND B.UNIT = C.UNITLOCMASID 
    AND B.TVREP = 'YES' AND A.USERID = '` + userId + `' AND D.USERNAME = A.USERID`;

    binds = {};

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
    return result.rows;
  } finally {
    if (connection) {
      try {
        await connection.close();
        return result.rows;
      } catch (err) {
        console.log("GetUserDetails2: " + err.message);
        result.rows = [];
        return result.rows;
      }
    }
  }
}

async function GetCompanyDetails(userId) {
  let connection;
  let sql, binds, options, result;
  try {
    connection = await oracledb.getConnection(dbConfig);

    sql = `SELECT C.COMPANYID FROM USERLOC A, USEREXP B, EXPORTMAS C WHERE A.USERLOCID = B.USERLOCID AND TVREP = 'YES' AND B.COMPANY = C.EXPORTMASID AND 
    A.USERID= '` + userId + `'`;

    binds = {};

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
    return result.rows;
  } finally {
    if (connection) {
      try {
        await connection.close();
        return result.rows;
      } catch (err) {
        console.log("GetCompanyDetails2: " + err.message);
        result.rows = [];
        return result.rows;
      }
    }
  }
}

async function GetProdUnitDetails(userId, companyId) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);

    sql = `SELECT C.UNITNAME FROM USERLOC A, USEREXP B, UNITLOCMAS C, EXPORTMAS D WHERE A.USERLOCID = B.USERLOCID AND TVREP = 'YES' AND B.UNIT = C.UNITLOCMASID 
    AND A.USERID = '` + userId + `' AND B.COMPANY = D.EXPORTMASID AND D.COMPANYID = '` + companyId + `'`;

    binds = {};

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
    return result.rows;
  } finally {
    if (connection) {
      try {
        await connection.close();
        return result.rows;
      } catch (err) {
        console.log("GetProdUnitDetails2: " + err.message);
        result.rows = [];
        return result.rows;
      }
    }
  }
}

async function GetLineDetails(prodUnit, floor) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);

    sql = `SELECT A.SHORTNAME LINE FROM PARTYMAS A, UNITLOCMAS B WHERE A.UNITNAME=B.UNITLOCMASID AND B.UNITNAME='` + prodUnit + `' AND A.SLINE = 'T' AND A.FLOOR = '` +
      floor + `'`;

    binds = {};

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
    return result.rows;
  } finally {
    if (connection) {
      try {
        await connection.close();
        return result.rows;
      } catch (err) {
        console.log("GetLineDetails2: " + err.message);
        result.rows = [];
        return result.rows;
      }
    }
  }
}

async function GetFloorDetails(prodUnit) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);

    sql = `SELECT DISTINCT FLOOR FROM PARTYMAS A, UNITLOCMAS B WHERE A.UNITNAME = B.UNITLOCMASID AND FLOOR IS NOT NULL AND B.UNITNAME = '` + prodUnit + `' AND A.SLINE='T'`;

    binds = {};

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
    return result.rows;
  } finally {
    if (connection) {
      try {
        await connection.close();
        return result.rows;
      } catch (err) {
        console.log("GetLineDetails2: " + err.message);
        result.rows = [];
        return result.rows;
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
      sql = `SELECT B.SHIFT FROM SEWSHIFTMAS A,SEWSHIFTDET B,UNITLOCMAS C,PARTYMAS D 
      WHERE A.SEWSHIFTMASID=B.SEWSHIFTMASID  AND A.UNITNAME=C.UNITLOCMASID AND A.LINENAME=D.PARTYMASID AND D.SHORTNAME='`+ line + `' GROUP BY B.SHIFT`;
    } else {
      sql = `SELECT B.SHIFT FROM SEWSHIFTMAS A,SEWSHIFTDET B,UNITLOCMAS C 
      WHERE A.SEWSHIFTMASID=B.SEWSHIFTMASID AND A.UNITNAME=C.UNITLOCMASID AND C.UNITNAME = '`+ line + `' GROUP BY B.SHIFT`;
    }

    binds = {};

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
    return result.rows;
  } finally {
    if (connection) {
      try {
        await connection.close();
        return result.rows;
      } catch (err) {
        console.log("GetShiftDetails2: " + err.message);
        result.rows = [];
        return result.rows;
      }
    }
  }
}

async function GetLineProdStatus(prodUnit, line, shift) {
  let connection;
  let sql, binds, options, result;

  try {
    connection = await oracledb.getConnection(dbConfig);

    sql = `SELECT PRODDATE,DEVICENO,OPRTORNAME,IDCARDNO,PARTY,UNITNAME,SHIFT,PARTY SHORTNAME,OPERATION,DSAM,TARGGAT100,MAX(OPTORARGET) OPTORARGET,SUM(H1) H1,
    SUM(H2) H2,SUM(H3) H3,SUM(H4) H4,SUM(H5) H5,SUM(H6) H6,SUM(H7) H7,SUM(H8) H8,SUM(H9) H9,SUM(H10) H10,SUM(H11) H11,SUM(H12) H12,
    SUM(NVL(H1,0)+NVL(H2,0)+NVL(H3,0)+NVL(H4,0)+NVL(H5,0)+NVL(H6,0)+NVL(H7,0)+NVL(H8,0)+NVL(H9,0)+NVL(H10,0)+NVL(H11,0)+NVL(H12,0)) TOTAL,
    ROUND((SUM(NVL(H1,0)+NVL(H2,0)+NVL(H3,0)+NVL(H4,0)+NVL(H5,0)+NVL(H6,0)+NVL(H7,0)+NVL(H8,0)+NVL(H9,0)+NVL(H10,0)+NVL(H11,0)+NVL(H12,0))/(SUM(CURTAR)))*100,2) EFF,SEATNO
    FROM RAWDATA_CUR_DATE_TABLE WHERE IDCARDNO IS NOT NULL  AND UNITNAME='` + prodUnit + `' AND PARTY='` + line + `'
    GROUP BY DEVICENO,PARTY,SHIFT,OPERATION,TARGGAT100,DSAM,UNITNAME,SEATNO,FLOOR,PRODDATE,IDCARDNO,OPRTORNAME
    UNION
    SELECT PRODDATE,NULL DEVICENO,NULL OPRTORNAME,NULL IDCARDNO,PARTY,UNITNAME,SHIFT,PARTY SHORTNAME,'Hourly line Efficiency %' OPERATION,NULL DSAM,
    NULL TARGGAT100,NULL OPTORARGET,ROUND((SUM(H1)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H1,ROUND((SUM(H2)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H2,
    ROUND((SUM(H3)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H3,ROUND((SUM(H4)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H4,ROUND((SUM(H5)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H5,
    ROUND((SUM(H6)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H6,ROUND((SUM(H7)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H7,ROUND((SUM(H8)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H8,
    ROUND((SUM(H9)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H9,ROUND((SUM(H10)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H10,
    ROUND((SUM(H11)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H11,ROUND((SUM(H12)*AVG(DSAM))/(ENDLINEOPCNT*60)*100,2) H12,NULL TOTAL,NULL EFF,999 SEATNO 
    FROM RAWDATA_CUR_DATE_TABLE WHERE IDCARDNO IS NOT NULL AND ENDLINEOP='T' AND UNITNAME='` + prodUnit + `' AND PARTY='` + line + `' 
    GROUP BY PARTY,SHIFT,UNITNAME,FLOOR,PRODDATE,ENDLINEOPCNT ORDER BY PRODDATE,UNITNAME,PARTY,SEATNO`;

    binds = {};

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
    return result.rows;
  } finally {
    if (connection) {
      try {
        await connection.close();
        return result.rows;
      } catch (err) {
        console.log("GetUserDetails2: " + err.message);
        result.rows = [];
        return result.rows;
      }
    }
  }
}

module.exports = {
  GetUserDetails, GetProdUnitDetails, GetLineDetails, GetLineProdStatus, GetShiftDetails, GetCompanyDetails, GetFloorDetails
};