import config from "../../config/config.js";
import session from "express-session";
import sessionsService from "../../services/sessions.service.js";

class SqliteStore extends session.Store {

  async get(sid, callback) {
    try {
      const { data: row, error } = await sessionsService.getById(sid);
      
      if (!row) {
        callback(null, null);
        return;
      }

      if (error) {
        callback(error, null);
        return;
      }
      callback(null, row.data);
    } catch (error) {
      callback(error, null);
    }
  }

  async set(sid, session, callback) {
    try {
      await sessionsService.save(sid, session);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  async destroy(sid, callback) {
    try {
      await sessionsService.deleteById(sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  async touch(sid, session, callback) {
    try {
      await sessionsService.touch(sid, session);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }
}

export default session({
  secret: config.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    secure: config.MODE === 'prod',
    maxAge: config.SESSION_MAX_AGE,
    sameSite: 'lax',
  },
  store: new SqliteStore(),
});