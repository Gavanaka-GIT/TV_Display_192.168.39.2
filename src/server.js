const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");
const moment = require("moment");
const userDetails = require("./UserDetails.js");
const prodDetails = require("./ProdDetails.js");
const http = require("http");
const config = require("./config.js");

const app = express();

config.readQueryConfig();

setTimeout((function fun_StartServer() {
  //console.log(config.g_QueryList.lineWisePieQry, config.g_QueryList.lineWiseQry);
  const port = process.env.PORT || config.g_QueryList.portNumber;
  app.listen(port, () => console.log(`Listening on port ${port}`));
}), 100);


// const port = process.env.PORT || 5025;

app.use(express.static(path.join(__dirname + "/build")));

app.all("*", function (req, res, next) {
  if (!req.get("Origin")) return next();

  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "GET,POST");
  res.set("Access-Control-Allow-Headers", "X-Requested-With,Content-Type");

  next();
});

app.use(bodyParser.json({ limit: "500mb" }));
app.use(bodyParser.urlencoded({ limit: "500mb", extended: true }));
app.use(express.json());
app.use(cors());

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname + "/build/index.html"));
});

app.post("/api/checkUserDetails", (req, res) => {
  let userDet = req.body;
  userDetails.GetUserDetails(userDet.userName)
    .then((result) => {
      // console.log(" ===> ",result);
      // console.log(userDet.pwd, userDet.pwd);
      if (result.message === 'Success') {
        if (result.details[0].PASSWORD === userDet.pwd) {
          result.details.map((item) => {
            delete item.PASSWORD
          })
          res.send(JSON.stringify({ result: "success", prodUnit: result.details }));
        } else {
          console.log("Username or password incorrect...")
          res.send(JSON.stringify({ result: "failed" }));
        }
      } else {
        console.log("Username or password incorrect...")
        res.send(JSON.stringify({ result: "failed" }));
      }
    })
    .catch((e) => {
      console.log("api/checkUserDetails: " + e.message);
      res.send(JSON.stringify({ result: "failed" }));
    });
});

