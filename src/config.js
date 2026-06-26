const fs = require('fs');
const dbConfig = require("./dbconfig.js");


var g_QueryList = {
  loginDetails:"",
  companyList: "",
  prodUnit: "",
  floorList: "",
  lineList: "",
  lineShiftList: "",
  shiftList: "",
  tvLineDisp: "",
  tvDownTime: "",
  floorDetails: "",  
  factoryDetails: "",
  lineWiseDetails: "",
  operationDetails:"",
  operatorDetails:"",
  mobilityDetails:"",
  wbprodstatus:"",
  lineProdChart: "",
  downTimeLineChartMon: "",
  downTimePieChartMon: "",
  operDownTimePieChart: "",
  downTimeChartOperatorList: "",
  downTimeChartOperatorEff: "",
  MachType: "",
  machDownTime: "",
  lineWiseQry: "",
  lineWisePieQry: "",
  MachDownTimeDetails:"",
  MachDownTimeMonDetails1:"",
  MachDownTimeMonDetails2:"",
  ProcessWiseDetails1:"",
  ProcessWiseDetails2:"",
  lineListline:"",
  lineEffRepDetails:"",
  portNumber: 5025
};

async function readQueryConfig() {
  fs.readFile("./Query.txt", "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }

    const Db_Config_Str = data;
    const First_SplitString = Db_Config_Str.split("|||");
    // console.log(First_SplitString[0]);
    // console.log(First_SplitString[1]);

    const Db_Config_Login_Credentials_Str = First_SplitString[0];
    const query_Str = First_SplitString[1];

    //Db Config Login Credentials
    const LoginString = Db_Config_Login_Credentials_Str.split(";");   //Second split
    // console.log(LoginString[0]);
    // console.log(LoginString[1]);
    // console.log(LoginString[2]);
    // console.log(LoginString[3]);

    dbConfig.user = LoginString[0];
    dbConfig.password = LoginString[1];
    dbConfig.connectString = LoginString[2];
    //dbconfig.externalAuth = LoginString[3];
    g_QueryList.portNumber = LoginString[4];

    const queryList = query_Str.split(";");

    let qryIndex = 1;
    const loginDetails = qryIndex;

    qryIndex = qryIndex + 2;
    const companyList = qryIndex;

    qryIndex = qryIndex + 2;
    const prodUnit = qryIndex;

    qryIndex = qryIndex + 2;
    const floorList = qryIndex;

    qryIndex = qryIndex + 2;
    const lineList = qryIndex;

    qryIndex = qryIndex + 2;
    const lineShiftList = qryIndex;

    qryIndex = qryIndex + 2;
    const shiftList = qryIndex;

    qryIndex = qryIndex + 2;
    const tvLineDisp = qryIndex;

    qryIndex = qryIndex + 2;
    const tvDownTime = qryIndex;

    qryIndex = qryIndex + 2;
    const factoryDetails = qryIndex;

    qryIndex = qryIndex + 2;
    const floorDetails = qryIndex;

    qryIndex = qryIndex + 2;
    const lineWiseDetails = qryIndex;

    qryIndex = qryIndex + 2;
    const operationDetails = qryIndex;

    qryIndex = qryIndex + 2;
    const operatorDetails = qryIndex;

    qryIndex = qryIndex + 2;
    const mobilityDetails = qryIndex;

    qryIndex = qryIndex + 2;
    const wbprodstatus = qryIndex;

    qryIndex = qryIndex + 2;
    const lineListline = qryIndex;

    qryIndex = qryIndex + 2;
    const lineEffRepDetails = qryIndex;

    const lineWiseQry = 1;
    const lineWisePieQry = 2;

    g_QueryList.loginDetails = queryList[loginDetails]
    g_QueryList.companyList = queryList[companyList];
    g_QueryList.prodUnit = queryList[prodUnit];
    g_QueryList.floorList = queryList[floorList];
    g_QueryList.lineList = queryList[lineList];
    g_QueryList.lineShiftList = queryList[lineShiftList];
    g_QueryList.shiftList = queryList[shiftList];
    g_QueryList.tvLineDisp = queryList[tvLineDisp];    
    g_QueryList.tvDownTime = queryList[tvDownTime];   
    g_QueryList.factoryDetails = queryList[factoryDetails];
    g_QueryList.floorDetails = queryList[floorDetails];
    g_QueryList.lineWiseDetails = queryList[lineWiseDetails];
    g_QueryList.operationDetails = queryList[operationDetails];
    g_QueryList.operatorDetails = queryList[operatorDetails];
    g_QueryList.mobilityDetails = queryList[mobilityDetails];
    g_QueryList.wbprodstatus = queryList[wbprodstatus];
    g_QueryList.lineListline = queryList[lineListline];
    g_QueryList.lineEffRepDetails = queryList[lineEffRepDetails]

    fs.readFile("./Query1.txt", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }

      const queryList = data.split(";");

      let qryIndex = 1;
      const lineProdChart = qryIndex ;

      qryIndex = qryIndex + 2;
      const downTimeChartOperatorList = qryIndex;

      qryIndex = qryIndex + 2;
      const downTimeChartOperatorEff = qryIndex;

      qryIndex = qryIndex + 2;
      const downTimeLineChartMon = qryIndex;

      qryIndex = qryIndex + 2;
      const downTimePieChartMon = qryIndex;

      qryIndex = qryIndex + 2;
      const operDownTimePieChart = qryIndex;

      qryIndex = qryIndex + 2;
      const MachType = qryIndex;

      qryIndex = qryIndex + 2;
      const machDownTime = qryIndex;

      qryIndex = qryIndex + 2;
      const MachDownTimeDetails= qryIndex;

      qryIndex = qryIndex + 2;
      const MachDownTimeMonDetails1= qryIndex;

      qryIndex = qryIndex + 2;
      const MachDownTimeMonDetails2= qryIndex;

      qryIndex = qryIndex + 2;
      const ProcessWiseDetails1 = qryIndex;

      qryIndex = qryIndex + 2;
      const ProcessWiseDetails2 = qryIndex;

      g_QueryList.lineProdChart = queryList[lineProdChart];
      g_QueryList.downTimeChartOperatorList = queryList[downTimeChartOperatorList];
      g_QueryList.downTimeChartOperatorEff = queryList[downTimeChartOperatorEff];
      g_QueryList.downTimeLineChartMon = queryList[downTimeLineChartMon];
      g_QueryList.downTimePieChartMon = queryList[downTimePieChartMon];
      g_QueryList.operDownTimePieChart = queryList[operDownTimePieChart];
      g_QueryList.MachType = queryList[MachType];
      g_QueryList.machDownTime = queryList[machDownTime];
      g_QueryList.MachDownTimeDetails =queryList[MachDownTimeDetails];
      g_QueryList.MachDownTimeMonDetails1 = queryList[MachDownTimeMonDetails1];
      g_QueryList.MachDownTimeMonDetails2 = queryList[MachDownTimeMonDetails2];
      g_QueryList.ProcessWiseDetails1 = queryList[ProcessWiseDetails1];
      g_QueryList.ProcessWiseDetails2 = queryList[ProcessWiseDetails2];
    });
  });
}

module.exports = {
  readQueryConfig,
  g_QueryList
};