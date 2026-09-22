const {verifyAccessToken} = require('./auth');
const {loadCallerContext} = require('./caller_context');
const {withClient} = require('./db');
const {ApiError} = require('./errors');
const {createTimetableService} = require('../../../functions/timetable');
const service = createTimetableService(ApiError);
function timetableRoutes(app) {
  const route = (method,path,action) => app[method](path,verifyAccessToken,async(req,res,next) => {
    try {res.json(await withClient(async(client) => {
      const caller = await loadCallerContext(client,req.auth);
      if (!caller) throw new ApiError('permission-denied','Active school user required.');
      return action(client,caller,req);
    }));} catch(e) {next(e);}
  });
  route('get','/api/timetable/workspace',(c,u,r) => service.workspace(c,u,r.query));
  route('post','/api/timetable/rooms',(c,u,r) => service.createRoom(c,u,r.body));
  route('post','/api/timetable/versions',(c,u,r) => service.createVersion(c,u,r.body));
  route('post','/api/timetable/versions/:id/publish',(c,u,r) => service.publish(c,u,r.params.id));
}
module.exports = {timetableRoutes};