app.get("/api/getCompanyList/:userName", async (req, res) => {
  try {
    let result = await userDetails.GetCompanyDetails(req.params.userName);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", prodUnit: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getProdUnitDetails/:userName/:companyId", async (req, res) => {
  try {
    let result = await userDetails.GetProdUnitDetails(req.params.userName, req.params.companyId);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", prodUnit: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getLineDetails/:prodUnit/:floor", async (req, res) => {
  let lines = null;
  try {
    let result = await userDetails.GetLineDetails(req.params.prodUnit, req.params.floor);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", lines: result.details }));
      lines = result;
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getLineDetailsline/:prodUnit", async (req, res) => {
  let lines = null;
  try {
    let result = await userDetails.GetLineDetailsline(req.params.prodUnit);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", lines: result.details }));
      lines = result;
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getOperationDetails/:stDate/:endDate/:prodUnit/:floor/:line/:shift", async (req, res) => {
  // console.log("GetOperationDetails");
  try {
    let result = await userDetails.GetOperationDetails(req.params.stDate, req.params.endDate, req.params.prodUnit, req.params.floor, req.params.line, req.params.shift);
    // console.log(result);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", operations: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getMobOperatorDetails/:stDate/:endDate/:prodUnit/:floor/:line/:shift/:operation", async (req, res) => {
  try {
    let result = await userDetails.GetOperatorDetails(req.params.stDate, req.params.endDate, req.params.prodUnit, req.params.floor, req.params.line, req.params.shift, req.params.operation);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", operators: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getMobilityDetails/:stDate/:endDate/:prodUnit/:floor/:line/:shift/:operation/:operator", async (req, res) => {
  try {
    let result = await userDetails.GetMobilityDetails(req.params.stDate, req.params.endDate, req.params.prodUnit, req.params.floor, req.params.line,
      req.params.shift, req.params.operation, req.params.operator);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", data: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getFloorDetails/:prodUnit", async (req, res) => {
  let lines = null;
  try {
    let result = await userDetails.GetFloorDetails(req.params.prodUnit);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", floors: result.details }));
      lines = result;
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});


app.get("/api/getDownTimeDetails/:devNo/:hr/:selDate/:selLine", async (req, res) => {
  let lines = null;
  try {
    let result = await prodDetails.GetTVDownTimeDetails(req.params.devNo, req.params.hr, req.params.selDate, req.params.selLine);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", downTimeDetails: result.details }));
      lines = result;
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getShiftDetails/:line", async (req, res) => {
  try {
    let result = await userDetails.GetShiftDetails("line", req.params.line);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", shifts: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getLineProdStatus/:prodUnit/:line/:shift", async (req, res) => {
  try {
    let result = await userDetails.GetLineProdStatus(req.params.prodUnit, req.params.line, req.params.shift);
    if (result.message === "Success") {
      result.details.map((item) => {
        item.PRODDATE = +moment(item.PRODDATE).format("x");
      });
      res.send(JSON.stringify({ result: "success", prodStatus: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getWBProdStatus/:company/:prodUnit/:floor/:line/:shift", async (req, res) => {
  try {
    let result = await userDetails.GetWBProdStatus(req.params.company, req.params.prodUnit, req.params.floor, req.params.line, req.params.shift);
    if (result.message === "Success") {
      result.details.map((item) => {
        item.PRODDATE = +moment(item.PRODDATE).format("x");
      });
      res.send(JSON.stringify({ result: "success", prodStatus: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getReportShiftDetails/:prodUnit", async (req, res) => {
  try {
    let result = await userDetails.GetShiftDetails("unit", req.params.prodUnit);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", shifts: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getFactoryDetails/:stDate/:endDate/:unit/:shift/:company", async (req, res) => {
  try {
    let result = await prodDetails.GetFactoryDetails(req.params.stDate, req.params.endDate, req.params.unit, req.params.shift, req.params.company);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", prodStatus: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getReportLineDetails/:stDate/:endDate/:unit/:floorName/:companyId/:shift/:userName", async (req, res) => {
  try {
    let result = await prodDetails.GetReportLineDetails(req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.shift,req.params.userName);
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", prodStatus: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getOperatorDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift", async (req, res) => {
  try {
    let result = await prodDetails.GetOperatorDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift
    );
    if (result.message === "Success") {
      result.details.map((item) => {
        item.PRODDATE = +moment(item.PRODDATE).format("x");
      });
      res.send(JSON.stringify({ result: "success", prodStatus: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getLineProdMontDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift/:rptTyp", async (req, res) => {
  try {
    let result = await prodDetails.GetLineProdMontDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift, req.params.rptTyp
    );
    if (result.message === "Success") {
      result.details.map((item) => {
        item.PRODDATE = +moment(item.PRODDATE).format("x");
      });
      res.send(JSON.stringify({ result: "success", prodStatus: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getMachDownTimeDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift", async (req, res) => {
  try {
    let result = await prodDetails.GetMachDownTimeDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", details: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getProcessWiseDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift", async (req, res) => {
  try {
    let result = await prodDetails.GetProcessWiseDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", details: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getMachDownTimeMonDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:mon/:shift", async (req, res) => {
  try {
    let result = await prodDetails.GetMachDownTimeMonDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.mon, req.params.shift
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", monDetails: result.monDetails, daysDetails: result.dayDetails }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getMachTyptDownTimeDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift", async (req, res) => {
  try {
    let result = await prodDetails.GetMachTyptDownTimeDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", details: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getMachTypetDownTimeDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift/:machType", async (req, res) => {
  try {
    let result = await prodDetails.GetMachTypetDownTimeDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift, req.params.machType
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", details: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getOperatorEffDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift", async (req, res) => {
  try {
    let result = await prodDetails.GetOperatorEffDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", details: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});


app.get("/api/getOperatorDowntimeDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift", async (req, res) => {
  try {
    let result = await prodDetails.GetOperatorDowntimeDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", details: result.details }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getOperLineDownTimeDetailsTV/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift/:modeDetail", async (req, res) => {
  try {
    let result = await prodDetails.GetOperLineDownTimeDetailsTV(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift, req.params.modeDetail
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", empDetails: result.empDetails }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});

app.get("/api/getOperLineDownTimeDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift/:modeDetail", async (req, res) => {
  try {
    let result = await prodDetails.GetOperLineDownTimeDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift, req.params.modeDetail
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", empDetails: result.empDetails }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});


app.get("/api/getLineDownTimeDetails/:stDate/:endDate/:unit/:floorName/:companyId/:line/:shift", async (req, res) => {
  try {
    
    let result = await prodDetails.GetLinedownTimeMonDetails(
      req.params.stDate, req.params.endDate, req.params.unit, req.params.floorName, req.params.companyId, req.params.line, req.params.shift
    );
    if (result.message === "Success") {
      res.send(JSON.stringify({ result: "success", lineDetails: result.lineDetails, lineSplitDetails: result.lineSplitDetails }));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});


app.get("/api/getLineEffRepData/:company/:unit/:line/:shift", async (req, res) => {
  try {    
    let result = await userDetails.GetLineEffRepDataDetails(
      req.params.company, req.params.unit, req.params.line, req.params.shift
    );
    if (result.message === "Success") {
      // console.log("result",result)
      res.send(JSON.stringify({ result: "success",  lineEffDetails: result.details}));
    } else {
      res.send(JSON.stringify({ result: "failed" }));
    }
  } catch (e) {
    res.send(JSON.stringify({ result: "failed" }));
  }
});




// app.listen(port, () => console.log(`Listening on port ${port}`));