const express = require('express')
const path = require('path')
const {open} = require('sqlite')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const sqlite3 = require('sqlite3')
const app = express()

app.use(express.json())
const dbPath = path.join(__dirname, 'covid19IndiaPortal.db')

let db = null

const initialzeDbAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })
    app.listen(3000, () => {
      console.log('Server Running at http://localhost:3000/')
    })
  } catch (e) {
    console.log(`DB Error: ${e.message}`)
    process.exit(1)
  }
}
initialzeDbAndServer()

const convertDBToResponseObject1 = dbObj => {
  return {
    stateId: dbObj.state_id,
    stateName: dbObj.state_name,
    population: dbObj.population,
  }
}

const convertDBToResponseObject2 = obj => {
  return {
    districtId: obj.district_id,
    districtName: obj.district_name,
    stateId: obj.state_id,
    cases: obj.cases,
    cured: obj.cured,
    active: obj.active,
    deaths: obj.deaths,
  }
}

const logger = (request, response, next) => {
  let jwtToken
  const authHeader = request.headers['authorization']
  if (authHeader !== undefined) {
    jwtToken = authHeader.split(' ')[1]
  }
  if (authHeader === undefined) {
    response.status(401)
    response.send('Invalid JWT Token')
  } else {
    jwt.verify(jwtToken, 'MY_SECRET_TOKEN', async (error, payload) => {
      if (error) {
        response.status(401)
        response.send('Invalid JWT Token')
      } else {
        next()
      }
    })
  }
}

//API to login
app.post('/login', async (request, response) => {
  const {username, password} = request.body
  const selectUserQuery = `SELECT * FROM user WHERE username = '${username}'`
  const dbUser = await db.get(selectUserQuery)
  if (dbUser === undefined) {
    response.status(400)
    response.send('Invalid user')
  } else {
    const isPasswordMatched = await bcrypt.compare(password, dbUser.password)
    if (isPasswordMatched === true) {
      const payload = {
        username: username,
      }
      const jwtToken = jwt.sign(payload, 'MY_SECRET_TOKEN')
      response.send({jwtToken})
    } else {
      response.status(400)
      response.send('Invalid password')
    }
  }
})

//API get all states
app.get('/states/', logger, async (request, response) => {
  const getStateQuery = `
    SELECT * FROM state;
   `
  const statesArray = await db.all(getStateQuery)
  response.send(
    statesArray.map(eachState => convertDBToResponseObject1(eachState)),
  )
})

//API to get state
app.get('/states/:stateId/', logger, async (request, response) => {
  const {stateId} = request.params
  const getStateIdQuery = `
  SELECT * FROM state
  WHERE state_id = ${stateId}; 
  `
  const stateIdArray = await db.get(getStateIdQuery)
  response.send(convertDBToResponseObject1(stateIdArray))
})

//API to post districts
app.post('/districts/', logger, async (request, response) => {
  const districtsDetails = request.body
  const {districtName, stateId, cases, cured, active, deaths} = districtsDetails
  const addDistrictQuery = `
   INSERT INTO district(district_name,state_id,cases,cured,active,deaths)
   VALUES ('${districtName}',${stateId},${cases},${cured},${active},${deaths});
  `
  await db.run(addDistrictQuery)
  response.send('District Successfully Added')
})

//API to get district
app.get('/districts/:districtId/', logger, async (request, response) => {
  const {districtId} = request.params
  const getDistrictIdQuery = `
  SELECT * FROM district WHERE district_id = ${districtId}
 ; 
  `
  const districtIdArray = await db.get(getDistrictIdQuery)
  response.send(convertDBToResponseObject2(districtIdArray))
})

//API to delete districts
app.delete('/districts/:districtId/', logger, async (request, response) => {
  const {districtId} = request.params
  const deleteDistrictQuery = `
   DELETE FROM district WHERE district_id = ${districtId};
  `
  await db.run(deleteDistrictQuery)
  response.send('District Removed')
})

//API to update district
app.put('/districts/:districtId/', logger, async (request, response) => {
  const {districtId} = request.params
  const districtsDetails = request.body
  const {districtName, stateId, cases, cured, active, deaths} = districtsDetails
  const updateDistrictQuery = `
   UPDATE
    district
   SET district_name ='${districtName}',
    state_id=${stateId},
   cases=${cases},
  cured= ${cured},
  active = ${active},
  deaths = ${deaths} WHERE district_id = ${districtId} ;
  `
  await db.run(updateDistrictQuery)
  response.send('District Details Updated')
})

//API to get state
app.get('/states/:stateId/stats/', logger, async (request, response) => {
  const {stateId} = request.params
  const getStateStatsQuery = `
  SELECT 
     SUM(cases),
     SUM(cured),
     SUM(active),
     SUM(deaths)
   FROM district
  WHERE state_id = ${stateId}; 
  `
  const stats = await db.get(getStateStatsQuery)
  console.log(stats)
  if (stats === undefined) {
    response.status(400)
    response.send('No statistics found for the given state ID')
  } else {
    response.send({
      totalCases: stats['SUM(cases)'],
      totalCured: stats['SUM(cured)'],
      totalActive: stats['SUM(active)'],
      totalDeaths: stats['SUM(deaths)'],
    })
  }
})

//API to get district
app.get(
  '/districts/:districtId/details/',
  logger,
  async (request, response) => {
    const {districtId} = request.params
    const getDistrictIdQuery = `
    select state_id from district
    where district_id = ${districtId};
    `
    const getDistrictIdQueryResponse = await db.get(getDistrictIdQuery)
    const getStateNameQuery = `
    select state_name as stateName from state
    where state_id = ${getDistrictIdQueryResponse.state_id};
    `
    const getStateNameQueryResponse = await db.get(getStateNameQuery)
    response.send(getStateNameQueryResponse)
  },
)

module.exports = app
